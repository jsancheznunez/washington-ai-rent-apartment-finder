// Password-protects the whole site (pages, assets and functions) with a password-only sign-in page.
// Works on every Netlify plan. Set SITE_PASSWORD in Netlify to turn it on; leave it unset to turn it off.
// After signing in, the browser keeps a cookie for 30 days. Changing SITE_PASSWORD signs everyone out.

declare const Netlify: { env: { get(name: string): string | undefined } };

const COOKIE = "site_auth";
const LOGIN_PATH = "/__site-login";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

function safeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const x = enc.encode(a);
  const y = enc.encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

/** Cookie value derived from the password, so the password itself is never stored in the browser. */
async function token(password: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode("site-auth-v1")));
  return Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join("");
}

function readCookie(req: Request, name: string): string | null {
  for (const part of (req.headers.get("cookie") ?? "").split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return v.join("=");
  }
  return null;
}

function safeNext(value: unknown): string {
  const s = typeof value === "string" ? value : "/";
  return s.startsWith("/") && !s.startsWith("//") && !s.startsWith(LOGIN_PATH) ? s : "/";
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function loginPage(next: string, error: boolean): Response {
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Password required</title>
<style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;background:#f4f6fa;color:#1c2333}
  form{background:#fff;padding:28px;border-radius:12px;box-shadow:0 2px 12px rgba(0,0,0,.08);width:min(320px,90vw)}
  h1{font-size:18px;margin:0 0 14px}
  label{display:block;font-size:14px;margin-bottom:6px}
  input{width:100%;box-sizing:border-box;padding:10px;font-size:16px;border:1px solid #cdd3df;border-radius:8px}
  button{margin-top:12px;width:100%;padding:10px;font-size:16px;border:0;border-radius:8px;background:#1d4ed8;color:#fff;cursor:pointer}
  .err{color:#b42318;font-size:14px;margin:10px 0 0}
</style></head>
<body><form method="post" action="${LOGIN_PATH}">
  <h1>DC Apartment Finder</h1>
  <label for="pw">Password</label>
  <input id="pw" name="password" type="password" autocomplete="current-password" autofocus required>
  <input type="hidden" name="next" value="${escapeHtml(next)}">
  <button type="submit">Enter</button>
  ${error ? '<p class="err" role="alert">Wrong password. Try again.</p>' : ""}
</form></body></html>`;
  return new Response(html, {
    status: 401,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

export default async (request: Request) => {
  const password = Netlify.env.get("SITE_PASSWORD");
  if (!password) return; // protection off: continue to the site

  const url = new URL(request.url);
  const expected = await token(password);

  if (url.pathname === LOGIN_PATH && request.method === "POST") {
    const form = await request.formData().catch(() => null);
    const given = form?.get("password");
    const next = safeNext(form?.get("next"));
    if (typeof given === "string" && safeEqual(given, password)) {
      return new Response(null, {
        status: 303,
        headers: {
          location: next,
          "set-cookie": `${COOKIE}=${expected}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`,
          "cache-control": "no-store",
        },
      });
    }
    return loginPage(next, true);
  }

  const cookie = readCookie(request, COOKIE);
  if (cookie && safeEqual(cookie, expected)) return; // signed in: continue to the page or function

  if (request.method === "GET" && (request.headers.get("accept") ?? "").includes("text/html")) {
    return loginPage(safeNext(url.pathname + url.search), false);
  }
  return new Response("Password required.", {
    status: 401,
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
  });
};

export const config = { path: "/*" };
