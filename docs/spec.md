# Foglight spec

## Why this exists

To document my life: part journal, part photo album. Something I keep adding to
and want to come back and look at myself. This matters more than anything else
here.

| Visitor    | What they come for                        | Priority |
| ---------- | ----------------------------------------- | -------- |
| Me         | Adding to it and looking back             | Highest  |
| Friends    | An occasional look at the gallery or blog | Middle   |
| Recruiters | The resume                                | Last     |

## Principles

- Publishing comes first. Don't let small details hold back putting things out.
- Content matters more than metadata.
- Content is kept separate from behavior and styling.
- Styling starts minimal and stays easy to change.
- Nothing published carries location data.

## Repos

- This repo is public and holds the shared code, with only example content and
  nothing sensitive.
- Two private repos are built from it, one for real-life events and one for
  online events, for different audiences. Each holds its own content.
- It is built for me. Supporting other users is not a goal.

## Languages

- English and Traditional Chinese are built in. A configurable list of languages
  can come later if needed.
- English is the default and primary language.
- Traditional Chinese is supported, with translations possibly added later.
- English URLs have no prefix; Chinese pages live under `/zh-tw/`.
- The site has a language switcher: an `EN` / `中文` toggle that highlights the
  current language and keeps you on the same page.
- Menus, the bio and other fixed text are translated in v1.
- Fixed interface text lives in one shared file (`src/i18n/ui.ts`). A missing
  string falls back to the default language.
- A language priority list is configurable, such as `[en, zh-tw]`. A post shows
  in the selected language if it exists there, and otherwise in the
  highest-priority language it does exist in.

## v1

### About / home

- **Purpose:** short introduction, plus links to my social accounts.
- **Adding content:** edit a data file (such as YAML). No code changes.
- **v1:** bio and links.

### Gallery

- **Purpose:** photo album.
- **Adding content:** add the image to the repo, with a metadata file next to it
  (date, artist/photographer and their links).
- **v1:** image grid, masonry if possible. Images load efficiently even when
  there are many. Every image has a metadata file.

### Blog

- **Purpose:** journal.
- **Adding content:** create one Markdown file. Each post has its own folder,
  holding one file per language (`en.md`, `zh-tw.md`) and the post's images.
- **v1:** post list and post pages, in multiple languages.

## Later

- Hover details and lightbox in the gallery
- Downloading images in their original format
- Video in the gallery
- Resume page and PDF download, possibly replacing the LaTeX version
- Timeline (vertical, horizontal, or configurable)
- Japanese

## Open questions

- Which metadata fields are required, and which are optional?
- Where do an artist's details live when many images share one artist?
- How should example content stay out of the way of real content, so template
  updates merge cleanly?
- How and when is location data removed from photos?
