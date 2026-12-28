import net from "node:net";
import type { PortProbeResult } from "@/types/network";

const PORT_LABELS: Record<number, string> = {
  21: "FTP",
  22: "SSH",
  25: "SMTP",
  53: "DNS",
  80: "HTTP",
  443: "HTTPS",
  3306: "MySQL",
  5432: "PostgreSQL",
  6379: "Redis",
  8080: "HTTP-Alt",
};

function checkSinglePort(
  host: string,
  port: number,
  timeoutMs = 2500
): Promise<{ port: number; service: string; open: boolean; latencyMs: number }> {
  return new Promise((resolve) => {
    const start = performance.now();
    const socket = new net.Socket();
    let settled = false;

    const done = (open: boolean) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve({
        port,
        service: PORT_LABELS[port] || "TCP",
        open,
        latencyMs: Math.round(performance.now() - start),
      });
    };

    socket.setTimeout(timeoutMs);
    socket.on("connect", () => done(true));
    socket.on("timeout", () => done(false));
    socket.on("error", () => done(false));
    socket.connect(port, host);
  });
}

export async function probeHostPorts(
  host: string,
  ports: number[] = [22, 80, 443, 3306, 5432, 8080]
): Promise<PortProbeResult> {
  const safePorts = ports.filter((p) => Number.isInteger(p) && p >= 1 && p <= 65535).slice(0, 10);
  const results = await Promise.all(safePorts.map((p) => checkSinglePort(host, p)));
  return { host, results };
}
