module.exports = [
"[project]/.next-internal/server/app/api/hls-proxy/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/node:dns/promises [external] (node:dns/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:dns/promises", () => require("node:dns/promises"));

module.exports = mod;
}),
"[project]/src/app/api/hls-proxy/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "OPTIONS",
    ()=>OPTIONS,
    "dynamic",
    ()=>dynamic,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$dns$2f$promises__$5b$external$5d$__$28$node$3a$dns$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:dns/promises [external] (node:dns/promises, cjs)");
;
;
const dynamic = 'force-dynamic';
const runtime = 'nodejs';
const MAX_REDIRECTS = 5;
const FETCH_TIMEOUT_MS = 15000;
const DEFAULT_USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
function isPrivateIp(ip) {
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
async function isSafePublicUrl(rawUrl) {
    let parsed;
    try {
        parsed = new URL(rawUrl);
    } catch  {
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
        const resolved = await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$dns$2f$promises__$5b$external$5d$__$28$node$3a$dns$2f$promises$2c$__cjs$29$__["default"].lookup(host, {
            all: true
        });
        if (resolved.some((entry)=>isPrivateIp(entry.address))) {
            return null;
        }
    } catch  {
        return null;
    }
    return parsed;
}
function getUpstreamHeaders(parsed) {
    const headers = {
        'User-Agent': DEFAULT_USER_AGENT,
        Accept: '*/*'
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
function toProxiedUrl(target, baseUrl) {
    try {
        const resolved = new URL(target, baseUrl).toString();
        return `/api/hls-proxy?url=${encodeURIComponent(resolved)}`;
    } catch  {
        return target;
    }
}
function rewritePlaylist(playlistText, baseUrl) {
    return playlistText.split(/\r?\n/).map((line)=>{
        const trimmed = line.trim();
        if (!trimmed) return line;
        if (trimmed.startsWith('#')) {
            return line.replace(/URI="([^"]+)"/gi, (_match, uri)=>{
                return `URI="${toProxiedUrl(uri, baseUrl)}"`;
            });
        }
        return toProxiedUrl(trimmed, baseUrl);
    }).join('\n');
}
async function fetchWithRedirects(startUrl) {
    let currentUrl = startUrl;
    for(let i = 0; i <= MAX_REDIRECTS; i++){
        const parsed = await isSafePublicUrl(currentUrl);
        if (!parsed) {
            throw new Error('Blocked or invalid upstream URL');
        }
        const response = await fetch(parsed.toString(), {
            method: 'GET',
            headers: getUpstreamHeaders(parsed),
            redirect: 'manual',
            cache: 'no-store',
            signal: AbortSignal.timeout(FETCH_TIMEOUT_MS)
        });
        if ([
            301,
            302,
            303,
            307,
            308
        ].includes(response.status)) {
            const location = response.headers.get('location');
            if (!location || i === MAX_REDIRECTS) {
                return {
                    response,
                    finalUrl: parsed
                };
            }
            currentUrl = new URL(location, parsed).toString();
            continue;
        }
        return {
            response,
            finalUrl: parsed
        };
    }
    throw new Error('Too many redirects');
}
async function OPTIONS() {
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](null, {
        status: 204,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, OPTIONS',
            'Access-Control-Allow-Headers': '*'
        }
    });
}
async function GET(req) {
    const { searchParams } = new URL(req.url);
    const targetUrl = searchParams.get('url');
    if (!targetUrl) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"]('Missing url parameter', {
            status: 400
        });
    }
    try {
        const { response, finalUrl } = await fetchWithRedirects(targetUrl);
        if (!response.ok) {
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](`Upstream error: ${response.status}`, {
                status: response.status >= 400 && response.status < 600 ? response.status : 502,
                headers: {
                    'Access-Control-Allow-Origin': '*',
                    'Cache-Control': 'no-store'
                }
            });
        }
        const contentType = (response.headers.get('content-type') || '').toLowerCase();
        const isPlaylist = /\.m3u8($|[?#&])/i.test(finalUrl.pathname + finalUrl.search) || contentType.includes('mpegurl');
        if (isPlaylist) {
            const text = await response.text();
            const rewritten = text.trimStart().startsWith('#EXTM3U') ? rewritePlaylist(text, finalUrl) : text;
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](rewritten, {
                status: 200,
                headers: {
                    'Content-Type': 'application/vnd.apple.mpegurl; charset=utf-8',
                    'Access-Control-Allow-Origin': '*',
                    'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0'
                }
            });
        }
        let responseContentType = response.headers.get('content-type') || 'application/octet-stream';
        if (finalUrl.pathname.toLowerCase().endsWith('.ts') && !responseContentType.includes('video')) {
            responseContentType = 'video/mp2t';
        }
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](response.body, {
            status: 200,
            headers: {
                'Content-Type': responseContentType,
                'Access-Control-Allow-Origin': '*',
                'Cache-Control': 'public, max-age=300'
            }
        });
    } catch (err) {
        console.error('HLS proxy error:', targetUrl, err);
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"]('Failed to fetch stream', {
            status: 502,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Cache-Control': 'no-store'
            }
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__bf75c777._.js.map