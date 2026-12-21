# Nasser Gamal Edris: personal link hub

One static page with my accounts and contact details, in English and Arabic (right to left).

Built with Next.js (static export), TypeScript, Tailwind CSS and Framer Motion.

## Run locally

Requires Node.js 22.18 or newer.

```powershell
npm ci
npm run dev          # http://localhost:3000
npm run lint
npm run typecheck
npm run check-links  # requests every visible link
npm run build        # writes the finished site to ./out
```

## Edit content

All links and text are in [src/config/site.ts](src/config/site.ts). Set `hidden: true` to take a link off the page.
The contact card (`/nasser-gamal.vcf`) is generated from the same file.

Do not write phone numbers or email addresses in this file. WhatsApp and email come from `.env.local` (below).

## Settings

Copy `.env.example` to `.env.local`. Git ignores `.env.local`.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_WHATSAPP` | Number in international format. The WhatsApp buttons appear only when it is set. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public email. The Email buttons appear only when it is set. |
| `NEXT_PUBLIC_SITE_URL` | Only for a build published at another address. Sets the base path. |

They are read at build time and end up in the public page, so never put a secret in them.

The published address is `PRODUCTION_URL` in [src/config/site.ts](src/config/site.ts), currently
https://links.nassergamal.com. The share QR code and "Copy link" always use it, also on localhost.

The base path comes from the address: a plain domain builds for the root, and
`https://nassergamale1-sketch.github.io/my-links` builds for the `/my-links` folder.

## Deploy to GitHub Pages

The workflow in [.github/workflows/deploy.yml](.github/workflows/deploy.yml) runs only when started by hand.

1. Settings > Pages > Source: **GitHub Actions**.
2. Actions > Deploy > Run workflow.

To use a custom domain, add a repository variable named `SITE_URL` with the full address, then run the workflow again.

## Credits

Font: Alexandria (SIL Open Font License). Brand icons belong to their owners.
