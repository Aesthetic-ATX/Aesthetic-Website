/**
 * What browsers are told to refuse on this site (2026-12-31). Sent with every page by next.config.ts and checked by
 * scripts/check-security.mjs (every build) and scripts/check-live-security.mjs (`npm run security`).
 *
 * To embed something new (a video, a map, a form), add its address to the matching line below and test it: until
 * then the browser blocks it. Keep the list as short as it is.
 *
 * 'unsafe-inline' for scripts is a known trade: Next.js writes small inline scripts into every cached page, and the
 * stricter way (a nonce) would mean building each page again for every visit. Nothing a visitor types is ever shown
 * on the site, so there is no way in for an injected script; scripts from any other address are still refused.
 */
export const GIVING = "https://give.tithe.ly";

export function contentPolicy({ dev = false, https = false } = {}) {
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "media-src 'self'",
    `connect-src 'self'${dev ? " ws:" : ""}`,   // nothing on a page can send data to another address
    `frame-src ${GIVING}`,                       // the giving form, and no other frame
    "frame-ancestors 'none'",                    // nobody can put this site inside theirs to trick a tap
    "form-action 'self'",
    "base-uri 'none'",
    "object-src 'none'",
    ...(https ? ["upgrade-insecure-requests"] : []),   // not on local previews: an iPhone could not load them over http
  ].join("; ");
}

export const securityHeaders = (o?: Parameters<typeof contentPolicy>[0]) => [
  { key: "Content-Security-Policy", value: contentPolicy(o) },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  // payment is left to the giving form's own address; the site itself uses none of these
  { key: "Permissions-Policy", value: `camera=(), microphone=(), geolocation=(), usb=(), payment=("${GIVING}")` },
];
