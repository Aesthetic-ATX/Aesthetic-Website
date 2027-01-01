// Stops the build when a change would weaken the site's security (2026-12-31). Run on every build via "prebuild".
//  1. Secrets: nothing that looks like a key or password in any file that could be published.
//  2. Outside code: no <script> or <iframe> from an address that security.ts doesn't list.
//  3. Packages: every one comes from npm's own registry with a checksum, and none may run code when it installs.
//  4. Headers: the protections in security.ts are still there.
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const bad = [];
const SKIP = new Set(["node_modules", ".next", ".git", ".vercel", "out"]);
const TEXT = /\.(tsx?|jsx?|mjs|cjs|json|css|md|txt|ics|html|svg|ya?ml|py)$/;

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  SKIP.has(e.name) ? [] : e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);
// .env files stay on this computer (.gitignore), except one put in public/, which would be published
const files = walk(root).map((f) => relative(root, f));
for (const f of files) if (/^public\/.*(\.env|\.pem|\.key|\.map)$|^public\/(.*\/)?\.env/.test(f)) bad.push(`${f}  would be published`);

const SECRETS = [
  ["Resend key", /\bre_[A-Za-z0-9]{6,}_?[A-Za-z0-9]{12,}\b/], ["Stripe key", /\b[rs]k_(live|test)_[A-Za-z0-9]{10,}/],
  ["GitHub token", /\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})/], ["AWS key", /\bAKIA[0-9A-Z]{16}\b/],
  ["Google key", /\bAIza[0-9A-Za-z_-]{35}\b/], ["AI service key", /\bsk-[A-Za-z0-9_-]{24,}/],
  ["private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/], ["signed token", /\beyJ[\w-]{15,}\.eyJ[\w-]{15,}\.[\w-]{10,}/],
  ["secret sent to the browser", /NEXT_PUBLIC_\w*(KEY|SECRET|TOKEN|PASSWORD)/],
];
for (const f of files) {
  if (!TEXT.test(f) || f.startsWith(".env") || f === "scripts/check-security.mjs") continue;
  const lines = readFileSync(join(root, f), "utf8").split("\n");
  lines.forEach((l, i) => { for (const [what, re] of SECRETS) if (re.test(l)) bad.push(`${f}:${i + 1}  looks like a ${what}`); });   // never print the value
  if (/^(app|components)\//.test(f)) {
    const src = lines.join("\n");
    for (const [, url] of src.matchAll(/<(?:script|Script|iframe)\b[^>]*?\bsrc=["'{`]+((?:https?:)?\/\/[^"'`}]+)/g)) bad.push(`${f}  loads ${url}: add it to security.ts on purpose, or take it out`);
    if (/\beval\(|new Function\(|document\.write\(/.test(src)) bad.push(`${f}  runs text as code`);
  }
}

const lock = JSON.parse(readFileSync(join(root, "package-lock.json"), "utf8")).packages;
for (const [name, p] of Object.entries(lock)) {
  if (!name || p.link || p.inBundle) continue;
  if (!p.resolved?.startsWith("https://registry.npmjs.org/")) bad.push(`package-lock.json  ${name} does not come from npm`);
  if (!p.integrity) bad.push(`package-lock.json  ${name} has no checksum`);
  if (p.hasInstallScript) bad.push(`package-lock.json  ${name} runs code when it installs: check it before allowing it`);
}

const policy = readFileSync(join(root, "security.ts"), "utf8");
for (const must of ["default-src 'self'", "frame-ancestors 'none'", "object-src 'none'", "base-uri 'none'", "form-action 'self'", "X-Frame-Options", "X-Content-Type-Options", "Referrer-Policy", "Permissions-Policy"])
  if (!policy.includes(must)) bad.push(`security.ts  ${must} is missing`);
if (!/securityHeaders\(/.test(readFileSync(join(root, "next.config.ts"), "utf8"))) bad.push("next.config.ts  no longer sends the security headers");

if (bad.length) {
  console.error(`Security check failed:\n${bad.map((b) => `  ${b}`).join("\n")}`);
  process.exit(1);
}
console.log("Security check: no secrets, no outside code, packages verified, headers in place.");
