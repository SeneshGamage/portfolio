# Senesh Gamage | Portfolio

A fast, responsive personal portfolio built with Next.js. Fork it, swap in your own details, and deploy it on Vercel in about 30 minutes.

**Live site:** https://portfoliosenesh.vercel.app

## Features

- Hero with your photo, short intro and a CV download button
- Skills row with clickable icons (Simple Icons, or your own SVG files)
- Project cards with GitHub and live demo links
- Experience timeline: a line that draws itself as you scroll, with a loop and logos
- Contact form that emails you (Gmail and Nodemailer), with a spam trap
- Loading screen, privacy page and Open Graph preview image
- Protected admin area at `/dashboard` with password and authenticator-app (2FA) login
- Responsive: the menu and "back to top" are hidden on phones, like the design it is inspired by
- GitHub Actions build check on every pull request

## Tech stack

Next.js (App Router), React, plain CSS, SVG animation, Nodemailer, Upstash Redis, Vercel, GitHub Actions.

## Quick start

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/SeneshGamage/portfolio.git
cd YOUR-REPO
npm install
cp .env.example .env.local     # Windows PowerShell: Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000. The site works without any settings. The contact form needs the mail settings below.

## Make it yours

1. **Content:** edit `data/content.js` for your skills, projects and experience.
2. **Text:** edit the hero and bio in `app/page.js`, and your name, links and footer in `app/layout.js`.
3. **Images** (all in `public/`): `assets/photo.webp` (your photo), `logo.png` (header logo), `Your_CV.pdf` (change its name in `app/page.js`), `logos/` (employer and school logos), `icons/` (custom skill icons).
4. **Browser icon:** replace `app/icon.png`, `app/apple-icon.png` and `app/favicon.ico`.
5. **Preview image:** edit the text in `app/opengraph-image.js`.
6. **Colours:** the variables at the top of `app/globals.css` (`--ink`, `--accent`, `--bg`).
7. **Privacy page:** `app/privacy/page.js`. Make sure it matches what your site collects.
8. **Credit and licence:** see Credits and License below.

Replace the placeholders `YOUR-USERNAME` and `20XX` wherever they remain. A quick way to find them: `git grep -n -E "YOUR-USERNAME|20XX|example.com"`.

## Settings (environment variables)

Copy `.env.example` to `.env.local` and fill it in. On Vercel, add the same names under Settings, then Environment Variables.

| Name | What it is |
|---|---|
| `MAIL_USER` | Gmail address that sends the contact messages |
| `MAIL_PASS` | A Gmail [app password](https://myaccount.google.com/apppasswords) (16 characters, no spaces). Needs 2-Step Verification |
| `MAIL_TO` | Where contact messages arrive |
| `SITE_URL` | Your live address, for example `https://your-site.vercel.app` |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Added automatically when you connect Upstash Redis on Vercel. Needed for the dashboard login limits in production |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `ADMIN_TOTP_SECRET`, `SESSION_SECRET` | Dashboard login, created by the setup script below |

Never commit your `.env` files. They are already in `.gitignore`.

## Dashboard login (optional)

1. Run the setup script with your email and a password of at least 12 characters:
   ```bash
   node scripts/setup-admin.mjs "you@example.com" "a-long-password"
   ```
2. Copy the four lines it prints into `.env.local` and into Vercel.
3. Scan `admin-2fa-qr.png` with an authenticator app (Google Authenticator, Microsoft Authenticator, Authy), then delete the file.
4. Sign in at `/dashboard/login` with your email, password and the 6-digit code.

Keep your authenticator secret in a password manager. If you lose it, run the script again and replace the four values.

## Deploy on Vercel

1. Push your copy to GitHub.
2. On [vercel.com](https://vercel.com), choose Add New, then Project, and import the repository.
3. Add the environment variables above.
4. Under Storage, add **Upstash Redis** from the Marketplace and connect it to the project.
5. Deploy. Set `SITE_URL` to your real address and redeploy once.
6. Test the contact form on the live site.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Run the production build |

## Project structure

```
app/            pages, API routes, global CSS, dashboard
components/     header, experience timeline, forms, loading screen
data/           your content (skills, projects, experience)
lib/            mail, login and session helpers
public/         images, logos, icons, CV
scripts/        admin setup script
```

## Credits

- Visual design inspired by [Tim Gesemann's portfolio](https://www.tim-gesemann.dev). This project is written from scratch and uses none of its code or assets. If you fork this project, please keep a credit like this.
- Skill icons from [Simple Icons](https://simpleicons.org) and [Devicon](https://devicon.dev). Fonts via `next/font` (Inter). Animated emoji from Google's Noto Emoji.
- Logos of schools, employers and technologies belong to their owners. Replace them with your own.

## License

The code is released under the [MIT License](LICENSE). The photo, CV, name, text and logos in this repository are mine and are not covered by the licence. Please replace them with your own before publishing your site.