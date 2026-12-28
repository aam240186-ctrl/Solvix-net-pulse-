import { NextRequest, NextResponse } from "next/server";
import { resolveDnsRecords } from "@/lib/dnsClient";
import { sanitizeHost } from "@/lib/validators";
import type { DnsRecordType } from "@/types/network";

const ALLOWED_TYPES: DnsRecordType[] = ["A", "AAAA", "MX", "TXT", "NS", "CNAME"];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const host = sanitizeHost(searchParams.get("domain") || "");
  const typeParam = (searchParams.get("type") || "A").toUpperCase() as DnsRecordType;

  if (!host) {
    return NextResponse.json({ error: "Provide a valid public domain name." }, { status: 400 });
  }
  if (!ALLOWED_TYPES.includes(typeParam)) {
    return NextResponse.json({ error: "Unsupported DNS record type." }, { status: 400 });
  }

  try {
    const result = await resolveDnsRecords(host, typeParam);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "DNS resolution failed." },
      { status: 502 }
    );
  }
}
