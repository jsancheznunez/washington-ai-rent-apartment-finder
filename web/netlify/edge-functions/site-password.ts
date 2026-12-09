// Password-protects the whole site (pages, assets and functions) with HTTP Basic Auth.
// Works on every Netlify plan. Set SITE_PASSWORD in Netlify to turn it on; leave it unset to turn it off.
// Optional: SITE_USERNAME (default: any username is accepted, only the password is checked).

declare const Netlify: { env: { get(name: string): string | undefined } };

const REALM = "DC Apartment Finder";

function safeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const x = enc.encode(a);
  const y = enc.encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

function decodeBasic(header: string | null): { user: string; pass: string } | null {
  if (!header || !header.startsWith("Basic ")) return null;
  try {
    const bytes = Uint8Array.from(atob(header.slice(6).trim()), (c) => c.charCodeAt(0));
    const text = new TextDecoder().decode(bytes);
    const i = text.indexOf(":");
    if (i < 0) return null;
    return { user: text.slice(0, i), pass: text.slice(i + 1) };
  } catch {
    return null;
  }
}

export default async (request: Request) => {
  const password = Netlify.env.get("SITE_PASSWORD");
  if (!password) return; // protection off: continue to the site

  const username = Netlify.env.get("SITE_USERNAME");
  const creds = decodeBasic(request.headers.get("authorization"));
  if (creds && safeEqual(creds.pass, password) && (!username || safeEqual(creds.user, username))) {
    return; // authorized: continue to the page or function
  }

  return new Response("Password required.", {
    status: 401,
    headers: {
      "www-authenticate": `Basic realm="${REALM}", charset="UTF-8"`,
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
    },
  });
};

export const config = { path: "/*" };
