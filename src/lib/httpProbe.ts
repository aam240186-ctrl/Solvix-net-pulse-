import type { HttpAuditResult } from "@/types/network";

export async function auditHttpEndpoint(url: string): Promise<HttpAuditResult> {
  const start = performance.now();
  const res = await fetch(url, {
    method: "GET",
    redirect: "follow",
    signal: AbortSignal.timeout(8000),
  });
  const ttfbMs = Math.round(performance.now() - start);

  const hsts = res.headers.get("strict-transport-security");
  const csp = res.headers.get("content-security-policy");
  const xFrameOptions = res.headers.get("x-frame-options");
  const xContentTypeOptions = res.headers.get("x-content-type-options");
  const referrerPolicy = res.headers.get("referrer-policy");

  const checks = [hsts, csp, xFrameOptions, xContentTypeOptions, referrerPolicy];
  const score = checks.filter(Boolean).length * 20;

  return {
    url: res.url || url,
    status: res.status,
    ttfbMs,
    server: res.headers.get("server") || "Hidden / Edge",
    securityHeaders: {
      hsts,
      csp,
      xFrameOptions,
      xContentTypeOptions,
      referrerPolicy,
    },
    score,
  };
}
