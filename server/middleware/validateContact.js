const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RULES = {
  name: { min: 2, max: 80, label: 'Name' },
  email: { min: 5, max: 120, label: 'Email' },
  subject: { min: 3, max: 150, label: 'Subject' },
  message: { min: 10, max: 5000, label: 'Message' },
};

// Strip control characters (keep newlines/tabs in the message body)
const clean = (s, keepNewlines = false) =>
  String(s ?? '')
    .replace(keepNewlines ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, '')
    .trim();

export function validateContact(req, res, next) {
  const body = req.body && typeof req.body === 'object' ? req.body : {};

  // Honeypot: bots fill hidden fields. Pretend success, do nothing.
  if (body.website) {
    return res.status(200).json({ success: true, message: "Thanks! Your message has been received." });
  }

  const data = {
    name: clean(body.name),
    email: clean(body.email).toLowerCase(),
    subject: clean(body.subject),
    message: clean(body.message, true),
  };

  const errors = {};
  for (const [key, r] of Object.entries(RULES)) {
    const v = data[key];
    if (typeof body[key] !== 'string' || !v) errors[key] = `${r.label} is required.`;
    else if (v.length < r.min) errors[key] = `${r.label} must be at least ${r.min} characters.`;
    else if (v.length > r.max) errors[key] = `${r.label} must be at most ${r.max} characters.`;
  }
  if (!errors.email && !EMAIL_RE.test(data.email)) errors.email = 'Please provide a valid email address.';

  if (Object.keys(errors).length) {
    return res.status(400).json({ success: false, message: 'Please correct the highlighted fields.', errors });
  }

  req.contact = data;
  next();
}
