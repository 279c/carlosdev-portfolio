# Fleurant Carlos — Next.js Portfolio

A bilingual (English/French) portfolio built with **Next.js, React, TypeScript, and Node.js**.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm start
```

## Contact form setup (optional)
The form UI is included. To send messages to the portfolio email, configure Resend:

1. Create a Resend account and verify a sending domain.
2. Copy `.env.example` to `.env.local`.
3. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL`.
4. Restart the development server.

Without these environment variables, the API safely reports that the email service is not configured; direct email links remain available.

## Before publishing
- Replace the sample project cards with real projects and working links.
- Keep only technologies that reflect your real experience.
- Configure the contact email provider before advertising the form as active.

## Structure
- `app/` — Next.js App Router pages, global styles and Node.js API route
- `components/Portfolio.tsx` — React interface and English/French switch
- `public/images/` — portfolio portrait
