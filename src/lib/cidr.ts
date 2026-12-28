import type { SubnetCalcResult } from "@/types/network";

const IPV4_RE = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

function ipToInt(ip: string): number {
  return ip.split(".").reduce((acc, oct) => ((acc << 8) | Number(oct)) >>> 0, 0);
}

function intToIp(num: number): string {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join(".");
}

export function calculateSubnet(cidrInput: string): SubnetCalcResult {
  const parts = cidrInput.trim().split("/");
  if (parts.length !== 2) {
    throw new Error("Invalid CIDR notation. Example: 192.168.1.0/24");
  }
  const [ip, prefixStr] = parts;
  if (!IPV4_RE.test(ip)) {
    throw new Error("Invalid IPv4 address.");
  }
  const prefix = Number(prefixStr);
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) {
    throw new Error("Prefix length must be between 0 and 32.");
  }

  const ipInt = ipToInt(ip);
  const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const wildcardInt = (~maskInt) >>> 0;
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | wildcardInt) >>> 0;

  const totalHosts = 2 ** (32 - prefix);
  const usableHosts = prefix >= 31 ? (prefix === 32 ? 1 : 2) : Math.max(0, totalHosts - 2);
  const firstUsable = prefix >= 31 ? networkInt : (networkInt + 1) >>> 0;
  const lastUsable = prefix >= 31 ? broadcastInt : (broadcastInt - 1) >>> 0;

  return {
    cidr: `${ip}/${prefix}`,
    ip,
    prefix,
    netmask: intToIp(maskInt),
    wildcardMask: intToIp(wildcardInt),
    networkAddress: intToIp(networkInt),
    broadcastAddress: intToIp(broadcastInt),
    firstUsable: intToIp(firstUsable),
    lastUsable: intToIp(lastUsable),
    totalHosts,
    usableHosts,
  };
}
