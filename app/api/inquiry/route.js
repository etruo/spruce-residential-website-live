import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { site } from '@/lib/site';

// Website inquiry form. Validates, drops bots, rate-limits, and emails the message.
// Two ways to send, checked in this order:
//   1. Our own Google Workspace mailbox over SMTP (SMTP_USER + SMTP_PASS, an app password).
//      Nothing to sign up for and no DNS; mail comes from our own domain.
//   2. Resend's REST API (RESEND_API_KEY), domain verified at resend.com.
// With neither set it runs dry on previews and local builds (logs the full message,
// returns ok). In production with neither set it refuses, so the visitor sees the
// phone and email fallback instead of a false "sent". Every email also goes to a
// records inbox so the SMS consent answer has a durable home.
//
// Env (set in Vercel):
//   SMTP_USER             the Workspace mailbox that sends, e.g. hello@spruceresidential.com
//   SMTP_PASS             a Google app password for that mailbox (2-step verification on)
//   SMTP_HOST, SMTP_PORT  default smtp.gmail.com, 465
//   RESEND_API_KEY        alternative sender, from resend.com
//   INQUIRY_FROM          e.g. "Spruce Residential <hello@spruceresidential.com>" (SMTP: must be the mailbox or one of its aliases)
//   INQUIRY_TO            comma-separated inboxes for every inquiry (Ethan + Brisa); default hello@spruceresidential.com
//   INQUIRY_TO_OWNERS     optional separate inboxes for "Property owner" inquiries
//   INQUIRY_RECORDS       bcc on every send, default INQUIRY_TO (consent record)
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

// Best-effort per-IP limit: 5 submissions per 10 minutes per warm serverless instance.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

function sameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true; // same-origin fetches from older browsers omit it
  try {
    const host = new URL(origin).host;
    const own = new URL(site.url).host;
    return host === own || host === `www.${own}` || host.endsWith('.vercel.app') || host.startsWith('localhost');
  } catch {
    return false;
  }
}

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
  if (!sameOrigin(request)) {
    return NextResponse.json({ ok: false, error: 'Bad origin.' }, { status: 403 });
  }
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'Too many messages in a row. Please call us instead.' }, { status: 429 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Bad request.' }, { status: 400 });
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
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
  // Ethan 12/9: keep it simple, every inquiry goes to the same inboxes (his and Brisa's,
  // set in INQUIRY_TO). INQUIRY_TO_OWNERS stays optional for a separate owner inbox later.
  const defaultTo = splitList(process.env.INQUIRY_TO).length ? splitList(process.env.INQUIRY_TO) : [site.email];
  const owners = splitList(process.env.INQUIRY_TO_OWNERS);
  const to = type === 'owner' && owners.length ? owners : defaultTo;
  const cc = splitList(process.env.INQUIRY_CC);
  const bcc = splitList(process.env.INQUIRY_RECORDS || process.env.INQUIRY_TO || site.email).filter((a) => !to.includes(a));
  const subject = `Website inquiry · ${typeLabel} · ${name}`;

  const text = [
    `Type: ${typeLabel}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || '(none given)'}`,
    `SMS consent: ${smsConsent}`,
    `Received: ${receivedAt}`,
    `Page: ${page || '(unknown)'}`,
    '',
    message,
  ].join('\n');
  const html = `<pre style="font-family:system-ui,sans-serif;white-space:pre-wrap">${escapeHtml(text)}</pre>`;

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const apiKey = process.env.RESEND_API_KEY;

  if (smtpUser && smtpPass) {
    const from = process.env.INQUIRY_FROM || `${site.name} <${smtpUser}>`;
    try {
      const transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT || 465),
        secure: Number(process.env.SMTP_PORT || 465) === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });
      const info = await transport.sendMail({ from, to, cc: cc.length ? cc : undefined, bcc: bcc.length ? bcc : undefined, replyTo: email, subject, text, html });
      console.log('[inquiry] sent via smtp', JSON.stringify({ id: info.messageId, to, bcc, subject, smsConsent, receivedAt }));
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error('[inquiry] smtp failed', err?.message, JSON.stringify({ subject, text }));
      return NextResponse.json({ ok: false, error: 'We could not send your message.' }, { status: 502 });
    }
  }

  if (!apiKey) {
    if (process.env.VERCEL_ENV === 'production') {
      // Never show a false "sent" on the live site. The log keeps the message.
      console.error('[inquiry] no sender configured in production (SMTP_USER/SMTP_PASS or RESEND_API_KEY); message not sent', JSON.stringify({ to, subject, text }));
      return NextResponse.json({ ok: false, error: 'Our form is not taking messages right now.' }, { status: 503 });
    }
    console.log('[inquiry dry-run] would send', JSON.stringify({ to, cc, bcc, subject, replyTo: email, text }));
    return NextResponse.json({ ok: true, dryRun: true });
  }

  const from = process.env.INQUIRY_FROM || `${site.name} <website@spruceresidential.com>`;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to,
        cc: cc.length ? cc : undefined,
        bcc: bcc.length ? bcc : undefined,
        reply_to: email,
        subject,
        text,
        html,
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      console.error('[inquiry] resend failed', res.status, detail.slice(0, 500), JSON.stringify({ subject, text }));
      return NextResponse.json({ ok: false, error: 'We could not send your message.' }, { status: 502 });
    }
    const data = await res.json().catch(() => ({}));
    console.log('[inquiry] sent', JSON.stringify({ id: data.id, to, bcc, subject, smsConsent, receivedAt }));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[inquiry] error', err?.message, JSON.stringify({ subject, text }));
    return NextResponse.json({ ok: false, error: 'We could not send your message.' }, { status: 502 });
  }
}

export async function GET() {
  return NextResponse.json({ ok: false, error: 'POST only.' }, { status: 405 });
}
