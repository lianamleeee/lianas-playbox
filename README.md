# Liana’s Playbox

## Run locally

Use Node.js 22 and pnpm 10.34.3. Run `pnpm install --frozen-lockfile` followed by `pnpm dev`.
To preview the GitHub Pages layout, run `pnpm run build --base /lianas-playbox/` and
`pnpm preview --base /lianas-playbox/`. Open the local URL printed by Vite.

## Publish on GitHub Pages

Choose **GitHub Actions** under **Settings → Pages → Build and deployment** once.
Each push to `main` then builds the site and publishes `dist/` to
[Liana’s Playbox](https://lianamleeee.github.io/lianas-playbox/).
To publish the current version again, select **Actions → Deploy Playbox to GitHub Pages → Run workflow**.

## Where to find things

| Folder | What’s inside |
| --- | --- |
| `originals/christmas-tree/` (local only) | The six original Decorate the Christmas Tree PDFs |
| `originals/numbers-play/` (local only) | The original Numbers Play rules and card printouts |
| [public/games](public/games/) | Playable Math Jeopardy, printable games and preview images |
| [public/puzzles](public/puzzles/) | Word searches and answer keys, each with a PDF and a JPG |
| [src/games](src/games/) | The game catalog, cards, and download links |
| [src/puzzles](src/puzzles/) | The puzzle catalog, search, filters, cards, and printable viewer |
| [src/shared](src/shared/) | Icons and focus styles used across the page |

[App.tsx](src/App.tsx) lays out the page. [index.css](src/index.css) contains global, responsive, and print styles.

## Updating the collection

- **On-screen games** — [Math Jeopardy](public/games/math-jeopardy.html) is a standalone game that runs entirely in the browser. Its Playbox link returns to `../#games`. Use `import.meta.env.BASE_URL` for the card link in [games.ts](src/games/games.ts) so it also works under GitHub Pages.
- **Printable games** — Keep the original PDFs in a folder under `originals/`. Put the web copies and preview in `public/games/` and list their filenames in [games.ts](src/games/games.ts).
- **Puzzles** — Put the PDF and JPG in `public/puzzles/`. Add their paths to [puzzles.ts](src/puzzles/puzzles.ts). Include both answer key files if available.

Everything under `public/` can be downloaded, including the original game and puzzle PDFs and answer keys.
Git ignores the local `originals/` archive. The eight PDFs in `public/games/` match the archived files byte for byte.
Keep existing public filenames when replacing files so saved links still work.
