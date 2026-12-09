import { NextResponse } from 'next/server';
import { site } from '@/lib/site';

// Website inquiry form. Validates, drops bots, and emails the message through Resend's
// REST API (no SDK). Without RESEND_API_KEY it runs dry: it logs what it would send and
// returns ok, so the form works on previews before the key exists.
//
// Env (set in Vercel):
//   RESEND_API_KEY        from resend.com, domain spruceresidential.com verified
//   INQUIRY_FROM          e.g. "Spruce Residential <website@spruceresidential.com>"
//   INQUIRY_TO            default inbox, default hello@spruceresidential.com
//   INQUIRY_TO_OWNERS     comma-separated inboxes for "Property owner" inquiries (Ethan + Brisa)
//   INQUIRY_CC            optional, e.g. the AppFolio inbound lead address once confirmed

export const runtime = 'nodejs';

const MAX = { name: 120, email: 200, phone: 40, message: 4000 };
const TYPES = {
  general: 'General inquiry',
  renting: 'Renting a home',
  resident: 'Current resident',
  owner: 'Property owner',
  other: 'Something else',
};

function clean(value, max) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function splitList(v) {
  return String(v || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Bad request.' }, { status: 400 });
  }

  // Honeypot: the hidden "website" field is only ever filled by bots.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const phone = clean(body.phone, MAX.phone);
  const message = String(body.message ?? '').trim().slice(0, MAX.message);
  const type = TYPES[body.type] ? body.type : 'general';
  const smsConsent = body.smsConsent === 'yes' ? 'yes' : body.smsConsent === 'no' ? 'no' : 'not answered';
  const page = clean(body.page, 300);

  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: 'Name, email and message are required.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: 'That email address does not look right.' }, { status: 400 });
  }

  const receivedAt = new Date().toISOString();
  const typeLabel = TYPES[type];
  const to = type === 'owner'
    ? splitList(process.env.INQUIRY_TO_OWNERS).length
      ? splitList(process.env.INQUIRY_TO_OWNERS)
      : [process.env.INQUIRY_TO || site.email]
    : [process.env.INQUIRY_TO || site.email];
  const cc = splitList(process.env.INQUIRY_CC);
  const subject = `Website inquiry · ${typeLabel} · ${name}`;

  const lines = [
    `Type: ${typeLabel}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || '(none given)'}`,
    `SMS consent: ${smsConsent}`,
    `Received: ${receivedAt}`,
    `Page: ${page || '(unknown)'}`,
    '',
    message,
  ];
  const text = lines.join('\n');
  const html = `<pre style="font-family:system-ui,sans-serif;white-space:pre-wrap">${escapeHtml(text)}</pre>`;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log('[inquiry dry-run] would send', JSON.stringify({ to, cc, subject, replyTo: email, smsConsent, receivedAt }));
    return NextResponse.json({ ok: true, dryRun: true });
  }

  const from = process.env.INQUIRY_FROM || `${site.name} <website@spruceresidential.com>`;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to, cc: cc.length ? cc : undefined, reply_to: email, subject, text, html }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      console.error('[inquiry] resend failed', res.status, detail.slice(0, 500));
      return NextResponse.json({ ok: false, error: 'We could not send your message.' }, { status: 502 });
    }
    const data = await res.json().catch(() => ({}));
    console.log('[inquiry] sent', JSON.stringify({ id: data.id, to, subject, receivedAt }));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[inquiry] error', err?.message);
    return NextResponse.json({ ok: false, error: 'We could not send your message.' }, { status: 502 });
  }
}

export async function GET() {
  return NextResponse.json({ ok: false, error: 'POST only.' }, { status: 405 });
}
