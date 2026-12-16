# Editing the story

For a plain-English walkthrough and AI prompts, start with [PROFESSOR_REVIEW_SHEET.md](PROFESSOR_REVIEW_SHEET.md). This field guide is the detailed reference for individual settings.

Open `src/content/site.json` in a text editor such as VS Code. JSON uses double quotes, commas between items, and no trailing comma after the final item. Run `npm run validate` after editing; errors name the field that needs attention.

## Project and page text

| Field | What it controls |
| --- | --- |
| `site.title` | Header brand, Stories title, and browser title |
| `site.tagline` | Short text under the brand |
| `site.introduction` | Introductory project description and page metadata |
| `site.homeTitle`, `site.homeDescription` | Large Home heading and opening paragraph |
| `site.organization`, `site.organizationUrl` | Organization credit on every page; use an empty URL to show text only |
| `site.resourcesUrl` | Educator resources link in the top navigation; use `""` to hide it |
| `site.aboutTitle`, `site.aboutParagraphs` | About heading and array of paragraphs |
| `site.accentColor`, `site.inkColor` | Six-digit hex colors, such as `#cfae70` and `#1c1c1c`; the page background stays white |

The starter uses SLaMLab/Vanderbilt as the organization credit. Change these fields if another organization owns the new story.

## Map and layout

| Field | Choices and behavior |
| --- | --- |
| `map.label` | Accessible name describing the map |
| `map.grouping` | `"proximity"` groups overlapping markers. `"by-group"` groups only stops sharing the same `overviewGroup` value. |
| `map.stopZoom` | Starting zoom for navigating to a stop; default 17. The section uses one scale, raised only as needed to separate its closest pair. |
| `map.maxZoom` | Largest supported zoom, up to 19 with the included tile source |
| `map.overviewMaxZoom` | Maximum closeness of View all/section stops; actual overview zoom adapts to screen size and geography |
| `layout.sidebar` | `"right"` or `"left"` on desktop; smaller screens use a stacked layout |
| `layout.autoAdvancePhotos` | `true` or `false`; reduced-motion preferences pause automatic slideshows |
| `layout.photoIntervalSeconds` | From 3 through 60 seconds |

For regional stories, use `"by-group"`. Add `"overviewGroup": "campus-a"` to nearby stops that should group together. Give another cluster a different name. Omit `overviewGroup` from destinations that should always have separate markers. This is not a label or section: it only controls clustering.

## Stops

Each object in `stops` describes one place. Copy `examples/blank-stop.json` to start another. There must be at least one stop.

| Field | What to enter |
| --- | --- |
| `id` | A stable, unique lowercase ID, such as `old-library`. Used by sections and shared URLs. |
| `title` | The story heading, such as “A place to organize” |
| `location` | The place name shown beside its number |
| `date` | Verified date/period, or a clear label such as “Modern context” |
| `coordinates` | `[latitude, longitude]`, for example `[36.1627, -86.7816]` |
| `text` | Short story paragraph; write plain text |
| `readerNote` | Important context or limitations in Sources & notes; `""` if unnecessary |
| `photos` | Array of photo objects; `[]` removes the carousel |
| `audio` | Array of audio objects; `[]` removes the audio section |
| `details` | Array of `{ "heading": "...", "text": "..." }` for longer background |
| `resources` | Array of `{ "title": "...", "url": "https://..." }` for citations or video links |

Reorder the stop objects to change the main story sequence. Numbers are assigned automatically from that order. Do not move a historical event to a current building without explaining the distinction.

## Add a photo carousel

Copy the image to `public/media/library-front.jpg`. In the relevant stop, add this object to `photos`:

```json
{
  "id": "library-front",
  "src": "media/library-front.jpg",
  "alt": "Describe the relevant visible details for someone who cannot see the photograph.",
  "caption": "Identify the place and when this photograph was taken.",
  "kind": "Modern view",
  "author": "Photographer or collection credit",
  "license": "Enter the actual reuse terms",
  "licenseUrl": "",
  "sourceUrl": "",
  "changes": "No crop or other changes."
}
```

Replace the example credit and terms with accurate information. Use complete web addresses when linking a source or license. Empty source/license URLs show plain credit text. More than one photo enables arrows and the slideshow control. Reorder the photo objects to change slide order. Use a different photo ID for each image within a stop.

JPG, PNG, WebP, and SVG files can be referenced. Local paths start with `media/`; do not use Windows paths or `public/media/` in JSON. Complete `https://` image addresses also work if their host allows them. Local copies are more portable. Large photos should be resized/compressed before being added.

## Add audio

Copy a recording to `public/media/library-memory.mp3`, then add an object to the stop’s `audio` array:

```json
{
  "id": "library-memory",
  "title": "Remembering the library",
  "src": "media/library-memory.mp3",
  "credit": "Speaker, interviewer, project, and recording date as appropriate",
  "sourceUrl": ""
}
```

Multiple recordings get separate players. Audio never starts automatically, and starting one player pauses another. MP3 is a practical choice across browsers. Replace the demo tone before publishing. A transcript can go in `details` or be linked in `resources`.

For video, add a complete video URL as a resource link. No specific Vimeo account or domain permissions are included in this starter.

## Optional sections

Keep `sections: []` if readers should follow one story. The top-left section selector and Stories disclosure stay hidden. The bottom-left stop menu remains available.

To add filtered sequences, use:

```json
[
  {
    "id": "community",
    "title": "Community",
    "description": "Gathering places and shared memories.",
    "stopIds": ["sample-one", "sample-three"]
  }
]
```

The stop IDs must exist in `stops`. A place can appear in several sections. Each section follows the order of its own `stopIds` array. The global place numbers stay the same. Do not use `all` as a section ID; it is reserved for the complete story.

## Review before sharing

Run `npm run build`, then `npm run preview`. Check the Home introduction, every stop, section filters, photo arrows, audio, source links, First/Previous/Next, and View all stops. Try a smaller browser window. Confirm all demonstration wording and media have been replaced where appropriate.

The template checks field structure and local file existence. It does not verify historical accuracy, media rights, or whether a remote link still works. Credits and resource links open in new tabs so readers keep their place.
