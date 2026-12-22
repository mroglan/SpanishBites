# Spanish Bites

Spanish literature library built with Next.js 16 (Pages Router), React 18, and
[Content Collections](https://www.content-collections.dev/). No database,
accounts, or paid access. The existing Material UI 4 design is retained.

## Development

```sh
nvm install
nvm use
npm ci --legacy-peer-deps
npm run dev
```

`.nvmrc` and `package.json` require Node 26. Next.js uses its default Turbopack
bundler in development and production. React 18 is retained for compatibility
with Material UI 4 and the existing Enzyme tests; React 19/UI modernization is a
separate step. The legacy peer flag is needed for those older UI packages.

Open http://localhost:3000. For this machine's Tailscale preview:
`npm run dev -- --hostname 100.67.135.31`.

## Content architecture

- `content/**/*.md`: Markdown and standard YAML frontmatter; no custom delimiters.
- `content-collections.ts`: schemas, generated slugs, relationship validation.
- `.content-collections/generated`: generated typed records, ignored by Git.
- `src/content/catalog.ts`: direct slug maps and explicit page presentation models.
- `src/content/types.ts`: presentation types derived from generated content types.
- `src/content/schedule.ts`: synchronous date-based bite selection.

The Next.js plugin generates content during builds and watches files during
normal development. Pages import generated data; there is no runtime filesystem
reader, generic collection query, or content-fetching API. Schema/relationship
errors are reported by Content Collections. The catalog composes only the data
needed by the existing UI; source relationships remain slugs.

Home and library use server rendering to select the current bite on each request.
Their Next.js entry points return Promises as required by its API; content access
is synchronous. Other content pages are statically generated.

See [the editing guide](content/README.md) and [migration notes](docs/content-migration.md).
The recovered JSON and Drive archive are not runtime dependencies. Drive material
has not yet been imported.

## Checks

```sh
npm run typecheck
npm test -- --runInBand
npm run build
```

Typecheck and tests generate content first, so they work on a fresh checkout.
