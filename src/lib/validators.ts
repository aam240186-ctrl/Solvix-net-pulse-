const HOST_RE = /^(?=.{1,253}$)(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/;
const IPV4_RE = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

export function isPrivateOrReservedIp(ip: string): boolean {
  if (!IPV4_RE.test(ip)) return false;
  const [a, b] = ip.split(".").map(Number);
  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168)
  );
}

export function sanitizeHost(input: string): string | null {
  const cleaned = input
    .trim()
    .replace(/^https?:\/\//i, "")
    .split("/")[0]
    .split(":")[0]
    .toLowerCase();
  if (!cleaned || cleaned === "localhost") return null;
  if (IPV4_RE.test(cleaned)) {
    return isPrivateOrReservedIp(cleaned) ? null : cleaned;
  }
  return HOST_RE.test(cleaned) ? cleaned : null;
}

export function sanitizeHttpsUrl(input: string): string | null {
  const raw = input.trim();
  const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const u = new URL(withProto);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    if (!sanitizeHost(u.hostname)) return null;
    return u.toString();
  } catch {
    return null;
  }
}
