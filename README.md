# SENTINEL — Defend · Detect · Recover

Personal portfolio of **Shyam Rajendra Wasankar**, Application Support & Maintenance Engineer (TCS · Grainger.com) and aspiring SRE & DevOps Engineer.

A defensive-operations / SRE war-room themed portfolio built with **React + Vite + Tailwind CSS + Framer Motion**, plus a **Node.js / Express** contact API.

---

## ✨ Highlights

- "Access granted" boot intro, radar perimeter monitor with sweep + blips, typing SITREP, targeting crosshair cursor, magnetic CTAs
- Animated "Defense Posture" dashboard: streaming charts, counters, error-budget gauge, incident lifecycle. Simulated visuals are clearly labeled **Simulated**
- Scroll-driven experience timeline with expandable responsibility modules
- Keyboard-accessible skill explorer (tabs with arrow-key support)
- Glowing DevOps roadmap with honest status labels (Practicing / Learning / Exploring)
- Project "learning lab" cards with code-drawn visuals (no fake repo links)
- Contact form with client + server validation, honeypot, rate limiting and SMTP email
- Respects `prefers-reduced-motion`, has a skip link, semantic landmarks, ARIA states and visible focus rings
- Lazy-loaded sections, particle canvas paused when the tab is hidden, and a mobile-first layout

## 📁 Structure

```
Porfolio/
├── client/                 React frontend (Vite)
│   ├── public/             favicon, robots.txt, resume PDF
│   └── src/
│       ├── animations/     shared Framer Motion variants
│       ├── components/     Navbar, Footer, TiltCard, MagneticButton, Background, …
│       ├── data/profile.js ← ALL site content lives here
│       ├── hooks/          useCountUp, useTypewriter, useActiveSection, …
│       ├── pages/          Home, NotFound
│       ├── sections/       Hero, Dashboard, About, Experience, Skills, Journey, Projects, Education, Contact
│       └── styles/         Tailwind + design tokens
├── server/                 Express API
│   ├── config/             env + nodemailer transport
│   ├── controllers/        contactController
│   ├── middleware/         validation, rate limiter, error handler
│   ├── routes/             /api/contact, /api/health
│   └── server.js
└── scripts/generate-resume.mjs
```

## 🚀 Run locally

Requires Node.js 18+ (tested on Node 22).

```bash
npm run install:all          # installs root, client and server dependencies
cp server/.env.example server/.env   # already done once; edit as needed
npm run dev                  # client → http://localhost:5173 · API → http://localhost:5050
```

If SMTP is **not** configured, contact messages in development are printed in the server terminal, so the form works out of the box.

### Enable real email (Gmail example)

1. Turn on 2-Step Verification for the Google account.
2. Create an **App Password**: https://myaccount.google.com/apppasswords
3. In `server/.env`:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=your.gmail@gmail.com
   SMTP_PASS=<16-char app password>
   CONTACT_TO=shyam.wasankar2602@gmail.com
   ```
4. Restart `npm run dev`. The server logs `[mail] SMTP ready`.

Credentials stay on the server only. Never put them in `client/`.

## ✏️ Editing content

Everything (text, skills, roadmap status, projects, links) is in **`client/src/data/profile.js`**.

- **Experience years** are calculated automatically from `CAREER_START` (October 2023).
- **Roadmap status**: change `status` to `practicing`, `learning` or `exploring` as you progress.
- **Projects**: when a lab is done, add its `github` / `demo` URLs. The buttons activate automatically.
- **Resume**: replace `client/public/Shyam_Wasankar_Resume.pdf` with your own PDF (same file name), or regenerate the built-in version with `npm run resume`.

## 🏗️ Production build

```bash
npm run build     # builds client/dist
npm start         # Express serves the API and the built site on $PORT (default 5050)
```

## ☁️ Hosting on GitHub Pages (automatic)

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds `client/` and publishes it to GitHub Pages.

- A repo named `<username>.github.io` is served at `https://<username>.github.io/`; any other repo name is served at `https://<username>.github.io/<repo>/`. The workflow detects this automatically.
- **Contact form on Pages:** GitHub Pages is static, so the form sends through [FormSubmit](https://formsubmit.co) to `shyam.wasankar2602@gmail.com`. The **first** message triggers a one-time activation email from FormSubmit; click *Activate* and all later messages arrive normally.
- Prefer your own backend? Deploy `server/` (Render/Railway), then set the repository variable `CONTACT_ENDPOINT` to `https://your-api/api/contact` and set `CORS_ORIGIN` on the server to your Pages URL.
- Optional repository **variables** (Settings → Secrets and variables → Actions → Variables): `SITE_URL` (custom domain), `GOOGLE_SITE_VERIFICATION` (Search Console HTML-tag code).

## 🔎 SEO

Built in: name-first `<title>` and `<h1>`, meta description, canonical URL, Open Graph + Twitter card with `og-image.png`, `Person` / `ProfilePage` / `WebSite` JSON-LD (with LinkedIn + GitHub `sameAs`), pre-rendered crawlable text inside `#root`, `sitemap.xml`, `robots.txt`, web manifest and icons.

To rank for your name:
1. **Google Search Console** → add the site URL → verify with the *HTML tag* method → put the code in the `GOOGLE_SITE_VERIFICATION` repo variable → re-run the workflow → click *Verify*.
2. Submit `sitemap.xml` in Search Console and use *URL Inspection → Request indexing*.
3. Add the site URL to your **LinkedIn** (Contact info → Website) and your **GitHub profile** website field. These links are the strongest early signal.
4. Do the same in **Bing Webmaster Tools** (it can import from Search Console).

## 🔌 API

| Method | Route          | Description |
|-------:|----------------|-------------|
| GET    | `/api/health`  | Liveness + whether mail is configured |
| POST   | `/api/contact` | `{ name, email, subject, message }` → `200 {success, message}` · `400 {errors}` · `429` rate limited · `502/503` mail unavailable |

Validation: name 2–80, valid email ≤120, subject 3–150, message 10–5000 chars. Default rate limit: 5 requests per 15 min per IP.

---

Designed & Engineered by **Shyam Rajendra Wasankar**. *Building Reliability, One System at a Time.*

