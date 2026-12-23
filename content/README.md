# Editing content

Each `.md` file is one record. Its filename is its slug and determines its URL.
For example, `authors/garcilaso-de-la-vega.md` appears at
`/library/authors/garcilaso-de-la-vega`. Blog files appear at `/maria/blog/<slug>`.
Use lowercase ASCII letters, numbers, and hyphens. Slugs must be unique within a
folder. Renaming a file requires updating references to its slug.

YAML frontmatter (between `---` lines) stores titles, names, dates, image paths,
and relationships. Quote dates and numeric-looking strings. Relationships use
slugs, never copies of another record:

```yaml
authorSlugs:
  - garcilaso-de-la-vega
timePeriodSlug: renaissance
genreSlugs:
  - poetry
```

Use actual filenames from the corresponding folder when adding references.
Content Collections validates schemas and rejects missing references and invalid filenames. Library cards and
individual pages read these same files.

The body supports Markdown headings, bullets, numbered lists, bold, italics,
links, images, blockquotes, and code. End a poetry line with two spaces to retain
its line break; leave a blank line between stanzas. Raw HTML is escaped.

Authors, periods, blog posts, and bites use the Markdown body for their biography,
intro, article, and quotation. Books use the body for their description and an
optional empty `detailedInfo` string in frontmatter for additional analysis.
Passages use the body for commentary; Spanish and English text are multiline
Markdown strings in ordinary YAML frontmatter:

```yaml
spanishText: |-
  Primera línea  
  Segunda línea
englishText: |-
  First line  
  Second line
bookSlug: egloga-i-1542
```

Passage vocabulary stays in frontmatter as `term`/`def` pairs. Timeline events
stay in period frontmatter; each event's `desc` supports Markdown. Genres contain
metadata and an empty body. `content-collections.ts` defines the exact schema.
There are no HTML field markers or custom section parsers.

Keep local images in `public/content-images` and reference them as
`/content-images/example.jpg`. Existing remote image links have been retained;
their availability is not guaranteed. Missing source text remains empty.

Run `npm test -- --runInBand` and `npm run typecheck` after changes. No database,
recovery directory, or Drive connection is required to run the website.

## Daily bite schedule

Edit `config/bite-schedule.json`. Its `timezone` controls the calendar day; each
`schedule` key is a `YYYY-MM-DD` date and its value is a filename slug from
`content/bites` (without `.md`). The schedule runs from December 21, 2026 through
December 31, 2035 and cycles through every bite in a shuffled order, so no bite
repeats until all have been shown. Most bites were imported from the author's
original Word documents; edit or replace entries freely.

Unscheduled dates show no bite. A reference to a missing bite is an error. Home
and library pages are static and regenerate at most every 30 minutes, so the new
bite can appear up to 30 minutes after midnight. Already-open tabs need a refresh.
