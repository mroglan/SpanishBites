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

Content lives in `content/**/*.md`, with YAML frontmatter and slug references.
The library and individual pages share those files. See [the editing guide](content/README.md)
and [migration notes](docs/content-migration.md). The recovered JSON and Drive
archive are no longer runtime dependencies; Drive documents have not yet been imported.

## Checks

```sh
npx tsc --noEmit
npm test -- --runInBand
```
