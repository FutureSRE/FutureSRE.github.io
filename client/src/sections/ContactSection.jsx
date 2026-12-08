import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, LoaderCircle, CircleCheck, TriangleAlert, ArrowUpRight } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa6';
import SectionHeader from '../components/SectionHeader';
import { profile } from '../data/profile';
import { fadeUp, stagger, viewport } from '../components/motion';

/**
 * Where messages are sent (first match wins):
 *  - VITE_CONTACT_ENDPOINT, if set (e.g. your hosted Express API: https://api.example.com/api/contact)
 *  - VITE_WEB3FORMS_KEY, if set → Web3Forms relay (free; the access key is public by design)
 *  - local development → the Express API in /server (proxied at /api/contact)
 *  - otherwise → FormSubmit relay (needs a one-time activation email)
 */
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const PROVIDER = import.meta.env.VITE_CONTACT_ENDPOINT ? 'api'
  : WEB3FORMS_KEY ? 'web3forms'
  : import.meta.env.DEV ? 'api'
  : 'formsubmit';
const ENDPOINT = {
  api: import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact',
  web3forms: 'https://api.web3forms.com/submit',
  formsubmit: `https://formsubmit.co/ajax/${profile.email}`,
}[PROVIDER];
const TIMEOUT_MS = 15000;

function buildPayload(v) {
  const base = { name: v.name, email: v.email, subject: v.subject, message: v.message };
  if (PROVIDER === 'web3forms') return { ...base, access_key: WEB3FORMS_KEY, subject: `[Portfolio] ${v.subject}`, from_name: 'Portfolio contact form', replyto: v.email, botcheck: v.website };
  if (PROVIDER === 'formsubmit') return { ...base, _subject: `[Portfolio] ${v.subject}`, _template: 'table', _captcha: 'false', _honey: v.website };
  return v;
}

const mailtoFor = (v) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(v.subject || 'Hello from your portfolio')}&body=${encodeURIComponent(`${v.message}\n\n— ${v.name}${v.email ? ` (${v.email})` : ''}`)}`;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  else if (v.name.length > 80) e.name = 'Name is too long.';
  if (!v.email.trim()) e.email = 'Please enter your email.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.subject.trim().length < 3) e.subject = 'Please add a subject (at least 3 characters).';
  else if (v.subject.length > 150) e.subject = 'Subject is too long.';
  if (v.message.trim().length < 10) e.message = 'Please write a message (at least 10 characters).';
  else if (v.message.length > 5000) e.message = 'Message is too long (max 5000 characters).';
  return e;
}

const details = [
  { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: MapPin, label: 'Location', value: profile.location },
  { icon: FaLinkedinIn, label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin, external: true },
];

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[13px] font-medium text-ink">{label} <span className="text-sage" aria-hidden="true">*</span></label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-error`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#9B3D3D]">
            <TriangleAlert size={13} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const empty = { name: '', email: '', subject: '', message: '', website: '' };

export default function ContactSection() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const set = (k) => (e) => { const next = { ...values, [k]: e.target.value }; setValues(next); if (touched[k]) setErrors(validate(next)); };
  const blur = (k) => () => { setTouched((t) => ({ ...t, [k]: true })); setErrors(validate(values)); };
  const aria = (k) => ({ required: true, 'aria-required': true, 'aria-invalid': !!(touched[k] && errors[k]) || undefined, 'aria-describedby': touched[k] && errors[k] ? `${k}-error` : undefined });

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length) { document.getElementById(Object.keys(errs)[0])?.focus(); return; }
    if (values.website) { setStatus({ state: 'success', message: 'Thank you — message received.' }); return; } // spam honeypot

    setStatus({ state: 'loading', message: '' });
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(buildPayload(values)),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      const ok = res.ok && (data.success === true || data.success === 'true');
      if (!ok) { if (data.errors) setErrors(data.errors); throw new Error(data.message || `Request failed (${res.status}).`); }
      setStatus({ state: 'success', message: PROVIDER === 'api' && data.message ? data.message : "Thank you — your message has been sent. I'll get back to you soon." });
      setValues(empty); setTouched({});
    } catch (err) {
      const network = err?.name === 'AbortError' || err instanceof TypeError;
      setStatus({
        state: 'error',
        message: network
          ? "The message service isn't responding right now. Your message is still here, so you can send it by email instead:"
          : `${err.message} You can also send it by email instead:`,
        mailto: mailtoFor(values),
      });
    } finally {
      clearTimeout(timer);
    }
  };

  const loading = status.state === 'loading';

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="page-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeader id="contact-title" number="08" eyebrow="Contact" title="Let's" italic="Connect"
            intro="I'm always interested in connecting with professionals, recruiters, and teams working in SRE, DevOps, Cloud Infrastructure, and Application Reliability." className="!mb-10" />
          <motion.ul variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={viewport} className="border-t border-line">
            {details.map(({ icon: I, label, value, href, external }) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-forest transition group-hover:border-forest group-hover:bg-forest group-hover:text-ivory"><I size={17} strokeWidth={1.6} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] uppercase tracking-[0.14em] text-mute">{label}</span>
                    <span className="block break-words text-[16px] text-ink">{value}</span>
                  </span>
                  {href && <ArrowUpRight size={17} strokeWidth={1.5} className="shrink-0 text-mute transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest" />}
                </>
              );
              return (
                <motion.li key={label} variants={fadeUp} className="border-b border-line">
                  {href ? (
                    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="group flex items-center gap-4 py-5">{inner}</a>
                  ) : (
                    <div className="group flex items-center gap-4 py-5">{inner}</div>
                  )}
                </motion.li>
              );
            })}
          </motion.ul>
        </div>

        <motion.form variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport} onSubmit={onSubmit} noValidate aria-describedby="form-status"
          className="relative self-start rounded-[28px] border border-line bg-card p-6 shadow-[0_40px_80px_-50px_rgba(53,70,62,.45)] sm:p-10">
          <p className="font-serif text-[1.9rem] leading-tight text-ink">Send a <em className="text-forest">message</em></p>
          <p className="mt-1.5 text-[14px] text-mute">All fields are required.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Name" error={touched.name && errors.name}>
              <input id="name" name="name" autoComplete="name" className="input" placeholder="Your name" value={values.name} onChange={set('name')} onBlur={blur('name')} maxLength={80} {...aria('name')} />
            </Field>
            <Field id="email" label="Email" error={touched.email && errors.email}>
              <input id="email" name="email" type="email" inputMode="email" autoComplete="email" className="input" placeholder="you@company.com" value={values.email} onChange={set('email')} onBlur={blur('email')} maxLength={120} {...aria('email')} />
            </Field>
            <div className="sm:col-span-2">
              <Field id="subject" label="Subject" error={touched.subject && errors.subject}>
                <input id="subject" name="subject" className="input" placeholder="SRE opportunity, collaboration…" value={values.subject} onChange={set('subject')} onBlur={blur('subject')} maxLength={150} {...aria('subject')} />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field id="message" label="Message" error={touched.message && errors.message}>
                <textarea id="message" name="message" rows={6} className="input resize-y" placeholder="How can I help?" value={values.message} onChange={set('message')} onBlur={blur('message')} maxLength={5000} {...aria('message')} />
              </Field>
            </div>
            {/* Honeypot — hidden from people, filled by bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
            </div>
          </div>
          <div className="mt-8 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-[12.5px] text-mute">Protected against spam · never shared</span>
            <button type="submit" disabled={loading} aria-busy={loading} className="btn-primary disabled:cursor-wait disabled:opacity-80">
              {loading ? <><LoaderCircle size={16} className="animate-spin" /> Sending…</> : <><Send size={15} strokeWidth={1.75} /> Send Message</>}
            </button>
          </div>
          <div id="form-status" role="status" aria-live="polite">
            <AnimatePresence mode="wait">
              {(status.state === 'success' || status.state === 'error') && (
                <motion.p key={status.state + status.message} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className={`mt-6 flex items-start gap-3 rounded-2xl p-4 text-[14.5px] ${status.state === 'success' ? 'bg-mist text-forest' : 'bg-[#F6E9E7] text-[#9B3D3D]'}`}>
                  {status.state === 'success' ? <CircleCheck size={18} className="mt-0.5 shrink-0" /> : <TriangleAlert size={18} className="mt-0.5 shrink-0" />}
                  <span>
                    {status.message}
                    {status.mailto && (
                      <> <a href={status.mailto} className="font-medium underline underline-offset-2">Email {profile.email}</a></>
                    )}
                  </span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
