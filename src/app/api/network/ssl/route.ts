import { NextRequest, NextResponse } from "next/server";
import { inspectTlsCertificate } from "@/lib/tlsInspector";
import { sanitizeHost } from "@/lib/validators";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const host = sanitizeHost(searchParams.get("host") || "");
  const port = Number(searchParams.get("port") || 443);

  if (!host) {
    return NextResponse.json({ error: "Provide a valid public domain." }, { status: 400 });
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return NextResponse.json({ error: "Invalid port." }, { status: 400 });
  }

  try {
    const cert = await inspectTlsCertificate(host, port);
    return NextResponse.json(cert);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "TLS inspection failed." },
      { status: 502 }
    );
  }
}
