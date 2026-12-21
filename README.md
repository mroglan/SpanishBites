# Spanish Bites

The `revamp2026` branch serves the recovered educational content without Fauna,
accounts, or paid access. Contact uses an email link.

## Local preview

This legacy Next.js 10 application currently requires Node 14 for its existing
build tooling (modern Node versions fail in the old PostCSS dependency).

```sh
npm install --legacy-peer-deps
npm exec --yes --package=node@14 -- node node_modules/next/dist/bin/next dev --hostname 127.0.0.1
```

Open http://localhost:3000. No database or payment credentials are needed.
This old runtime is for local preview; dependency modernization is still needed
before a production launch.

## Content

`src/utils/content.ts` reads `data-recovered/collections/*.json` on the server.
Those recovered files must be present locally. Author biographies also use
surviving details embedded in recovered book records. All available detail is
public. The first recovered bite is featured; no historical daily schedule is
implied.

This is a temporary adapter, not the Markdown migration. Next, content will move
to Markdown with frontmatter and readable slugs, with library listings and detail
pages sharing the same source records. The Drive archive is not imported yet.

## Checks

```sh
npx tsc --noEmit
npm test -- --runInBand
```
