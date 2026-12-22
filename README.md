# Spanish Bites

Spanish literature library built with Next.js 16 (Pages Router), React 19, and
[Content Collections](https://www.content-collections.dev/). No database,
accounts, or paid access. The UI uses Material UI 9 with Emotion styling.

## Development

```sh
nvm install
nvm use
npm ci
npm run dev
```

`.nvmrc` and `package.json` require Node 26. Next.js uses its default Turbopack
bundler in development and production. React 19 and the UI dependencies support normal npm peer dependency resolution;
no legacy peer flags are required.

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
npm test
npm run build
```

Typecheck and tests generate content first, so they work on a fresh checkout.

Component interaction tests use React Testing Library and Vitest. Browser smoke
tests use Playwright against a running site:

```sh
npx playwright install chromium
npm run build
npm start
# In another terminal:
npm run test:browser
```
