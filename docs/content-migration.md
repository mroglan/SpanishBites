# Initial recovered-content migration

Imported 238 records: 74 authors, 49 books, 56 passages, 15 time periods,
31 genres, 11 blog posts, and 2 bites. Original recovery files are unchanged.
Drive source documents have not been imported.

`scripts/migrate-content.js` documents the one-time import from local recovered
JSON. Do not rerun it over edited Markdown: it overwrites matching files. Normal
site operation never reads the recovery directory.

Relationships are slug references. Duplicate titles receive deterministic
numeric suffixes. No legacy ID redirects are maintained. The view-model's `_id`
property now carries the slug for compatibility with existing UI components.

Author biographies surviving inside book records were consolidated into the
corresponding author files. Draft.js blocks were converted to Markdown, retaining
text, emphasis, links, images, code, and intentional line breaks. Underline is
represented by italic emphasis because standard Markdown has no underline.
Embedded base64 images were extracted into local image files. Remote image URLs
remain external. Missing data was not invented or inferred.

Daily bites follow `config/bite-schedule.json`, a new editorial schedule rather
than a reconstruction of the historical schedule. Filename changes update URLs and must also update any
incoming slug references.
