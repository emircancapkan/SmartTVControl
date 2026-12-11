import type { ConnectionType, TVPlatform } from '@/types';

export interface DiscoveryCandidate {
  ipAddress: string;
  port: number;
}

export interface DiscoveredDevice {
  id: string;
  name: string;
  brand: string;
  model: string;
  ipAddress: string;
  port: number | null;
  platform: TVPlatform;
  connectionType: ConnectionType;
  reachable: boolean;
  discoveredAt: number;
}

export interface DiscoveryProgress {
  phase: 'idle' | 'scanning' | 'probing' | 'completed' | 'failed';
  scanned: number;
  found: number;
  message: string;
}

const DEFAULT_TIMEOUT_MS = 2000;
const CONCURRENCY = 40;
const MAX_HOSTS_PER_SUBNET = 60;

const COMMON_SUBNETS = ['192.168.1.', '192.168.0.', '10.0.0.'];

/**
 * Common control ports per platform. A TV is treated as reachable if any of
 * these ports accepts a TCP connection within the timeout window.
 */
const PLATFORM_PORTS: Record<TVPlatform, number[]> = {
  android_tv: [8008, 8009],
  samsung_tizen: [8002, 8080],
  lg_webos: [3000, 3001],
  infrared: [],
};

/**
 * Best-effort human readable names used only as fallback placeholders when the
 * TV does not expose identifying information. Never fabricated device records.
 */
const FALLBACK_NAMES: Record<TVPlatform, { brand: string; model: string }> = {
  android_tv: { brand: 'Android TV', model: 'Google TV' },
  samsung_tizen: { brand: 'Samsung', model: 'Smart TV' },
  lg_webos: { brand: 'LG', model: 'webOS TV' },
  infrared: { brand: 'Universal IR', model: 'IR Receiver' },
};

function isValidIpv4(value: string): boolean {
  const parts = value.split('.');
  if (parts.length !== 4) {
    return false;
  }
  return parts.every((part) => {
    const num = Number(part);
    return Number.isInteger(num) && num >= 0 && num <= 255 && String(num) === part;
  });
}

function subnetOf(ipAddress: string): string | null {
  const parts = ipAddress.split('.');
  if (parts.length !== 4) {
    return null;
  }
  return `${parts[0]}.${parts[1]}.${parts[2]}.`;
}

function buildCandidates(
  platform: TVPlatform,
  ipAddress?: string
): DiscoveryCandidate[] {
  const ports = PLATFORM_PORTS[platform] ?? [];
  if (ports.length === 0) {
    return [];
  }

  const candidates: DiscoveryCandidate[] = [];

  if (ipAddress) {
    if (!isValidIpv4(ipAddress)) {
      return [];
    }
    const subnet = subnetOf(ipAddress);
    if (!subnet) {
      return [];
    }
    for (let i = 1; i <= MAX_HOSTS_PER_SUBNET; i++) {
      const target = `${subnet}${i}`;
      if (target === ipAddress) {
        continue;
      }
      for (const port of ports) {
        candidates.push({ ipAddress: target, port });
      }
    }
    candidates.unshift({ ipAddress, port: ports[0] });
    return candidates;
  }

  for (const subnet of COMMON_SUBNETS) {
    for (let i = 1; i <= MAX_HOSTS_PER_SUBNET; i++) {
      for (const port of ports) {
        candidates.push({ ipAddress: `${subnet}${i}`, port });
      }
    }
  }

  return candidates;
}

function probeHost(
  ipAddress: string,
  port: number,
  timeoutMs: number
): Promise<boolean> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const url = `http://${ipAddress}:${port}/`;

  return fetch(url, {
    method: 'GET',
    signal: controller.signal,
    headers: { Connection: 'close' },
  })
    .then(
      () => true,
      () => false
    )
    .finally(() => clearTimeout(timeoutId));
}

async function runLimited<T>(
  items: T[],
  concurrency: number,
  worker: (item: T) => Promise<boolean>
): Promise<{ item: T; ok: boolean }[]> {
  const results: { item: T; ok: boolean }[] = [];
  let index = 0;

  const workerLoop = async () => {
    while (index < items.length) {
      const item = items[index++];
      const ok = await worker(item);
      results.push({ item, ok });
    }
  };

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () =>
    workerLoop()
  );
  await Promise.all(workers);
  return results;
}

export class DiscoveryService {
  constructor(private readonly timeoutMs: number = DEFAULT_TIMEOUT_MS) {}

  /**
   * Probe a single IP address manually entered by the user. Returns null when
   * the host does not respond within the timeout window.
   */
  async probeIpAddress(
    ipAddress: string,
    platform: TVPlatform
  ): Promise<DiscoveredDevice | null> {
    if (!isValidIpv4(ipAddress)) {
      return null;
    }

    const ports = PLATFORM_PORTS[platform] ?? [];

    if (ports.length === 0) {
      // Infrared TVs are not discoverable over the network.
      const fallback = FALLBACK_NAMES[platform];
      return {
        id: `manual_${ipAddress}`,
        name: `${fallback.brand} TV`,
        brand: fallback.brand,
        model: fallback.model,
        ipAddress: null,
        port: null,
        platform,
        connectionType: 'ir',
        reachable: true,
        discoveredAt: Date.now(),
      };
    }

    const results = await runLimited(
      ports.map((port) => ({ ipAddress, port })),
      ports.length,
      ({ ipAddress: ip, port }) => probeHost(ip, port, this.timeoutMs)
    );

    const reachablePort = results.find((r) => r.ok);
    if (!reachablePort) {
      return null;
    }

    const fallback = FALLBACK_NAMES[platform];
    return {
      id: `manual_${ipAddress}`,
      name: `${fallback.brand} TV`,
      brand: fallback.brand,
      model: fallback.model,
      ipAddress,
      port: reachablePort.item.port,
      platform,
      connectionType: 'wifi',
      reachable: true,
      discoveredAt: Date.now(),
    };
  }

  /**
   * Scan the local network for TVs of the given platform. Results are honest:
   * only hosts that actually respond within the timeout are reported. When no
   * TVs are reachable the returned array is empty.
   */
  async discover(
    platform: TVPlatform,
    onProgress?: (progress: DiscoveryProgress) => void
  ): Promise<DiscoveredDevice[]> {
    const candidates = buildCandidates(platform);

    if (onProgress) {
      onProgress({
        phase: 'scanning',
        scanned: 0,
        found: 0,
        message: `Scanning local network for ${platform} TVs...`,
      });
    }

    const found: DiscoveredDevice[] = [];
    let scanned = 0;

    const results = await runLimited(
      candidates,
      CONCURRENCY,
      async ({ ipAddress, port }) => {
        const ok = await probeHost(ipAddress, port, this.timeoutMs);
        scanned += 1;
        if (onProgress) {
          onProgress({
            phase: 'scanning',
            scanned,
            found: found.length,
            message: `Scanning local network… (${scanned}/${candidates.length})`,
          });
        }
        return ok;
      }
    );

    for (const result of results) {
      if (!result.ok) {
        continue;
      }
      const { ipAddress, port } = result.item;
      const fallback = FALLBACK_NAMES[platform];
      found.push({
        id: `discovered_${ipAddress}_${port}`,
        name: `${fallback.brand} TV`,
        brand: fallback.brand,
        model: fallback.model,
        ipAddress,
        port,
        platform,
        connectionType: 'wifi',
        reachable: true,
        discoveredAt: Date.now(),
      });
    }

    if (onProgress) {
      onProgress({
        phase: found.length > 0 ? 'completed' : 'completed',
        scanned: candidates.length,
        found: found.length,
        message:
          found.length > 0
            ? `Found ${found.length} television${found.length === 1 ? '' : 's'}.`
            : 'No televisions responded on the local network.',
      });
    }

    return found;
  }
}

export const discoveryService = new DiscoveryService();
