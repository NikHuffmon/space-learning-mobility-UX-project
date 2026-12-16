# Your spatial story

**New to editing this site?** Start with [PROFESSOR_REVIEW_SHEET.md](PROFESSOR_REVIEW_SHEET.md). It walks through setup, reading JSON, everyday edits, reviewing changes, and asking AI for help.

This is an independent starter site. Most editing happens in **`src/content/site.json`**. Put photographs and audio in **`public/media/`**. See [FIELD_GUIDE.md](FIELD_GUIDE.md) for examples.

## Preview locally

Install [Node.js](https://nodejs.org/) 22.12 or later and [VS Code](https://code.visualstudio.com/) on your own laptop. These commands work on Windows and macOS.

If this starter is in a repository, use [GitHub Desktop](https://desktop.github.com/) to sign in, choose **File → Clone repository → URL**, paste your project's repository URL, and choose a local folder. Open the cloned folder in VS Code. If the team already gave you a prepared folder, open that folder instead; no creation command is needed.

The correct folder contains this README, `package.json`, `src`, and `public` directly inside it. In VS Code choose **Terminal → New Terminal**, then run:

```sh
npm ci
npm run dev
```

Open the address printed in the terminal. Save your content changes and the preview updates. Ctrl+C stops the preview (Control+C on macOS too). On later sessions, reopen this same folder and run `npm run dev`. Run `npm ci` again if dependencies change. Your folder can live anywhere on your laptop; none of these commands require the original developer's computer paths.

## Make it your own

1. Replace the project title, introductory text, About text, and organization links in `src/content/site.json`.
2. Replace the sample stops with your places. Coordinates use **latitude first, longitude second**. Keep stable, unique IDs.
3. Add photos and audio to `public/media/`, then reference them as `media/your-file.jpg` or `media/your-recording.mp3` in the content file.
4. Write accurate captions, alt text, dates, credits, and source links. Remove the sample illustrations and demo tone from your content when you no longer need them.
5. Use `sections: []` for a single story. Add optional sections when you need to filter places; the section selector and Stories menu appear automatically.
6. Run `npm run build` and check the site before publishing.

Place numbers follow the order of the `stops` array. A section's `stopIds` array determines its own navigation sequence, while place numbers stay tied to the main list.

## Validate and build

```sh
npm run validate
npm test
npm run build
npm run preview
```

The build stops if content is invalid or a local media file is missing. `npm run preview` serves the production build locally. It does not publish anything.

## Publish a separate GitHub Pages site

1. Create a repository owned by the professor or lab. Keep this starter's files at its root: `package.json`, `src`, `public`, and `.github` should be directly inside it.
2. Upload/push the files, including `.github/workflows/deploy.yml` and `package-lock.json`. Exclude `node_modules` and `dist`.
3. In the repository, open **Settings → Pages → Build and deployment → Source**, and choose **GitHub Actions**.
4. Open **Actions → Deploy to GitHub Pages**. A push to `main` or `master` runs the workflow; it can also be started with **Run workflow**.
5. Once deployment succeeds, use the site's URL shown under Settings → Pages. A project site normally uses `https://OWNER.github.io/REPOSITORY/`.

The Vite configuration uses a relative base path, and page navigation uses hash routes. Changing the repository name does not require hardcoding it into the app.

The workflow validates content, builds the site, uploads the `dist` artifact, waits for GitHub to list the artifact, and deploys it. The small `version.json` file lets returning visitors detect a published update while preserving their selected story URL.

## What this starter includes

Home, Explore, Stories, and About pages; a draggable map; numbered and grouped markers; smooth connections; consistent stop-navigation zoom; responsive overview; optional sections; a stop picker; photo carousels with stable caption space; credited audio players; sources; and left/right reading-panel presets.

This starter has no admin login, shared drafts, or automatic content-editing interface. Editing and publication use files and GitHub. The original project’s research files and Vimeo interviews are not copied into new sites.

For a wide-area story, copy `examples/regional-site.json` over `src/content/site.json` before editing. For a new stop, copy the object in `examples/blank-stop.json` into the `stops` array and give it a unique ID and verified coordinates.

Keep the Leaflet/OpenStreetMap attribution on the map. The sample SVG illustrations and demo tone are CC0 demonstration assets; they are not historical media. New media needs its own appropriate credits and reuse terms.
