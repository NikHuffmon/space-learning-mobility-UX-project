# Space, Learning & Mobility Stories

An interactive storytelling website for the Space, Learning & Mobility Laboratory (SLaMLab) at Vanderbilt University. The project connects places in Nashville with the people, events, and community histories that shaped them.

The Nashville collection includes Civil Rights (seven places), Education (eight stops covering school history and Nashville’s four HBCUs), and JSS Walk (eleven places with twelve spoken recordings). Each theme has its own map view and sequence.

[Visit the website](https://nikhuffmon.github.io/space-learning-mobility-UX-project/)

## Starting another map story

The [templates folder](templates/README.md) contains a standalone starter, walking and regional examples, sample media, and a field guide for editing content and publishing a new site. It can be copied into its own repository without changing this Nashville collection.

## Exploring the site

The site includes Home, Explore, Stories, Tiny History Desk, and About pages. In the explorer, visitors can drag and zoom the map, select numbered markers, or choose a location from the **All stops** menu. Each stop includes a photo carousel, a short narrative, and additional details and resources. On desktop, the reading panel can expand to show larger photos and text. The map stops zooming out at a downtown overview and groups overlapping markers. Sub-story choices filter the map markers, connecting line, stop menu, and Previous/Next sequence together. The active theme is also available above the map and is preserved in shared URLs.

Map markers are black, with gold highlighting the selected stop. SLaMLab branding uses Vanderbilt gold, and the interface uses black text on white backgrounds. Labels adapt to the map’s zoom level to keep nearby stops readable.

The dashed connecting line represents the story sequence; it is not a walking route.

## Running locally

Install Node.js 22.12 or later, then open a terminal in the project folder—the folder containing `package.json`.

```sh
npm ci
npm run dev
```

Open the local URL printed in the terminal. Changes appear as you save files. Press Ctrl+C to stop the server.

If PowerShell blocks npm scripts, use Command Prompt or run `npm.cmd` in place of `npm`.

To check the production version:

```sh
npm run build
npm run preview
```

The build creates a `dist/` folder. Use the preview URL to view it rather than opening `index.html` directly.

## Project structure

```text
src/
  main.tsx           Pages, navigation, and photo carousel
  MapView.tsx        Map, marker grouping, and zoom limits
  subStories.ts      Groups of related places
  interviews.ts      Tiny History Desk names and video references
  TinyHistoryDesk.tsx Interview collection page
  About.tsx          Lab introduction and project background
  stories.ts         Stop locations, narratives, photos, and sources
  style.css          Site styling and responsive layouts
  updates.ts         Automatic checks for new releases
public/
  images/nashville/  Photographs used in the chapter
docs/research/      Original records and research handoff notes
.github/workflows/
  deploy.yml        GitHub Pages build and deployment
```

The app uses React, TypeScript, Vite, and Leaflet. It builds into static files that GitHub Pages can serve without a backend.

## Updating stories and photographs

Edit `src/stories.ts` to change the chapter. Each stop has a stable ID, title, location, display date, latitude/longitude coordinates, summary, reader note, photographs, details, and resource links. The order of the stops controls the marker numbers and connecting line.

Place website images in `public/images/nashville/` and reference them as `images/nashville/filename.jpg` in the story data. The app adds the deployment base path and release version automatically. Filenames must match exactly, including capitalization.

For each photograph, include descriptive alt text, a caption, its type (such as a historical photograph or modern view), the creator, source URL, license, and any changes made. Distinguish contextual images and present-day views from photographs of the events themselves.

Research materials live in `docs/research/`:

- `original-tour-records.json` preserves the original tour records.
- `photo-substitutions.json` documents the photographs selected for the current chapter.
- `presentation-handoff.txt` lists outstanding questions and material to request from the project team.

The local `filesFromProfessor/` folder is excluded from Git. Copy only the assets intended for the website into `public/`.

## Tiny History Desk

The oral-history page preserves eight interviewees, portraits, and 16 original Vimeo clip references from the Jefferson Street Sound Museum collection. The owner enabled GitHub embedding in December 2026. All 16 clip references returned allowed embed metadata, and playback was confirmed for the first interview on the public site. Interview data lives in `src/interviews.ts`.

See [the editing guide](docs/EDITING.md) for changing stories, sub-stories, images, video references, and project credits.

## Content review

The current chapter brings together material from the supplied tour records and sourced photographs. Some images provide context or show sites today while original project photographs are being located. Captions explain these distinctions.

Before final publication, the project team should review historical dates, site coordinates, narratives, image permissions, and the original marker choices. Keep source and photo credits with the content as it changes.

## GitHub Pages

The repository includes a deployment workflow in `.github/workflows/deploy.yml`. In the repository’s **Settings → Pages**, the deployment source should be **GitHub Actions**.

After reviewing local changes and running `npm run build`, commit and push them when ready to publish. Pushes to `master` or `main` trigger the workflow. The workflow installs dependencies, builds the app, and publishes `dist/`; no manual upload is needed. Check the repository’s **Actions** tab for deployment status.

Keep `package-lock.json` in the repository. The generated `dist/` folder and `node_modules/` are excluded from Git.

Hash routes such as `#/explore` let visitors open and refresh individual pages on GitHub Pages.

### Receiving updates

Production builds include a release identifier. The site checks for a newer release when it opens, when visitors return to the tab, and every minute while visible. When an update is available, it refreshes automatically and preserves the selected story stop. Visitors can keep using the same URL.

These checks require an internet connection and are disabled during local development. A previously cached version that predates this feature must load the new code once before it can check for updates.

## Checking changes

Before publishing, open each page and try the map markers, All stops menu, previous/next controls, and photo carousel. Check a narrow mobile layout and keyboard navigation. As photos rotate, the text beneath them should stay in place. Confirm that images load, source links work, and map attribution remains visible.

## Map and image credits

Leaflet provides the map interface, with background tiles from OpenStreetMap. Preserve the map attribution and follow the [OpenStreetMap tile usage policy](https://operations.osmfoundation.org/policies/tiles/). The map requires an internet connection.

Photograph credits and license links are included in the story data and displayed on the site. The About page provides background on SLaMLab and the broader project.

## Education and JSS Walk

Choose Education or JSS Walk in the map selector, or open them from Stories. The existing Civil Rights sub-stories remain available. Theme links preserve selection when refreshed or shared.

Education currently uses text-led cards because the referenced media was not present in the supplied uploads. JSS Walk includes a Listen section within each place, with multiple tracks where appropriate. Playback does not start automatically, and starting a track pauses any other playing audio. Commercial song files and album art were not copied into these cards.

New theme content is in `src/nashvilleThemes.ts`; spoken files are in `public/audio/jss-walk/`. Education and JSS summaries are adaptations for the new layout and should receive editorial review alongside the original source records before a final historical release. Pearl High’s legacy is represented at the current Pearl-Cohn campus, with a clear distinction from historic Pearl High at today’s MLK Magnet. The original archive event coordinates remain preserved in the research files. TSU and American Baptist College are sourced overview additions; the original five Education cards still preserve all 32 map-35 records.
