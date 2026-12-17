'use client';

import { useEffect, useState } from 'react';
import { FadeUp, SlideIn } from './Animations';
import { PhoneIcon, MailIcon, HouseIcon, KeyIcon, PortalIcon, PropertyIcon, ArrowUpIcon } from './icons';
import { site, addressLine, mapsUrl } from '@/lib/site';

const inquiryTypes = [
  { value: 'general', label: 'General inquiry' },
  { value: 'renting', label: 'Renting a home' },
  { value: 'resident', label: 'Current resident' },
  { value: 'owner', label: 'Property owner' },
  { value: 'other', label: 'Something else' },
];

const emptyForm = { name: '', email: '', phone: '', type: 'general', message: '', smsConsent: '', website: '' };

// Ethan 12/9: not one big text block. Three cards first; the form opens for the card you pick.
const choices = [
  { type: 'renting', Icon: KeyIcon, tone: 'bg-seaspray text-forest', title: 'I am looking for a home', blurb: 'Ask about a listing, a showing or an application.' },
  { type: 'resident', Icon: PortalIcon, tone: 'bg-sand text-bark', title: 'I live in a Spruce home', blurb: 'Lease questions, renewals, anything the portal does not cover.' },
  { type: 'owner', Icon: PropertyIcon, tone: 'bg-highlight text-spruce', title: 'I own a property', blurb: 'Talk to us about management.' },
];

export default function Contact({ defaultType = 'general', heading = "Let's talk.", intro = 'Pick the card that fits and a short form opens. A person answers.', showChoices = true }) {
  const [formData, setFormData] = useState({ ...emptyForm, type: defaultType });
  const [open, setOpen] = useState(!showChoices);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const [focused, setFocused] = useState(null);

  // The Owners section preselects "Property owner" through this event.
  useEffect(() => {
    const onInquiry = (e) => { setFormData((f) => ({ ...f, type: e.detail?.type || f.type })); setOpen(true); };
    window.addEventListener('spruce:inquiry', onInquiry);
    return () => window.removeEventListener('spruce:inquiry', onInquiry);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, page: window.location.href }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong.');
      setStatus('sent');
      setFormData(emptyForm);
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Something went wrong.');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClass = (field) =>
    `w-full bg-sand/70 border-[1.5px] rounded-xl px-4 py-3.5 text-sm text-forest font-brand outline-none transition-colors duration-200 placeholder:text-forest/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spruce ${
      focused === field ? 'border-spruce' : 'border-spruce/30 hover:border-spruce/60'
    }`;
  const labelClass = 'block eyebrow text-xs text-spruce mb-2';

  return (
    <section id="contact" className="py-20 md:py-24 px-6 md:px-12 bg-cream text-forest">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[0.8fr_1.2fr] gap-12 md:gap-20 items-start">
        <SlideIn direction="left">
          <p className="eyebrow text-sm text-spruce mb-3">Contact</p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] text-forest mb-4">{heading}</h2>
          <p className="text-base leading-relaxed mb-10 max-w-md">{intro}</p>

          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <PhoneIcon className="w-6 h-6 text-spruce flex-none mt-0.5" />
              <div>
                <a href={site.phone.tel} className="text-sm font-semibold text-forest">{site.phone.display}</a>
                <p className="text-sm">{site.hours.display}. Press an extension any time:</p>
                <ul className="mt-2 grid grid-cols-[auto_1fr_auto] gap-x-3 gap-y-1 text-sm">
                  {site.extensions.map((x) => (
                    <li key={x.key} className="contents">
                      <span className="font-semibold text-spruce tabular-nums">{x.key}</span>
                      <span>{x.label}</span>
                      <span className="text-forest/70">{x.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MailIcon className="w-6 h-6 text-spruce flex-none mt-0.5" />
              <div>
                <a href={`mailto:${site.email}`} className="text-sm font-semibold text-forest">{site.email}</a>
                <p className="text-sm">We respond within 24 hours</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <HouseIcon className="w-6 h-6 text-spruce flex-none mt-0.5" />
              <div>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-forest">{addressLine}</a>
                <p className="text-sm">Serving the Wichita metro</p>
              </div>
            </div>
          </div>
        </SlideIn>

        <FadeUp delay={0.15}>
          {showChoices && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5" role="group" aria-label="What is this about">
              {choices.map(({ type, Icon, tone, title, blurb }) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => { setFormData((f) => ({ ...f, type })); setOpen(true); setStatus('idle'); }}
                  aria-pressed={open && formData.type === type}
                  className={`text-left rounded-2xl p-5 flex flex-col gap-2 border-2 border-forest/15 shadow-[0_2px_0_rgba(22,40,2,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:border-forest hover:shadow-[0_6px_0_rgba(22,40,2,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${tone} ${open && formData.type === type ? 'ring-2 ring-forest' : ''}`}
                >
                  <span className="flex items-start justify-between"><Icon className="w-7 h-7" /><ArrowUpIcon className="w-5 h-5 rotate-90 opacity-70" /></span>
                  <span className="font-semibold leading-tight">{title}</span>
                  <span className="text-sm">{blurb}</span>
                  <span className="mt-1 text-xs font-semibold underline underline-offset-2">Start here</span>
                </button>
              ))}
            </div>
          )}
          <div className={`rounded-3xl p-6 md:p-10 border border-spruce/30 ${open ? '' : 'hidden'}`} id="inquiry-form">
            {status === 'sent' ? (
              <div className="text-center py-12" role="status">
                <h3 className="text-xl text-forest mb-2">Message sent.</h3>
                <p className="text-sm">We&apos;ll be in touch soon.</p>
                <button type="button" onClick={() => setStatus('idle')} className="mt-6 text-sm text-spruce underline underline-offset-2">
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate={false}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="inq-name" className={labelClass}>Name</label>
                    <input
                      id="inq-name"
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      placeholder="Your name"
                      className={inputClass('name')}
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-email" className={labelClass}>Email</label>
                    <input
                      id="inq-email"
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      placeholder="you@email.com"
                      className={inputClass('email')}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="inq-phone" className={labelClass}>Phone</label>
                    <input
                      id="inq-phone"
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setFocused('phone')}
                      onBlur={() => setFocused(null)}
                      placeholder={site.phone.display}
                      className={inputClass('phone')}
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-type" className={labelClass}>I am a</label>
                    <select
                      id="inq-type"
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      onFocus={() => setFocused('type')}
                      onBlur={() => setFocused(null)}
                      className={inputClass('type')}
                    >
                      {inquiryTypes.map((t) => (
                        <option key={t.value} value={t.value}>{t.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-message" className={labelClass}>Message</label>
                  <textarea
                    id="inq-message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    placeholder="Tell us how we can help..."
                    className={`${inputClass('message')} resize-none`}
                  />
                </div>

                {/* Honeypot: real people never see or fill this. */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="inq-website">Website</label>
                  <input id="inq-website" type="text" name="website" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleChange} />
                </div>

                {/* SMS consent. This wording carries the A2P 10DLC registration. Restyle, never reword. */}
                <div className="p-4 bg-sand/70 rounded-xl flex flex-col gap-3 border border-spruce/20">
                  <p className="text-xs leading-relaxed text-forest">
                    Spruce Residential LLC would like your consent to send informational text message communications from +13164444365 to your mobile number listed above, in response to your questions or to provide information relevant to your relationship with us. Consent is not a condition of purchase. Message frequency varies. Message and data rates may apply. Reply &apos;STOP&apos; to unsubscribe at any time. Reply &apos;HELP&apos; for assistance or more information. We do not share your mobile opt-in information with anyone. See our{' '}
                    <a href="/privacy" className="text-spruce underline hover:text-forest">privacy policy and messaging terms and conditions</a>
                    {' '}for more information.
                  </p>
                  <label className="flex items-center gap-2 text-xs text-forest cursor-pointer">
                    <input
                      type="radio"
                      name="smsConsent"
                      value="yes"
                      required
                      checked={formData.smsConsent === 'yes'}
                      onChange={(e) => setFormData({ ...formData, smsConsent: e.target.value })}
                      className="accent-spruce flex-shrink-0"
                    />
                    Yes, I consent to receive informational messages from Spruce Residential LLC
                  </label>
                  <label className="flex items-center gap-2 text-xs text-forest cursor-pointer">
                    <input
                      type="radio"
                      name="smsConsent"
                      value="no"
                      checked={formData.smsConsent === 'no'}
                      onChange={(e) => setFormData({ ...formData, smsConsent: e.target.value })}
                      className="accent-spruce flex-shrink-0"
                    />
                    No, I do not want to receive any text messages from Spruce Residential LLC
                  </label>
                </div>

                {status === 'error' && (
                  <p className="text-sm text-forest" role="alert">
                    {error} Call us at <a href={site.phone.tel} className="underline">{site.phone.display}</a> or email{' '}
                    <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-spruce px-8 py-3.5 text-[0.95rem] font-semibold text-highlight transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0 w-full sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spruce"
                >
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                </button>
              </form>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
