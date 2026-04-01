# Whisperframe AI

Whisperframe AI is a concept Next.js startup site for an AI launch rehearsal studio. The product simulates the hidden customer, support, executive, and market reactions a product launch could trigger before teams go live.

## What The Demo Includes

- A landing page for the Whisperframe concept and positioning.
- An interactive rehearsal studio with scenario presets for common launch moments.
- Live launch temperature scoring, pressure-driver analysis, and channel-by-channel reactions.
- A generated rehearsal brief that can be copied into launch planning.

## Scripts

- `npm run dev` starts the local development server.
- `npm run build` creates a production build.
- `npm run start` serves the production build.
- `npm run lint` runs ESLint.
- `npm run typecheck` runs TypeScript without emitting files.

## Project Shape

- `src/app` contains the App Router pages.
- `src/components/launch-simulator.tsx` powers the interactive rehearsal studio.
- `src/data/site-content.ts` stores the landing page content.

## Deployment

1. Run `npm run build` to generate the production bundle.
2. Deploy to Vercel directly, or run `npm run start` on a Node host after building.

This project now includes a standalone server build, sitemap, robots rules, web app manifest, branded social share images, and a custom not-found page for production use. Public URLs auto-resolve from the deployment environment, so there is no required env-file setup for a normal Vercel deploy.
