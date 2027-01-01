// Looks at the published site the way a stranger would and says what is open (2026-12-31). Sends no email.
// Run: npm run security, or node scripts/check-live-security.mjs http://localhost:3201 for a local copy.
import { connect } from "node:tls";

const at = new URL(process.argv[2] ?? "https://aestheticatx.org");
const live = at.protocol === "https:";
let failed = 0;
const say = (ok, what, more = "") => { if (!ok) failed++; console.log(`${ok ? "  ok  " : " FAIL "} ${what}${ok || !more ? "" : `  (${more})`}`); };
const get = (path, o = {}) => fetch(new URL(path, at), { redirect: "manual", signal: AbortSignal.timeout(15_000), ...o });

const want = {
  "content-security-policy": /default-src 'self'.*frame-ancestors 'none'.*object-src 'none'/,
  "x-frame-options": /^DENY$/, "x-content-type-options": /^nosniff$/, "referrer-policy": /strict-origin/,
  "permissions-policy": /camera=\(\)/, "cross-origin-opener-policy": /same-origin/,
  ...(live ? { "strict-transport-security": /max-age=\d{8,}/ } : {}),
};
for (const path of ["/", "/give", "/groups", "/no-such-page"]) {
  const h = (await get(path)).headers;
  const missing = Object.entries(want).filter(([k, re]) => !re.test(h.get(k) ?? "")).map(([k]) => k);
  say(!missing.length, `${path} sends every protection`, missing.join(", "));
}
say(!(await get("/")).headers.get("x-powered-by"), "does not say what it runs on");

for (const p of ["/.env", "/.env.local", "/.git/config", "/package.json", "/next.config.ts"]) say((await get(p)).status === 404, `${p} is not public`);
say((await get("/_next/image?url=https%3A%2F%2Fexample.com%2Fa.png&w=640&q=75")).status === 400, "image tool refuses other websites' pictures");

// Each of these is refused before any mail is made
const post = async (headers, body) => (await get("/api/slip", { method: "POST", headers, body })).status;
const json = { "content-type": "application/json" }, own = { ...json, origin: at.origin };
say(await post({ ...json, origin: "https://example.com" }, "{}") === 403, "form refuses another website");
say(await post(json, "{}") === 403, "form refuses a sender that won't say where it is from");
say(await post({ origin: at.origin, "content-type": "text/plain" }, "{}") === 415, "form refuses the wrong kind of data");
say(await post(own, "null") === 400, "form survives an empty message");
say(await post(own, JSON.stringify({ note: "x".repeat(20_000) })) === 413, "form refuses an oversized message");

if (live) {
  say((await fetch(`http://${at.host}/`, { redirect: "manual" })).status === 308, "http is sent to https");
  const days = await new Promise((done, no) => {
    const s = connect({ host: at.hostname, port: 443, servername: at.hostname }, () => { done(Math.floor((Date.parse(s.getPeerCertificate().valid_to) - Date.now()) / 864e5)); s.end(); });
    s.on("error", no);
  });
  say(days > 14, `certificate is valid for ${days} more days`);
}
console.log(failed ? `\n${failed} to look at.` : "\nAll closed.");
process.exitCode = failed ? 1 : 0;
