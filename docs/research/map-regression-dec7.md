# Map verification — December 7, 2026

The dashed route now uses a viewport SVG that follows the rendered marker centers on each move/zoom event instead of a separate Leaflet renderer with its own zoom transform. This removes stale renderer-origin jumps during navigation and panel resizing. Segments stop at marker edges, including grouped marker centers; a single fully collapsed group has no segments.

Explore without an explicit stop opens at a wider chapter view (zoom 16, subject to the map minimum) with place 1 selected. Explicit stop links still focus their requested stop. View all stops retains the closer 1–5 plus 6/7 overview.

Browser checks included immediate Home → Explore → Next navigation, repeated 3↔4 navigation in normal/expanded reading layouts, and an actual 5→6 zoom starting with 6/7 grouped. In the final pass, 259 samples during the zoom and 600 during expanded-panel navigation had no missing route. Endpoint-to-marker-center distances stayed within the expected marker-edge range (about 24–26px); the center distance includes the intentional endpoint trim.

Vimeo: all 16 clip metadata checks allowed embedding for the GitHub domain. Levert Allison clip 1 was played on the public GitHub page; video currentTime advanced past five seconds, paused=false, readyState=4. This confirms actual playback for that clip, not a manual playback check of all 16.

TypeScript, five sub-story regression tests, and the production build passed. No commits or pushes were performed.
