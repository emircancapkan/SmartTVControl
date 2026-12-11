import type { DiscoveredTVPreview, TVPlatform } from '@/types';

const TIMEOUT_MS = 1200;
const CONCURRENCY = 48;

function withTimeout(url: string, ms = TIMEOUT_MS): Promise<Response> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  return fetch(url, { signal: ctrl.signal }).finally(() => clearTimeout(t));
}

/** Samsung Tizen exposes device info over plain HTTP on 8001. */
async function probeSamsung(ip: string): Promise<DiscoveredTVPreview | null> {
  try {
    const res = await withTimeout(`http://${ip}:8001/api/v2/`);
    if (!res.ok) return null;
    const j = await res.json();
    if (!j?.device) return null;
    return {
      id: `samsung_${ip}`,
      name: j.device.name ?? j.name ?? 'Samsung TV',
      brand: 'Samsung',
      model: j.device.modelName ?? '',
      ipAddress: ip,
      platform: 'samsung_tizen',
      connectionType: 'wifi',
      reachable: true,
    };
  } catch {
    return null;
  }
}

/** LG webOS answers (400/426) on its websocket port; a plain HTTP GET to 3000
 *  reveals it without needing a handshake. */
async function probeLg(ip: string): Promise<DiscoveredTVPreview | null> {
  try {
    const res = await withTimeout(`http://${ip}:3000/`);
    const server = (res.headers.get('server') ?? '').toLowerCase();
    // webOS returns 426 Upgrade Required / 400 on a non-WS request.
    if (res.status === 426 || res.status === 400 || server.includes('webos') || server.includes('lg')) {
      return {
        id: `lg_${ip}`, name: 'LG webOS TV', brand: 'LG', model: '',
        ipAddress: ip, platform: 'lg_webos', connectionType: 'wifi', reachable: true,
      };
    }
    return null;
  } catch {
    return null;
  }
}

const PROBES: Partial<Record<TVPlatform, (ip: string) => Promise<DiscoveredTVPreview | null>>> = {
  samsung_tizen: probeSamsung,
  lg_webos: probeLg,
};

export function manualDevice(platform: TVPlatform, ip: string): DiscoveredTVPreview {
  const brand = platform === 'lg_webos' ? 'LG' : platform === 'samsung_tizen' ? 'Samsung' : 'Android TV';
  return {
    id: `manual_${platform}_${ip}`, name: `${brand} TV (${ip})`, brand, model: '',
    ipAddress: ip, platform, connectionType: 'wifi', reachable: true,
  };
}

/** Scan the phone's /24 subnet. `localIp` comes from expo-network. */
export async function scanSubnet(
  platform: TVPlatform,
  localIp: string,
  signal?: { cancelled: boolean }
): Promise<DiscoveredTVPreview[]> {
  const probe = PROBES[platform];
  const m = localIp.match(/^(\d+\.\d+\.\d+)\.\d+$/);
  if (!probe || !m) return [];

  const ips = Array.from({ length: 254 }, (_, i) => `${m[1]}.${i + 1}`).filter((ip) => ip !== localIp);
  const found: DiscoveredTVPreview[] = [];
  let cursor = 0;

  const worker = async () => {
    while (cursor < ips.length && !signal?.cancelled) {
      const ip = ips[cursor++];
      const hit = await probe(ip);
      if (hit) found.push(hit);
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  return found;
}
