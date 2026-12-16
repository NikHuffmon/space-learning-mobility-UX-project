# Story site templates

**For the professor:** start with [PROFESSOR_REVIEW_SHEET.md](PROFESSOR_REVIEW_SHEET.md) for plain-English editing instructions and AI prompts. The complete guide is also included inside each copied starter.

Start here when making a new map story. This folder is separate from the live Nashville website. It contains a working React/Vite/Leaflet starter, demonstration content, and guides for creating independent sites.

The map retains numbered stops, smooth camera movement, dashed story connections, photo carousels, audio players, sources, a compact stop menu, Previous/Next, First stop, and an overview that adapts to the available screen space.

## Choose a starting point

| Starting point | Use it for | What is different |
| --- | --- | --- |
| Walking story | A route or a small collection of nearby places | Three sample stops; no section selector |
| Regional story | Campuses, neighborhoods, or other places spread over a wider area | Five sample stops; two optional sections; nearby stops can share an overview group while distant places remain separate |

Both use the same starter application. There are no Nashville historical narratives, interview embeds, research archives, or third-party historical photos in these templates. Demonstration illustrations and a short tone are included so the media controls work immediately.

## Get the project onto your laptop

Install [GitHub Desktop](https://desktop.github.com/), [VS Code](https://code.visualstudio.com/), and [Node.js](https://nodejs.org/) 22.12 or later. These instructions work on Windows and macOS; no particular username or drive is required.

1. Sign in to GitHub Desktop with your own account. Accept the team's repository invitation if the source is private.
2. Choose **File → Clone repository → URL**. Paste the source repository URL supplied by the team or your lab's repository URL. Choose a local folder on your laptop and click **Clone**.
3. Open that cloned folder in VS Code using **File → Open Folder**.
4. In VS Code, choose **Terminal → New Terminal**. Type the commands below there.

There are two possible starting points:

- **Full Nashville project:** its root contains `templates/create-site.mjs`. Follow **Create a new site** below to make an independent story.
- **Already prepared starter:** its root contains `PROFESSOR_REVIEW_SHEET.md`, `src/content/site.json`, and `package.json`. Skip creation and follow that project's README. Run `npm ci` once, then `npm run dev` to preview it.

## Create a new site

From the root of your cloned full project, use one of these commands. `../my-new-story` means “create a folder named my-new-story alongside this project.” Choose another new folder name if desired; it must not already exist. Run only the example you want:

```sh
node templates/create-site.mjs "../my-new-story"
cd ../my-new-story
```

For the regional example:

```sh
node templates/create-site.mjs "../my-regional-story" --regional
cd ../my-regional-story
```

The command refuses to overwrite an existing folder. It copies the starter, including its GitHub Pages workflow, but does not create a repository, commit, or publish anything.

Then open that new folder and run:

```sh
npm ci
npm run dev
```

Use the local address printed by the command. Stop the preview with Ctrl+C (also Control+C on a Mac). For later sessions, open this new story folder and run `npm run dev`; do not run the creation command again.

You can also copy the entire `map-story` folder manually. Copy its contents into the root of a new project, including `.github` and `.gitignore`. Do not copy the original project's `node_modules`, `dist`, or `filesFromProfessor` folders.

## What to edit

- `src/content/site.json`: project title, organization, colors, page text, layout, places, sections, photos, audio, and citations.
- `public/media/`: the actual image and audio files.
- `FIELD_GUIDE.md`: explains every editable field and includes examples.
- `examples/`: working regional content and a blank stop object to copy.

Each generated site has its own content file and media folder. Changes made there affect that site only. The starter is not a browser-based admin system: content is edited in a text editor, checked locally, and published through GitHub.

Before publishing, run `npm run build`. It checks the content and media, checks TypeScript, and creates the publishable `dist` folder. The starter's README explains GitHub Pages setup.

The public map background uses OpenStreetMap tiles and requires an internet connection. No API key or custom backend is included. External audio/video services retain their own availability and access settings.
