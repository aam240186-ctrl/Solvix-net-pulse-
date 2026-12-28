import tls from "node:tls";
import type { SslInspectResult } from "@/types/network";

function pickStr(val: string | string[] | undefined, fallback: string): string {
  if (Array.isArray(val)) return val[0] || fallback;
  return val || fallback;
}

export function inspectTlsCertificate(host: string, port = 443): Promise<SslInspectResult> {
  return new Promise((resolve, reject) => {
    const socket = tls.connect(
      { host, port, servername: host, rejectUnauthorized: false },
      () => {
        const cert = socket.getPeerCertificate();
        const protocol = socket.getProtocol();
        socket.end();

        if (!cert || !cert.valid_to) {
          reject(new Error("No TLS certificate presented by host."));
          return;
        }

        const validToMs = Date.parse(cert.valid_to);
        const daysRemaining = Math.max(
          0,
          Math.ceil((validToMs - Date.now()) / (1000 * 60 * 60 * 24))
        );

        resolve({
          host,
          port,
          valid: socket.authorized || daysRemaining > 0,
          protocol,
          subject: pickStr(cert.subject?.CN, host),
          issuer: pickStr(cert.issuer?.O, pickStr(cert.issuer?.CN, "Unknown CA")),
          validFrom: cert.valid_from,
          validTo: cert.valid_to,
          daysRemaining,
        });
      }
    );

    socket.setTimeout(7000, () => {
      socket.destroy();
      reject(new Error("TLS connection timed out."));
    });

    socket.on("error", (err) => {
      reject(err);
    });
  });
}
