# Priyanshu Ojha’s portfolio

The app uses React, TypeScript, Vite and Tailwind. The build generates static pages for the homepage, each project and the résumé. The browser adds navigation, a stampable passport and WordBlitz puzzles to that HTML.

## Run locally

Use the Node 22 version in `.nvmrc` with npm. The npm lockfile is current.

```sh
npm ci
npm run dev
```

Open [the local development site](http://127.0.0.1:8081/). To review the pre-rendered pages and social previews, run the production build and open [the preview](http://127.0.0.1:4187/).

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run preview -- --port 4187
```

## Content and artwork

- Edit `src/portfolio.ts` for contact information, project details, skills and questions. The résumé and metadata share that data. Review availability and project details before publishing.
- Each project uses a local paper illustration in `public/<slug>.webp`. The AgriShield and Synapse demonstrations in `src/components/ProjectExamples.tsx` use illustrative data and run locally.
- Change the theme in `src/index.css` and page layouts in `src/App.css`, `src/desk.css`, `src/book.css` and `src/studio.css`. The font files are bundled locally.
- The desk uses local WebP assets, CSS and SVG. The three solo challenges live in `src/components/WordBlitz.tsx`. To play, open the miniature computer or visit `/projects/wordblitz/`.

## Publishing

`netlify.toml` builds with npm and serves `dist`. All page paths have their own HTML files. Retain `404.html` for missing URLs and avoid a wildcard redirect to the homepage.

The default public origin is `https://priyanshu-ojha.netlify.app`. Set `VITE_SITE_URL` to the new origin before building if the domain changes. The build generates canonical URLs, JSON-LD, social preview images, `sitemap.xml`, `robots.txt` and a plain-text `llms.txt` project index. Search engines and assistants decide which pages to include.

## Design credits

The previous hero adapted [React Bits BlurText](https://reactbits.dev/text-animations/blur-text) by David Haz under the [bundled license](public/react-bits-license.txt). The design review used [Unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0), UI UX Pro Max, Impeccable and 0design’s audit. See [the tool notes](DESIGN.md) for the design decisions.

## Pip World on Amplify preview

Open #play-wordblitz, #pip-chatroom or #pip-browser on the preview origin. All three use the same island account. WordBlitz uses the town record and Pip Chatroom uses a separate chatroom record. Browser pages stay in the active window's memory. The reader is adapted from Blood Browser's Markdown traversal under the license in public/blood-browser-license.txt.

The preview uses AppSync Events in ap-south-1. The pip namespace sends refresh hints on /pip/world and /pip/chat. Clients refetch private state through the authenticated API. The app falls back to polling when WebSockets are unavailable. Amplify and Netlify have independent accounts, rooms and messages.

* PIP_EVENT_HOST is the AppSync HTTP hostname.
* PIP_SUBSCRIBE_KEY is a client-visible subscription key. Rotate it before 1 January 2028 and redeploy preview.
* PIP_PUBLISH_TOKEN is server-only. Store it as an Amplify secret. The namespace checks the same high-entropy value in x-pip-publisher before forwarding any event. Keep access to the namespace code restricted. Never commit a populated handler or put this token in a VITE variable.

When configuring a new namespace, replace the placeholder privately before enabling API key publishing. Verify a request with only the subscription key is rejected and a signed-in chat write reaches another browser.

```js
import { util } from '@aws-appsync/utils';
export function onPublish(ctx) {
  const path = ctx.info.channel.path;
  if (path !== '/pip/world' && path !== '/pip/chat') util.unauthorized();
  if (ctx.request.headers['x-pip-publisher'] !== 'PUBLISHER_TOKEN') util.unauthorized();
  return ctx.events.map(({id}) => ({id, payload:{refresh:true}}));
}
```
