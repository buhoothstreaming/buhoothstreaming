import { NextRequest, NextResponse } from 'next/server';
import dns from 'node:dns/promises';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const MAX_REDIRECTS = 5;
const FETCH_TIMEOUT_MS = 15000;
const DEFAULT_USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

function isPrivateIp(ip: string): boolean {
  const normalized = ip.toLowerCase();
  if (normalized === '::1' || normalized === '::' || normalized.startsWith('fc') || normalized.startsWith('fd') || normalized.startsWith('fe80:')) {
    return true;
  }
  const ipv4Match = normalized.match(/^(?:::ffff:)?(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!ipv4Match) return false;
  const [, aStr, bStr] = ipv4Match;
  const a = Number(aStr);
  const b = Number(bStr);
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  return false;
}

async function isSafePublicUrl(rawUrl: string): Promise<URL | null> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return null;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return null;
  }
  const host = parsed.hostname.toLowerCase();
  if (!host || host === 'localhost' || host.endsWith('.local')) {
    return null;
  }
  if (isPrivateIp(host)) {
    return null;
  }
  try {
    const resolved = await dns.lookup(host, { all: true });
    if (resolved.some((entry) => isPrivateIp(entry.address))) {
      return null;
    }
  } catch {
    return null;
  }
  return parsed;
}

function getUpstreamHeaders(parsed: URL): Record<string, string> {
  const headers: Record<string, string> = {
    'User-Agent': DEFAULT_USER_AGENT,
    Accept: '*/*',
  };

  const host = parsed.hostname.toLowerCase();
  if (host.includes('rotana.hibridcdn.net') || host.endsWith('.rotana.net') || host === 'rotana.net') {
    headers.Referer = 'https://rotana.net/';
    headers.Origin = 'https://rotana.net';
  } else {
    headers.Referer = `${parsed.origin}/`;
  }

  return headers;
}

function toProxiedUrl(target: string, baseUrl: URL): string {
  try {
    const resolved = new URL(target, baseUrl).toString();
    return `/api/hls-proxy?url=${encodeURIComponent(resolved)}`;
  } catch {
    return target;
  }
}

function rewritePlaylist(playlistText: string, baseUrl: URL): string {
  return playlistText
    .split(/\r?\n/)
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return line;
      if (trimmed.startsWith('#')) {
        return line.replace(/URI="([^"]+)"/gi, (_match, uri: string) => {
          return `URI="${toProxiedUrl(uri, baseUrl)}"`;
        });
      }
      return toProxiedUrl(trimmed, baseUrl);
    })
    .join('\n');
}

async function fetchWithRedirects(startUrl: string): Promise<{ response: Response; finalUrl: URL }> {
  let currentUrl = startUrl;

  for (let i = 0; i <= MAX_REDIRECTS; i++) {
    const parsed = await isSafePublicUrl(currentUrl);
    if (!parsed) {
      throw new Error('Blocked or invalid upstream URL');
    }

    const response = await fetch(parsed.toString(), {
      method: 'GET',
      headers: getUpstreamHeaders(parsed),
      redirect: 'manual',
      cache: 'no-store',
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });

    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get('location');
      if (!location || i === MAX_REDIRECTS) {
        return { response, finalUrl: parsed };
      }
      currentUrl = new URL(location, parsed).toString();
      continue;
    }

    return { response, finalUrl: parsed };
  }

  throw new Error('Too many redirects');
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': '*',
    },
  });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const targetUrl = searchParams.get('url');

  if (!targetUrl) {
    return new NextResponse('Missing url parameter', { status: 400 });
  }

  try {
    const { response, finalUrl } = await fetchWithRedirects(targetUrl);

    if (!response.ok) {
      return new NextResponse(`Upstream error: ${response.status}`, {
        status: response.status >= 400 && response.status < 600 ? response.status : 502,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'no-store',
        },
      });
    }

    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    const isPlaylist =
      /\.m3u8($|[?#&])/i.test(finalUrl.pathname + finalUrl.search) ||
      contentType.includes('mpegurl');

    if (isPlaylist) {
      const text = await response.text();
      const rewritten = text.trimStart().startsWith('#EXTM3U')
        ? rewritePlaylist(text, finalUrl)
        : text;

      return new NextResponse(rewritten, {
        status: 200,
        headers: {
          'Content-Type': 'application/vnd.apple.mpegurl; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
        },
      });
    }

    let responseContentType = response.headers.get('content-type') || 'application/octet-stream';
    if (finalUrl.pathname.toLowerCase().endsWith('.ts') && !responseContentType.includes('video')) {
      responseContentType = 'video/mp2t';
    }

    return new NextResponse(response.body, {
      status: 200,
      headers: {
        'Content-Type': responseContentType,
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=300',
      },
    });
  } catch (err) {
    console.error('HLS proxy error:', targetUrl, err);
    return new NextResponse('Failed to fetch stream', {
      status: 502,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-store',
      },
    });
  }
}
