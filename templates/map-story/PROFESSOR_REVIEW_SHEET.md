# Professor's guide: editing and reviewing a map story

You do not need to understand React to edit the story. The map and page design are already built. Most changes happen in one text file: **`src/content/site.json`**. This guide explains how to read it, make small changes, and ask AI to help with larger ones.

The template uses files rather than a visual editor. There is no admin login or online Save button. Saving a file on your computer changes your local copy; it does not change the public website until those files are published through GitHub.

## 1. Start with your own project folder

Ask the project team to give you a prepared copy of the starter, preferably in a repository owned by you or the lab. Keep the Nashville site and each new story in separate folders/repositories.

To get a repository onto your own laptop, install GitHub Desktop, sign in with your own account, and choose **File → Clone repository → URL**. Paste your project's repository URL and choose a local folder. Accept the team's invitation first if it is private. Open the cloned folder in VS Code. These instructions work on Windows and macOS and do not require any developer's personal folder paths.

If you cloned the full Nashville repository rather than a prepared starter, start with `templates/README.md` to create your new project. The editing instructions here refer to files relative to the **new starter project's root**, not the Nashville project's `src` folder.

**You do not run `create-site.mjs` every time you edit.** That command only makes a new project once. If the folder has already been prepared, start there.

Open that folder in VS Code. The correct folder contains `package.json`, `src`, `public`, and `README.md` directly inside it. In VS Code, choose **Terminal → New Terminal**. Commands below run in that terminal, not in the JSON file.

Install Node.js 22.12 or later if it is not already installed. On first setup, run:

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal. Keep the terminal running while editing. Save a change in VS Code and the preview normally updates automatically. To finish, press **Ctrl+C** in the terminal. Next time, open the same folder and run only `npm run dev`. Run `npm ci` again if the project's dependency files change.

The site still publishes as static files on GitHub Pages. This local preview does not require purchasing hosting or running a permanent public server.

## 2. Know where to look

| What you want to do | Where to look |
| --- | --- |
| Change the title, Home/About text, colors, or stops | `src/content/site.json` |
| Add actual image or audio files | `public/media/` |
| See every supported field and media example | `FIELD_GUIDE.md` |
| Copy a complete stop structure | `examples/blank-stop.json` |
| See sections and widely separated destinations | `examples/regional-site.json` |
| Set up publication on GitHub Pages | `README.md` |
| Change the layout or add a new page/navigation item | Ask a developer or AI to edit the application code; see prompts below |

You normally do not need to edit `MapView.tsx`, `main.tsx`, `style.css`, `.github`, or `package-lock.json` for content changes. The regional example is a replacement set of content: copying it over your working file replaces your current story, so try it in a separate project or make a backup first.

## 3. Read JSON as a labeled worksheet

JSON stores information as a **label followed by its value**. For example:

```json
"title": "A place to organize"
```

`title` is the label the website recognizes. `A place to organize` is the text readers see. Change the text on the right; keep the label on the left.

| Symbol or value | Plain-English meaning |
| --- | --- |
| `{ ... }` | One record containing labeled fields, such as one stop |
| `[ ... ]` | A list, such as several stops or photographs |
| `"..."` | Text; keep the straight double quotation marks |
| `true` / `false` | An on/off setting; these do not use quotation marks |
| `[]` | An empty list; useful when a stop has no photos or audio |
| `""` | Empty text; use only for fields that allow it |

Use commas **between** fields or list entries, but not after the last one. Keep the opening and closing brackets paired. Do not paste comments, Word formatting, or Markdown code fences into the JSON file. For quotation marks inside text, use `\"`, as in `"text": "She called it \"home.\""`. Use `\n` for a line break inside a text value. Ordinary apostrophes are fine.

The file has five main areas:

1. **`site`** — project name, page text, organization credit, and colors.
2. **`map`** — map settings; the defaults are a good starting point.
3. **`layout`** — left/right reading panel and slideshow settings.
4. **`sections`** — optional sub-stories that filter the places.
5. **`stops`** — the main list of places, their text, media, and sources.

Try a small edit first: change `site.homeTitle`, save, and check the Home page. If it works, move on to the first stop.

## 4. Prepare the information for each place

You can fill this worksheet before editing or send it to AI with your project files:

| Item | Your information |
| --- | --- |
| Place name (`location`) | |
| Story heading (`title`) | |
| Unique short identifier (`id`), such as `old-library` | |
| Date or historical period (`date`) | |
| Latitude, then longitude (`coordinates`) | |
| Short main account (`text`) | |
| Longer background (`details`) | |
| Context or uncertainty readers should know (`readerNote`) | |
| Photos: filename, alt text, caption, photographer, source, reuse terms | |
| Audio: filename, title, speaker/project credit, source, transcript | |
| Citations or further reading (`resources`) | |
| Sub-story membership, if applicable | |

Do not guess missing dates, historical locations, credits, or permissions. A current institution may occupy a different site from its historic predecessor. Record what is known and flag what still needs review.

## 5. Make common changes

**Change a stop's text:** find its `id` or `location` with Ctrl+F (Command+F on Mac). Edit `title`, `date`, or `text` within that stop. `location` is the place label; `title` is the narrative heading.

**Add a stop:** copy the entire object from `examples/blank-stop.json` into the `stops` list. Put a comma between adjacent stop objects. Give the new stop a unique lowercase ID with hyphens, replace its sample coordinates and wording, and check the preview. AI can help insert the object safely.

**Reorder stops:** move whole stop objects within `stops`. Their displayed numbers are assigned automatically from this order; there is no number field to maintain. Keep IDs stable so links and sections continue to work.

**Remove a stop:** remove its whole object and remove its ID from every section's `stopIds` list. A section cannot be empty; remove that section too if it no longer contains any stops. Keep at least one stop in the project.

**Move a pin:** edit its `[latitude, longitude]`. Nashville values are roughly `[36, -86]`; the negative longitude matters. This is a format example, not a location to use for every place. Confirm the actual historic location before publishing. Zooming the preview does not change the saved coordinates.

**Add photos:** copy the files into `public/media/`. In the stop's `photos` list, reference each as `"src": "media/your-photo.jpg"`—not a Windows path and not `public/media/your-photo.jpg`. Copy the full photo object example from `FIELD_GUIDE.md` and fill in its captions, alt text, credit, and reuse terms. Two or more photographs enable carousel arrows. Their list order is their slide order. Use `"photos": []` when none are available.

**Add audio:** copy a recording into `public/media/`, then use the audio object example in `FIELD_GUIDE.md` inside that stop's `audio` list. MP3 is a practical choice. Add a transcript in `details` or link to it in `resources`. Use `"audio": []` for a stop without recordings. Copying a file into the media folder alone does not attach it to a stop.

**Add a sub-story:** add an object in `sections` with an ID, title, description, and `stopIds` list. Those IDs must match existing stops exactly. A stop can belong to more than one section. The order of `stopIds` controls that section's sequence; the visible numbers still come from the main stop list. Keep `"sections": []` to hide the section selector entirely. A sub-story filters this site's map; a separate template project creates another website.

**Adjust the layout:** `layout.sidebar` accepts `"left"` or `"right"`; `layout.autoAdvancePhotos` accepts `true` or `false`. For spread-out locations, read the regional grouping explanation in `FIELD_GUIDE.md` before changing map settings.

Keep the sample illustrations and demonstration tone only while testing. Replace them, their captions, and their credits before presenting a completed historical story.

## 6. Link future projects: “Our other stories”

When new stories have public URLs, the Nashville site can link to them from an **Our other stories** navigation item near About, or from a short section on its About page. For several projects, an About-page list or a collection page is easier to browse than adding every project to the header.

**There is no existing `showOtherStories` setting in this version.** `sections` does not create links to separate sites. Adding this navigation or About-page list is a small application-code change, which a developer or AI can make using the prompt below. No new hosting service is needed just to add links.

Give the developer the project titles, full public URLs, short descriptions, and preferred placement. Ask them to keep the feature hidden until real links are available and make external links open in a new tab. Apply this change in the **Nashville repository** to link outward from Nashville; apply it to a new template project only if that new site should also have a collection link. Editing a template does not update Nashville automatically.

## 7. Ask AI for specific, reviewable changes

Open the correct project folder in your coding assistant. If using a chat without file access, attach `src/content/site.json` and the relevant guide, and provide the media filenames. AI cannot inspect files it has not been given. Supply original source material when asking for historical wording.

Use this instruction at the start:

> Work in this project only. Read PROFESSOR_REVIEW_SHEET.md, FIELD_GUIDE.md, and src/content/site.json first. Preserve the existing map behavior and design. Use only the historical facts and media credits I supply; identify missing information instead of inventing it. Make the requested edits, run the relevant validation, and summarize the files changed and anything I still need to review. Do not commit, push, or publish unless I explicitly ask.

Then choose a task:

**Change text**

> In the stop with ID [existing ID], replace the title with [title], the date with [period], and the main text with [approved text]. Leave the other stops unchanged.

**Add a place and its media**

> Add a stop after [existing ID] using this completed worksheet: [paste information]. The files [list filenames] are in public/media. Attach them to this stop with the captions, alt text, credits, and sources supplied below. Add the stop to section [section ID], if applicable. Check that every referenced file exists and the content validates.

**Create a sub-story**

> Create a section titled [title], ID [short-id], description [description], using existing stop IDs [ordered list]. Preserve the main stop order and numbering. Do not duplicate the stop records.

**Add “Our other stories” to Nashville**

> Work in the Nashville site repository. Add an “Our other stories” section to About, with a top navigation link immediately before About that opens that section. Use these published project titles, URLs, and descriptions: [list]. Keep the link list in a clearly named editable configuration file, hide the navigation item when the list is empty, and document how to add or remove projects. Open external story links in new tabs. Keep the existing navigation responsive and preserve all map behavior. Do not publish or invent URLs.

**Fix an error**

> After editing [file], npm run validate reports: [paste the complete error]. My intended change was [explain]. Fix the smallest necessary part, preserve my approved text and media credits, and validate again. Explain what was wrong in plain English.

If AI proposes changes, review its summary and preview the affected pages. Validation can catch malformed fields and missing local files; it cannot confirm historical accuracy, whether a photograph depicts the correct period, or permission to publish media.

## 8. Review, save, and publish

Save your edits in VS Code, then run:

```sh
npm run validate
npm run build
npm run preview
```

`validate` checks the content and local media references. `build` repeats those checks and prepares the website. `preview` shows that built version locally; it does **not** publish. Stop a running terminal command with Ctrl+C before typing another command there, or use a second terminal. After further edits, build again before reviewing the production preview.

- [ ] Home and About describe the correct project and organization.
- [ ] Every pin is placed correctly and labels are readable.
- [ ] Each stop has the intended text, date, media, and sources.
- [ ] Photos rotate without moving the narrative; audio plays and has the right credit.
- [ ] Sections contain the right places in the right sequence.
- [ ] Previous, Next, First stop, and View all/section stops work.
- [ ] The site works in both a wide and a narrow browser window.
- [ ] Sample content has been replaced and unresolved historical details are identified.
- [ ] New external project links open the correct public sites in new tabs.

To update the public site, commit/upload the changed source files and media to **that site's repository** and push to its publishing branch. Include the content file and any new media; exclude `node_modules` and `dist`. Follow README.md for first-time GitHub Pages setup. Wait for the Actions deployment to finish successfully, then check the public URL. A local save, export, or successful local build alone does not update GitHub Pages.

Keep a backup or use Git history before large edits. If something breaks, keep the full terminal error for troubleshooting. Avoid deleting fields or changing dependencies at random; start with the field named by the error.
