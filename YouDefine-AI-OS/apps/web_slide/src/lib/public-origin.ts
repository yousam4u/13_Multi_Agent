import os from "os";
import { isLoopbackHost } from "./public-origin-shared";

export { isLoopbackHost };

const VIRTUAL_ADAPTER = /vethernet|hyper-v|wsl|docker|vbox|vmware|virtualbox|bluetooth|npcap|tailscale|zerotier|loopback/i;

function isPrivateIPv4(address: string) {
  return (
    address.startsWith("192.168.") ||
    address.startsWith("10.") ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(address)
  );
}

/** Private IPv4 addresses, Wi-Fi and Ethernet before virtual adapters. */
export function lanCandidates(): string[] {
  const ranked: { address: string; score: number }[] = [];
  for (const [name, entries] of Object.entries(os.networkInterfaces())) {
    for (const entry of entries ?? []) {
      const family = String(entry.family);
      if ((family !== "IPv4" && family !== "4") || entry.internal) continue;
      if (entry.address.startsWith("169.254.") || !isPrivateIPv4(entry.address)) continue;
      let score = entry.address.startsWith("192.168.") ? 40 : entry.address.startsWith("10.") ? 30 : 20;
      if (VIRTUAL_ADAPTER.test(name)) score -= 15;
      ranked.push({ address: entry.address, score });
    }
  }
  ranked.sort((a, b) => b.score - a.score);
  const unique: string[] = [];
  for (const item of ranked) {
    if (!unique.includes(item.address)) unique.push(item.address);
  }
  return unique;
}

/** Best LAN address for a QR code when the browser is on localhost. */
export function lanIPv4(): string | null {
  return lanCandidates()[0] ?? null;
}

function configuredBaseUrl(): string | null {
  const raw = (process.env.PUBLIC_BASE_URL || process.env.NEXT_PUBLIC_BASE_URL || "").trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.origin;
  } catch {
    return null;
  }
}

/**
 * Origin students should open.
 * 1. PUBLIC_BASE_URL, then NEXT_PUBLIC_BASE_URL
 * 2. The request origin when it is already a LAN or public host
 * 3. This machine's LAN IPv4 plus the request port, when the browser is on localhost
 */
export function resolvePublicOrigin(input: { host: string; proto: string }): string {
  const fromEnv = configuredBaseUrl();
  if (fromEnv) return fromEnv;

  const host = input.host.split(",")[0]?.trim() || "localhost";
  const proto = (input.proto.split(",")[0]?.trim() || "http").replace(/:$/, "");
  const hostname = host.replace(/:\d+$/, "").replace(/^\[|\]$/g, "");
  if (!isLoopbackHost(hostname)) return `${proto}://${host}`;

  const port = host.match(/:(\d+)$/)?.[1];
  const lan = lanIPv4();
  if (!lan) return `${proto}://${host}`;
  return port ? `${proto}://${lan}:${port}` : `${proto}://${lan}`;
}
