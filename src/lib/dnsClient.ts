import dns from "node:dns/promises";
import type { DnsLookupResult, DnsRecordType } from "@/types/network";

export async function resolveDnsRecords(
  domain: string,
  recordType: DnsRecordType = "A"
): Promise<DnsLookupResult> {
  const start = performance.now();
  let records: unknown[] = [];

  switch (recordType) {
    case "A":
      records = await dns.resolve4(domain);
      break;
    case "AAAA":
      records = await dns.resolve6(domain);
      break;
    case "MX":
      records = await dns.resolveMx(domain);
      break;
    case "TXT":
      records = (await dns.resolveTxt(domain)).map((chunks) => chunks.join(""));
      break;
    case "NS":
      records = await dns.resolveNs(domain);
      break;
    case "CNAME":
      records = await dns.resolveCname(domain);
      break;
  }

  return {
    domain,
    recordType,
    latencyMs: Math.round(performance.now() - start),
    records,
  };
}
