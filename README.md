# Portfolio

Next.js (App Router) + React portfolio. Plain JavaScript only — no TypeScript,
no `.ts`/`.tsx` files anywhere in the project.

## Stack

- **Next.js 14** (App Router, `.js` / `.jsx` only)
- **Three.js** — animated particle constellation in the hero
- **Framer Motion** — "react-bits" style animations (`SplitText`, `Reveal`,
  `MagneticButton`, custom cursor)
- **Nodemailer** — working `/contact` page that emails you directly

## 1. Install

```bash
npm install
```

## 2. Personalize

Open **`lib/siteConfig.js`** — this one file drives your name, role, bio,
skills, experience (Goodpegg is already filled in with a 2‑year entry — edit
the wording to match your real work), and the two live projects
(`e-shop-rose-three.vercel.app` and `card-forge-game.vercel.app`), plus your
email and social links.

## 3. Set up the contact form (Nodemailer)

1. Copy the env example:
   ```bash
   cp .env.local.example .env.local
   ```
2. Fill in `.env.local`. If you're using Gmail:
   - Turn on 2‑Step Verification on the Google account.
   - Create an **App Password** at
     https://myaccount.google.com/apppasswords.
   - Use that 16‑character app password as `EMAIL_PASS` (your normal
     password won't work).
   - `CONTACT_TO_EMAIL` is where submissions get delivered — set it to your
     inbox.
3. Any other SMTP provider works too (SendGrid, Mailgun, your own SMTP,
   etc.) — just change `EMAIL_HOST` / `EMAIL_PORT` / `EMAIL_SECURE`
   accordingly.

## 4. Run locally

```bash
npm run dev
```

Visit `http://localhost:3000`. The contact form posts to
`app/api/contact/route.js`, which sends mail via Nodemailer using the env
vars above.

## 5. Deploy

Works out of the box on Vercel. Add the same environment variables
(`EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_SECURE`, `EMAIL_USER`, `EMAIL_PASS`,
`CONTACT_TO_EMAIL`) in your Vercel project settings — `.env.local` is not
committed and won't be deployed automatically.

## Project structure

```
app/
  layout.jsx            # root layout, fonts
  page.jsx               # home page (assembles all sections)
  globals.css             # design tokens / global styles
  contact/page.jsx        # contact page
  api/contact/route.js    # Nodemailer email handler
components/
  Navbar.jsx, Hero.jsx, About.jsx, Skills.jsx, Experience.jsx,
  Projects.jsx, ProjectCard.jsx, Footer.jsx, ContactForm.jsx
  HeroCanvas.jsx           # Three.js constellation background
  SplitText.jsx, Reveal.jsx, MagneticButton.jsx, CustomCursor.jsx  # react-bits style animation primitives
lib/
  siteConfig.js            # <- all your personal content lives here
```

## Notes

- The project card preview embeds the live sites in an `<iframe>`. If either
  site sets `X-Frame-Options` / `frame-ancestors` to block embedding, the
  preview will show blank inside the card — the "Live preview" link/click
  still opens the real site in a new tab regardless.
- Add a `public/resume.pdf` if you want the resume link in `siteConfig.js`
  to work.
