# SparkMosaic — v1.5.1 (server-first website)

## Updating puzzles

The **only editable source** for puzzle order, answers, and metadata is `data/puzzles.json`.
- **Correct an answer:** find the `id` and edit `answer` and `explanation`.
- **Reorder puzzles:** move the complete JSON object higher or lower in the list. Gallery, numbering and Previous/Next automatically follow this order.
- **Add a puzzle:** add image files to `assets/puzzles-display/` (recommended, WebP) and `assets/thumbs/` (WebP); add one JSON object with a unique `id`, `type`, `title`, `level`, `image`, `display`, `thumb`, `answer`, `explanation` and `category`. Do not create an HTML page. The puzzle will appear automatically.
- **Open a puzzle:** `free-puzzles/puzzle.html?id=missing-number13`. All puzzles use this URL format; older individual HTML puzzle URLs have been removed because they were never published.
- The website must be served from a web server (HTTP/HTTPS), because the browser fetches `data/puzzles.json`. Do not test by double-clicking HTML files.

## Changes in v1.5.1

- Removed unused legacy puzzle redirect pages. Use only `free-puzzles/puzzle.html?id=...`.
- No changes to the layout, animations, answers, or puzzle functionality.

## Changes introduced in v1.5.0

- Missing Number 13: answer corrected from 9 to **3**, with user-provided explanation.
- Fullscreen has **Previous / Next** buttons inside the fullscreen area; arrow keys also navigate. Fullscreen remains active when changing puzzles.
- Removed duplicated answers from individual HTML files. All 47 puzzles now use one `free-puzzles/puzzle.html` page and one `data/puzzles.json` database.
- Shared CSS moved from inline copies to `css/styles.css` (one downloaded/cached stylesheet).
- Removed all 47 legacy single-puzzle redirect pages; the gallery and dynamic puzzle page remain.
- Home and gallery use the central JSON and canonical dynamic URLs.
- Existing visual identity, homepage animation, navigation and contact content retained.

## JSON entry example

```json
{
  "id": "example1",
  "type": "missing-number",
  "category": "Missing Numbers",
  "title": "Missing Number 15",
  "level": "Medium",
  "image": "assets/puzzles-display/example1.webp",
  "display": "assets/puzzles-display/example1.webp",
  "thumb": "assets/thumbs/example1.webp",
  "answer": "3",
  "explanation": "Explain the pattern and calculation here."
}
```

**Important:** JSON does not support comments or trailing commas. Check your syntax when editing.


## Design refinement
Shared tokens: `css/base.css`; shared components: `css/components.css`; general layouts: `css/styles.css`; puzzle viewer: `css/puzzle-detail.css`. See the separate Design System document.

## v1.5.3 — 1 December 2026

- Audited all 47 puzzle illustrations against answers; corrected Missing Number 2 and Picture Equation 10, refined explanations.
- Removed unused assets, legacy JSON and inactive contact script. The image fallback points to the same WebP as display.
- Small responsive CSS improvements; existing design retained. Browser rendering could not be verified in the restricted test environment.
