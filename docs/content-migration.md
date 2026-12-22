# Initial recovered-content migration

Imported 238 records: 74 authors, 49 books, 56 passages, 15 time periods,
31 genres, 11 blog posts, and 2 bites. Original recovery files are unchanged.
Drive source documents have not been imported.

The initial import script is preserved in Git history. Runtime content now uses
Content Collections. Each source filename supplies its slug; relationships use
`authorSlugs`, `genreSlugs`, `timePeriodSlug`, and `bookSlug`. Generated types
replace the former database interfaces, and `_id` is no longer used by the UI.

Books and passages were converted from custom field markers into standard YAML
fields plus a Markdown body. Existing field values and Markdown text are preserved.
No legacy ID redirects are maintained.

Author biographies surviving inside book records were consolidated into the
corresponding author files. Draft.js blocks were converted to Markdown, retaining
text, emphasis, links, images, code, and intentional line breaks. Underline is
represented by italic emphasis because standard Markdown has no underline.
Embedded base64 images were extracted into local image files. Remote image URLs
remain external. Missing data was not invented or inferred.

Daily bites follow `config/bite-schedule.json`, a new editorial schedule rather
than a reconstruction of the historical schedule. Filename changes update URLs and must also update any
incoming slug references.
