This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Contact form

Messages are sent by email through [Resend](https://resend.com). Set these in `.env.local`, and in the hosting provider's environment variables:

| Variable | Needed | Use |
|---|---|---|
| `RESEND_API_KEY` | Yes | API key with "Sending access" only |
| `CONTACT_TO` | No | Receiving address. Defaults to the email in `src/lib/data.ts` |
| `CONTACT_FROM` | No | Sender on your own verified domain. Defaults to `onboarding@resend.dev` |

With the default sender, Resend only delivers to the email address of the Resend account itself, so sign up with the receiving address. Without a key, the form says the message was not sent and shows the email address.

## GitHub contribution chart

`GITHUB_TOKEN` is used to read the public contribution calendar. A classic token with no scopes selected is enough. Without a valid token the chart is left out and the repositories are still shown. The page refreshes the data every hour.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Languages

English is at `/`, Indonesian at `/id` and Arabic, which runs right to left, at `/ar`. The texts are in `src/lib/i18n/en.ts`, `id.ts` and `ar.ts`. English project and job texts live in `src/lib/data.ts`; after a change there, update the same entry in `id.ts` and `ar.ts`. Styles use `start` and `end` instead of `left` and `right`, so Arabic mirrors by itself.

## Robot duel

The home page plays a robot fight behind its content. `src/components/duel-stage.tsx` turns the scroll position into a moment of the fight, `src/lib/duel/story.ts` says what happens when, and `robot.ts`, `effects.ts` and `scene.ts` draw it with Three.js. The `data-duel` gaps in `src/components/home-page.tsx` tie moments to places on the page. `src/components/loading-screen.tsx` covers the page until the robots have loaded.

## 3D terrain

`public/terrain` holds Bromo, Batok and Semeru, baked by `scripts/bake_terrain.py` (needs Python with numpy and Pillow) from [Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/), which are based on SRTM and other open elevation data. `src/lib/terrain-scene.ts` draws them alone at `/hero-3d`, and the duel uses the same model. After a change to the camera or colors, save the opening view again as `public/images/bromo-sunrise-3d.jpg`: it shows before the 3D loads and stays for visitors who prefer less motion.
