import { NextRequest, NextResponse } from "next/server";
import { probeHostPorts } from "@/lib/portProbe";
import { sanitizeHost } from "@/lib/validators";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const host = sanitizeHost(searchParams.get("host") || "");
  const portsRaw = searchParams.get("ports");

  if (!host) {
    return NextResponse.json({ error: "Provide a valid public host or IP." }, { status: 400 });
  }

  const ports = portsRaw
    ? portsRaw
        .split(",")
        .map((n) => Number(n.trim()))
        .filter((n) => Number.isInteger(n) && n >= 1 && n <= 65535)
    : [22, 80, 443, 3306, 5432, 8080];

  try {
    const result = await probeHostPorts(host, ports.length ? ports : undefined);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Port probe failed." },
      { status: 502 }
    );
  }
}
