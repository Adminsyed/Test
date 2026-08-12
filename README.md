# TechEnjaz Website

Production-ready Next.js + Tailwind starter for TechEnjaz Software Solutions.

## Local setup

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

Push this repository to GitHub, then import it into Vercel. Vercel automatically detects Next.js.

## Custom domain

In Vercel: Project → Settings → Domains → add `techenjaz.com` and `www.techenjaz.com`.

Then configure the DNS records Vercel provides at your DNS provider (for example Cloudflare).

## Contact form

The form currently posts to FormSubmit using `info@techenjaz.com`. On first submission, FormSubmit may require email activation/confirmation. For a more controlled production setup, replace it with a server-side form provider or a transactional email service.

## Branding

Replace the placeholder E-mark with your official TechEnjaz logo in `public/` when available. Update company legal name, address, phone, social links, privacy policy and terms before launch.
