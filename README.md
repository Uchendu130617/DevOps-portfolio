# Reukal DevOps Portfolio

A responsive Next.js App Router portfolio for Uchendu Kalu, Cloud & DevOps Engineer.

## Requirements
- Node.js 20.9 or later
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
npm run start
```

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. Sign in to Vercel with GitHub and import the repository.
3. Keep the detected Next.js framework settings and deploy.
4. In Vercel Project Settings → Domains, add `reukal.com` and `www.reukal.com`.
5. Copy the exact DNS records shown by Vercel into Namecheap Advanced DNS. Do not guess record values.
6. Before changing DNS, preserve existing MX/TXT records and any records used by other subdomains or services.

## Before public launch
- Confirm all profile details and links.
- Add a current CV PDF to `public/` and add a download link if desired.
- Add project-specific architecture diagrams and screenshots.
- Review project descriptions so they accurately reflect completed work.
- Consider replacing the illustrative CSS infrastructure graphic with an original architecture diagram.

## Notes
- The contact action currently opens the visitor's email client; no contact form backend is configured.
- The site does not include a database or server-side contact service.
- Vercel Git integration can automatically build preview deployments and production deployments from the configured production branch.


## Updated portfolio content

The selected-work section includes AWS and Azure deployment projects, the AWS LEMP implementation, and links to the corresponding Medium case studies. A separate technical-writing entry links to the application-stack overview article.

## Local setup

```bash
npm install
npm run dev
```

Validate before deployment:

```bash
npm run lint
npm run build
```


### Mobile navigation and contact buttons

The mobile navigation is a small client-side React component with an accessible toggle button. The “Let's talk” and “Get in touch” calls to action scroll to the Contact section; the email address in that section remains a `mailto:` link.
