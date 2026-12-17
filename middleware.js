import { NextResponse } from 'next/server';

// Preview password gate. Lets teammates see Vercel preview deployments without a Vercel
// account: set PREVIEW_PASSWORD in the Vercel project (Preview environment only) and turn
// Vercel's own Deployment Protection off for previews. Production and local dev are never
// gated. The visitor enters the password once; a cookie keeps them in for 30 days.
export const config = {
  matcher: ['/((?!_next/|api/inquiry|favicon.ico|icon.png|icon.svg|apple-icon.png|opengraph-image.png|robots.txt|sitemap.xml|photos/|equal-housing-logowhite-1000.png).*)'],
};

const COOKIE = 'spruce_preview';

function page(error) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Spruce Residential preview</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#162802;color:#E9E2D0;font-family:system-ui,sans-serif}form{background:#E9E2D0;color:#162802;padding:32px;border-radius:20px;width:min(360px,90vw);display:grid;gap:12px}h1{margin:0;font-size:1.2rem}input{font:inherit;padding:12px;border-radius:10px;border:1.5px solid #35420A;background:#FFE9C0}button{font:inherit;font-weight:600;padding:12px;border-radius:999px;border:0;background:#35420A;color:#DAFEA4;cursor:pointer}p{margin:0;font-size:.9rem}.err{color:#935210}</style></head>
<body><form method="post"><h1>Spruce Residential preview</h1><p>This is a private preview. Enter the password Ethan shared.</p>${error ? '<p class="err">That password did not match.</p>' : ''}<input type="password" name="password" autofocus autocomplete="current-password" aria-label="Password" required><button type="submit">Open preview</button></form></body></html>`;
}

export async function middleware(request) {
  const password = process.env.PREVIEW_PASSWORD;
  if (!password || process.env.VERCEL_ENV !== 'preview') return NextResponse.next();

  if (request.cookies.get(COOKIE)?.value === password) return NextResponse.next();

  if (request.method === 'POST') {
    const form = await request.formData().catch(() => null);
    const given = form?.get('password');
    if (given === password) {
      const res = NextResponse.redirect(request.nextUrl, 303);
      res.cookies.set(COOKIE, password, { httpOnly: true, secure: true, sameSite: 'lax', maxAge: 60 * 60 * 24 * 30, path: '/' });
      return res;
    }
    return new NextResponse(page(true), { status: 401, headers: { 'content-type': 'text/html; charset=utf-8' } });
  }
  return new NextResponse(page(false), { status: 401, headers: { 'content-type': 'text/html; charset=utf-8' } });
}
