import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, LoaderCircle, CircleCheck, TriangleAlert, Copy, Check, ArrowUpRight } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa6';
import SectionHeading from '../components/SectionHeading';
import MagneticButton from '../components/MagneticButton';
import StatusDot from '../components/StatusDot';
import { profile } from '../data/profile';
import { fadeUp, stagger, viewport, scaleIn } from '../animations/variants';

/**
 * Where messages go:
 *  - VITE_CONTACT_ENDPOINT if set (e.g. your hosted Express API: https://api.example.com/api/contact)
 *  - local dev → the Express API in /server (proxied at /api/contact)
 *  - static hosting (GitHub Pages) → FormSubmit relay, which emails the message to you
 */
const ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT ||
  (import.meta.env.DEV ? '/api/contact' : `https://formsubmit.co/ajax/${profile.email}`);
const IS_FORMSUBMIT = ENDPOINT.includes('formsubmit.co');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  else if (v.name.length > 80) e.name = 'Name is too long.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.subject.trim().length < 3) e.subject = 'Subject should be at least 3 characters.';
  else if (v.subject.length > 150) e.subject = 'Subject is too long.';
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  else if (v.message.length > 5000) e.message = 'Message is too long (max 5000 characters).';
  return e;
}

const channels = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, copy: profile.email },
  { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref, copy: profile.phone },
  { icon: FaLinkedinIn, label: 'LinkedIn', value: profile.linkedinHandle, href: profile.linkedin, external: true },
  { icon: MapPin, label: 'Location', value: profile.location },
];

function Channel({ c, i }) {
  const [copied, setCopied] = useState(false);
  const Icon = c.icon;
  const doCopy = async () => {
    try { await navigator.clipboard.writeText(c.copy); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* unavailable */ }
  };
  const body = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center border border-line-strong text-signal transition group-hover:border-signal"><Icon size={18} /></span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">CH-0{i + 1} · {c.label}</span>
        <span className="block truncate text-[15px] text-fg">{c.value}</span>
      </span>
      {c.external && <ArrowUpRight size={16} className="text-fg-dim group-hover:text-signal" />}
    </>
  );
  return (
    <motion.li variants={fadeUp} className="group panel flex items-center gap-2 p-3 transition-colors hover:border-line-strong sm:p-4">
      {c.href ? (
        <a href={c.href} target={c.external ? '_blank' : undefined} rel={c.external ? 'noopener noreferrer' : undefined} className="flex min-w-0 flex-1 items-center gap-4">{body}</a>
      ) : (
        <div className="flex min-w-0 flex-1 items-center gap-4">{body}</div>
      )}
      {c.copy && (
        <button type="button" onClick={doCopy} aria-label={`Copy ${c.label.toLowerCase()}`} className="grid h-10 w-10 shrink-0 place-items-center text-fg-dim transition hover:bg-void-700 hover:text-fg">
          {copied ? <Check size={16} className="text-secure" /> : <Copy size={16} />}
        </button>
      )}
      <span className="sr-only" aria-live="polite">{copied ? 'Copied to clipboard' : ''}</span>
    </motion.li>
  );
}

function Field({ id, label, error, children, count, max }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor={id} className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-mute">{label}</label>
        {max && <span className={`font-mono text-[10px] ${count > max ? 'text-alert' : 'text-fg-dim'}`}>{count}/{max}</span>}
      </div>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-error`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-alert">
            <TriangleAlert size={13} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const empty = { name: '', email: '', subject: '', message: '', website: '' };

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const set = (k) => (e) => { const next = { ...values, [k]: e.target.value }; setValues(next); if (touched[k]) setErrors(validate(next)); };
  const blur = (k) => () => { setTouched((t) => ({ ...t, [k]: true })); setErrors(validate(values)); };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length) { document.getElementById(Object.keys(errs)[0])?.focus(); return; }
    if (values.website) { setStatus({ state: 'success', message: 'Message received.' }); return; } // honeypot

    setStatus({ state: 'loading', message: '' });
    const payload = IS_FORMSUBMIT
      ? { name: values.name, email: values.email, _subject: `[Portfolio] ${values.subject}`, subject: values.subject, message: values.message, _template: 'table', _captcha: 'false' }
      : values;
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
      const data = await res.json().catch(() => ({}));
      const ok = res.ok && (data.success === true || data.success === 'true');
      if (!ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.message || `Request failed (${res.status})`);
      }
      setStatus({ state: 'success', message: IS_FORMSUBMIT ? "Message sent. Thanks for reaching out — I'll get back to you soon." : data.message });
      setValues(empty);
      setTouched({});
    } catch (err) {
      setStatus({ state: 'error', message: err instanceof TypeError ? "Couldn't reach the mail relay. Please use the email link below." : err.message });
    }
  };

  const loading = status.state === 'loading';
  const aria = (k) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `${k}-error` : undefined });
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject || 'Hello Shyam')}&body=${encodeURIComponent(values.message)}`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-x relative">
        <SectionHeading id="contact-title" index="08" label="Contact" title="Let's Build Reliable Systems" highlight="Together."
          description="I'm always interested in connecting with engineering professionals, recruiters, and teams working on cloud infrastructure, DevOps, and Site Reliability Engineering." />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          <div>
            <motion.ul variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={viewport} className="space-y-3">
              {channels.map((c, i) => <Channel key={c.label} c={c} i={i} />)}
            </motion.ul>
            <div className="mt-5 border border-secure/30 bg-secure/[0.05] p-5">
              <p className="flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-wider text-secure"><StatusDot size={7} /> Channel open</p>
              <p className="mt-2 text-[14.5px] text-fg-mute">Interested in SRE, DevOps, production engineering and cloud operations conversations — Pune or remote.</p>
            </div>
          </div>

          <motion.form variants={scaleIn} initial="hidden" whileInView="show" viewport={viewport} onSubmit={onSubmit} noValidate aria-describedby="form-status" className="hud panel-raised relative p-5 sm:p-8">
            <div className="mb-6 flex items-center justify-between border-b border-line pb-4">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-fg"><span className="text-signal">&gt;</span> Open secure channel</p>
              <span className="font-mono text-[10px] uppercase text-fg-dim">TLS · encrypted</span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name" error={touched.name && errors.name}>
                <input id="name" name="name" autoComplete="name" className="input-field" placeholder="Your name" value={values.name} onChange={set('name')} onBlur={blur('name')} maxLength={80} {...aria('name')} />
              </Field>
              <Field id="email" label="Email" error={touched.email && errors.email}>
                <input id="email" name="email" type="email" inputMode="email" autoComplete="email" className="input-field" placeholder="you@company.com" value={values.email} onChange={set('email')} onBlur={blur('email')} maxLength={120} {...aria('email')} />
              </Field>
              <div className="sm:col-span-2">
                <Field id="subject" label="Subject" error={touched.subject && errors.subject}>
                  <input id="subject" name="subject" className="input-field" placeholder="SRE opportunity, collaboration, ..." value={values.subject} onChange={set('subject')} onBlur={blur('subject')} maxLength={150} {...aria('subject')} />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field id="message" label="Message" error={touched.message && errors.message} count={values.message.length} max={5000}>
                  <textarea id="message" name="message" rows={6} className="input-field resize-y" placeholder="Tell me a bit about the role or idea..." value={values.message} onChange={set('message')} onBlur={blur('message')} {...aria('message')} />
                </Field>
              </div>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
              </div>
            </div>
            <div className="mt-7 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
              <a href={mailto} className="font-mono text-[11px] uppercase tracking-wider text-fg-dim underline-offset-4 hover:text-signal hover:underline">or email directly →</a>
              <MagneticButton type="submit" variant="primary" disabled={loading} aria-busy={loading} className="disabled:cursor-wait disabled:opacity-80">
                {loading ? <><LoaderCircle size={16} className="animate-spin" /> Transmitting…</> : <><Send size={15} /> Send Message</>}
              </MagneticButton>
            </div>
            <div id="form-status" aria-live="polite" role="status">
              <AnimatePresence mode="wait">
                {(status.state === 'success' || status.state === 'error') && (
                  <motion.div key={status.state + status.message} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className={`mt-5 flex items-start gap-3 border p-4 text-[14.5px] ${status.state === 'success' ? 'border-secure/40 bg-secure/[0.07] text-secure' : 'border-alert/40 bg-alert/[0.07] text-alert'}`}>
                    {status.state === 'success' ? <CircleCheck size={18} className="mt-0.5 shrink-0" /> : <TriangleAlert size={18} className="mt-0.5 shrink-0" />}
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
