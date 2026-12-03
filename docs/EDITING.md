# Editing the story collection

Run `npm ci` once, then `npm run dev`. Open the printed local URL. Save changes to preview them. Before publishing, run `npm run build` and check `npm run preview`.

## Places and photographs

Edit `src/stories.ts`. Each entry is a place with its own stable `id`, heading, display date, latitude/longitude, summary, reader note, photographs, expanded details, and resource links. The array order sets its number. Do not change IDs casually: shared links use them.

The `coordinates` field uses `[latitude, longitude]`. Update that field to move a pin. The professor confirmed the former church address as 319 Eighth Avenue North, Cross Keys near the Hermitage Hotel on Sixth Avenue, and the jail behind the courthouse. Existing coordinates were retained; no exact new coordinates were invented.

Put photographs in `public/images/nashville/`. Enter `images/nashville/filename.jpg` as `src`; the app adds the deployment prefix. Keep the caption, alt text, image type, author, source, license, and license link accurate. A modern photo of a historic location should stay labeled as a modern view.

## Sub-stories

Edit `src/subStories.ts`. Each group has an `id`, visible `label`, and `stopIds` listing the places it includes. A place can appear in several groups. These groups filter map markers, the connecting line, the stop menu, and Previous/Next together. The `stopIds` order defines the sub-story sequence. Place numbers remain consistent with the overall chapter, while the counter shows position within the selected sub-story. Selection stays on the current place if it belongs to the new group, otherwise it moves to the first matching place. The URL stores both `stop` and `theme`; refresh and shared links preserve them. Invalid links fall back to a valid place. Returning to All places restores the full chapter. A one-place sub-story has no connecting line and both navigation buttons are disabled.

The current groups organize the seven existing places. They do not claim that all 88 legacy records have been merged. Before adding more civil rights records, compare them against existing places, retain genuinely different perspectives, and avoid duplicating the same photograph or account.

Jefferson Street Sound walks, venue playlists, and other music maps should remain separate chapters unless the project team explicitly chooses to combine them. A music-and-solidarity sub-story in Civil Rights currently points to the jail account about singing; it is not a replacement for the Jefferson Street music collection.

## Tiny History Desk

The page is `src/TinyHistoryDesk.tsx`; names, image paths, original page URLs, and Vimeo clip IDs are in `src/interviews.ts`. Portraits are in `public/images/tiny-history-desk/`. Each participant currently has two clips in the original order. The archive's `jesse-boyce` page actually contains Lorenzo Washington; that original URL is preserved as evidence, while the visible name follows its content.

Original Vimeo embeds currently report restrictions. A direct browser check of Levert Allison's first clip also returned an unavailable page. All 16 oEmbed responses reported `domain_status_code: 403`. Ask the video owner to check visibility and embedding permissions for `nikhuffmon.github.io` and supply valid public or unlisted share URLs (including any required privacy hash), or provide approved replacement files. Do not remove the access note until playback works while signed out on the public site. Never remove privacy controls to bypass the owner’s restrictions.

For a replacement Vimeo clip, update its numeric ID; if the URL requires a privacy hash, extend the data and player URL accordingly. For local files, add a browser video player with captions rather than entering a filename as a Vimeo ID.

## Project context and credits

The reconstruction note is in `src/About.tsx`, with a short link in each map card. It identifies these as recreated approximations from the NSF-funded Blues 2.0 project (2014–2020), using the professor's description. Tiny History Desk separately credits its Metro Arts grant. Do not invent an NSF award number or imply that the new website itself received a new grant.

For each research-owned photo or clip, ask the project owner to identify the asset, preferred credit, and whether public use on this website is approved. For participant materials, have the lab confirm whether the existing consent covers this public presentation or whether further permission is needed. For third-party media, keep its source and applicable reuse terms. Being available online does not itself tell us what permission the project has. This is a request for the lab's documentation, not an assumption about the scope of its IRB consent.

## Reader and map behavior

On desktop (1000px and wider), Expand reading panel switches to a fixed wider panel, larger photos, and larger story text. It does not drag. Smaller screens retain the full-width reading layout.

The map's minimum zoom adapts to its viewport using the current chapter's bounds and surrounding downtown context. At the minimum zoom it shows one grouped marker. Selecting the group zooms in; nearby markers group when their circles would overlap. View all stops returns to that overview; within a sub-story, View sub-story stops fits only the matching places. If the project later covers a much larger area, revisit the overview padding in `src/MapView.tsx`.

## Publishing

Local edits do not change the public website. Review changes, build, then commit and push when you decide to publish. GitHub Actions deploys pushes to master or main. No commit or push is part of routine editing.

Detailed professor requests and all 16 Vimeo references are in `docs/research/professor-data-requests.md`.

Filtering regression checks: run `node --test tests/substories.test.cjs` from the project root.
