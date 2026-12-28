export type DnsRecordType = "A" | "AAAA" | "MX" | "TXT" | "NS" | "CNAME";

export interface DnsLookupResult {
  domain: string;
  recordType: DnsRecordType;
  latencyMs: number;
  records: unknown[];
}

export interface SslInspectResult {
  host: string;
  port: number;
  valid: boolean;
  protocol: string | null;
  subject: string;
  issuer: string;
  validFrom: string;
  validTo: string;
  daysRemaining: number;
}

export interface HttpAuditResult {
  url: string;
  status: number;
  ttfbMs: number;
  server: string;
  securityHeaders: {
    hsts: string | null;
    csp: string | null;
    xFrameOptions: string | null;
    xContentTypeOptions: string | null;
    referrerPolicy: string | null;
  };
  score: number;
}

export interface PortProbeResult {
  host: string;
  results: Array<{
    port: number;
    service: string;
    open: boolean;
    latencyMs: number;
  }>;
}

export interface SubnetCalcResult {
  cidr: string;
  ip: string;
  prefix: number;
  netmask: string;
  wildcardMask: string;
  networkAddress: string;
  broadcastAddress: string;
  firstUsable: string;
  lastUsable: string;
  totalHosts: number;
  usableHosts: number;
}
