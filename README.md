# Lumetech Premium Agency Website

A production-ready Next.js 14 App Router website for Lumetech Technologies, built as a premium SaaS-style software development agency site.

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Shadcn-style UI components
- Framer Motion animations
- MongoDB with Mongoose
- NextAuth credentials login for admin
- SEO metadata, Open Graph, JSON-LD, sitemap, and robots

## Features

- High-converting home page with hero, services, case studies, process, testimonials, FAQ, and CTA
- About, contact, services, dynamic service pages, blog listing, and dynamic blog detail pages
- MongoDB-backed lead capture API
- MongoDB-backed blog creation API with static seed blogs for SEO-safe builds
- Admin panel for creating posts and viewing leads
- Dark and light mode
- Floating WhatsApp button
- Loading skeletons and scroll animations
- Local optimized hero visual in `public/images/hero-platform.png`

## Environment Variables

Create `.env.local` from `.env.example`.

```bash
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/lumetech
NEXTAUTH_SECRET=replace-with-a-long-random-secret
NEXTAUTH_URL=http://localhost:3000
ADMIN_EMAIL=admin@lumetech.info
ADMIN_PASSWORD=replace-with-a-strong-password
NEXT_PUBLIC_SITE_URL=https://lumetech.info
NEXT_PUBLIC_WHATSAPP_NUMBER=917317511831
```

`MONGODB_URI` is required for contact lead storage and admin-created blog posts. Without it, the public blog still works from the included seed content.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```

All three commands pass in this workspace.

## Deployment

1. Push this repository to GitHub.
2. Import it into Vercel.
3. Add the environment variables from `.env.example`.
4. Deploy.

For production, set `NEXTAUTH_URL` and `NEXT_PUBLIC_SITE_URL` to the final domain.

## Security Note

The project is pinned to the latest available Next.js 14 patch release, `14.2.35`, to honor the requested stack. `npm audit` currently reports a Next.js advisory whose automatic fix upgrades to Next.js 16, which is a breaking stack change. The app avoids remote image patterns and uses a local hero asset, but teams with strict security gates should consider approving a Next 16 upgrade.
