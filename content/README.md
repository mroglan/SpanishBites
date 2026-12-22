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
authors:
  - garcilaso-de-la-vega
timePeriod: renaissance
genres:
  - poetry
```

Use actual filenames from the corresponding folder when adding references.
The loader rejects missing references and invalid filenames. Library cards and
individual pages read these same files.

The body supports Markdown headings, bullets, numbered lists, bold, italics,
links, images, blockquotes, and code. End a poetry line with two spaces to retain
its line break; leave a blank line between stanzas. Raw HTML is escaped.

Authors, periods, blog posts, and bites have a single body (biography, intro,
article, and quotation respectively). Books and passages use field markers to
separate independently rendered sections. Keep these markers even when a field
is empty; headings inside the sections remain ordinary Markdown:

```markdown
<!-- field: spanishText -->

First Spanish line  
Second Spanish line

<!-- field: englishText -->

English translation…

<!-- field: commentary -->

## Key themes

- Love
- Nature
```

Books use `desc` and `detailedInfo` markers. Passage vocabulary stays in
frontmatter as `term`/`def` pairs. Timeline events stay in their period's
frontmatter; each event's `desc` supports Markdown. Genres contain only metadata.

Keep local images in `public/content-images` and reference them as
`/content-images/example.jpg`. Existing remote image links have been retained;
their availability is not guaranteed. Missing source text remains empty.

Run `npm test -- --runInBand` and `npx tsc --noEmit` after changes. No database,
recovery directory, or Drive connection is required to run the website.

## Daily bite schedule

Edit `config/bite-schedule.json`. Its `timezone` controls the calendar day; each
`schedule` key is a `YYYY-MM-DD` date and its value is a filename slug from
`content/bites` (without `.md`). The initial schedule alternates the two recovered
bites every day from December 21, 2026 through December 31, 2030, including leap
day. Replace individual entries as more bites are restored.

Unscheduled dates show no bite. A reference to a missing bite is an error. Home
and library pages resolve the schedule on each request, so a fresh page load
after midnight shows the new bite. Already-open tabs need a refresh.
