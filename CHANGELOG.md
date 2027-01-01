## [2.7.82] - 2027-01-01

### Added

- **PR #200**: Add optional `info` prop with a keyboard-accessible info tooltip to `CheckboxField`, `SelectField`, and `SliderField` — Tab-focusable trigger (`tabIndex={0}`, `role="button"`, `aria-label`, focus-visible ring) that reveals on focus, matching `InputField`/`TextAreaField`. Fully backward-compatible.

## [2.7.81] - 2027-01-01

### Fixed

- **PR #199**: Stabilize ResizeObserver in useWheelDrawing across spin frames to prevent canvas reset on every animation frame.
- **PR #198**: Fix malformed JSX tag in releaseNotesData.tsx breaking TypeScript compilation.

## [2.7.80] - 2026-12-29

### Changed

- **PR #197**: Improve a11y of the audio upload dropzone in LyricsSynchronizer — keyboard (Enter/Space) activation, `role="button"`, `tabIndex`, and `aria-label` for screen-reader access.

### Fixed

- **PR #196**: Wrap raw lyrics in a delimited data block in Gemini analysis prompts to mitigate prompt injection from user-supplied lyrics.

## [2.7.79] - 2026-12-21

### Added

- **PR #195**: Add `Dockerfile` and `.dockerignore` for self-hosted static deployment of the SPA via nginx, with docs in `README.md`.

### Fixed

- **PR #194**: Fix duplicate JSX attributes (`role`, `tabIndex`, `aria-label`) on modal dialogs and close buttons introduced in the accessibility pass, restoring TypeScript compilation; improve keyboard/screen-reader access on `LyricHistoryModal`, `SongLifecycleChartModal`, and `SunoMusicPlayerTool` lyrics modal.

## [2.7.78] - 2026-12-15

### Fixed

- **PR #193**: Add `aria-labelledby` to the ImageUpload crop modal and an `id` to its heading so the dialog has an accessible name for screen readers.

## [2.7.77] - 2026-12-11

### Fixed

- **PR #192**: Sanitize `Link` URLs in the Song Deck Picker custom-format parser via the shared `sanitizeUrlForHref` helper, ensuring only safe `http`/`https` links are rendered as anchors.

## [2.7.76] - 2026-12-09

### Changed

- **PR #191**: Optimize unlogged deck filtering in Song Deck Picker from O(N*M) per recompute to O(N) by precomputing Set lookups for logged cards and grouped songs.

### Fixed

- **PR #190**: Add `aria-label` attributes to icon-only Lyrics, Metadata, and Share controls in the Suno Music Player for screen-reader accessibility.

## [2.7.75] - 2026-12-04

### Added

- **PR #187**: Add keyboard accessibility (role, tabIndex, Enter/Space activation, focus-visible rings, aria-labels) to clickable div elements across ChordProgression, CreativeConceptBlender, RandomMusicStyleGenerator, and SparkTune tools.

### Changed

- **PR #189**: Replace biased `sort(Math.random())` shuffle with Fisher-Yates (`shuffleArray`) in `getRandomElements` for unbiased random music-style selection.
- **PR #186**: Precompute song creation timestamps once per recompute in `DetailedSongPerformanceTable` instead of allocating fresh `Date` objects for every per-day metric; sort by precomputed `_createdAtMs`.
- **PR #185**: Reuse `Uint8Array` buffers and pre-compute gradient stops in `AudioVisualizer` to eliminate per-frame allocation and `createLinearGradient` calls at 60fps.

### Fixed

- **PR #188**: Fix analytics map choropleth for `react-simple-maps` v5 — track hovered geography via state and apply hover fill/stroke/cursor directly instead of tooltip-only styling.

## [2.7.74] - 2026-11-26

### Changed

- **PR #184**: Optimize cache sorting in `cacheUtils.ts` — read and parse each localStorage entry once upfront instead of O(n log n) re-reads per comparison, significantly reducing overhead for large caches.

## [2.7.73] - 2026-11-25

### Fixed

- **PR #183**: Use `safeRemoveItem` instead of raw `localStorage.removeItem` in `cacheUtils.ts` to avoid throwing in privacy/quota mode.

## [2.7.72] - 2026-11-24

### Fixed

- **PR #182**: Fix Riffusion/Flow Music playback: Howler hardcoded `format: ['mp3']` but those clips are GCS `.m4a`/`.wav` files, so direct-stream playback silently failed. Derive format from URL extension.

### Changed

- **PR #181**: Convert `commonGenres` arrays to `Set` for O(1) membership testing in hot paths (`usePlaylistAnalysis.ts` filter loops, `useSunoUserStatsData.ts` tag-split loops).

## [2.7.71] - 2026-11-23

### Changed

- **PR #180**: Add dialog semantics, aria-labels, and aria-hidden to Suno player modals and deck card images for improved accessibility.

## [2.7.70] - 2026-11-22

### Security

- **PR #179**: 🛡️ Sentinel: enforce request body size limit on the actual streamed body, not only the (client-controlled, optional) `Content-Length` header, so chunked or misreported large payloads cannot bypass it.

## [2.7.69] - 2026-11-20

### Security

- **PR #173**: 🛡️ Sentinel: add `X-Content-Type-Options: nosniff` to Suno proxy cache/origin responses.
- **PR #174**: 🛡️ Sentinel: add `Vary: Origin` header to worker CORS responses to prevent cache poisoning across origins.

## [2.7.68] - 2026-11-19

### Security

- **PR #172**: 🛡️ Sentinel: enforce http/https protocol validation on the `/proxy/*` target URL to block non-safe schemes (file://, javascript:, etc.).

## [2.7.67] - 2026-11-18

### Security

- **PR #171**: 🛡️ Sentinel: fail closed on missing or weak `TELEMETRY_SALT` in telemetry worker (no hardcoded fallback).
- **PR #170**: 🛡️ Sentinel: prevent reflected content-type XSS in `/proxy/*` route (force `text/plain` + `nosniff`).

## [2.7.66] - 2026-11-16

### Changed

- **PR #168**: ⚡ Bolt: hoist syllable-counter constants out of the hot per-word path (adds `src/utils/lyricUtils.test.ts`).
- **PR #167**: 🔨 Forge: pre-compute version sort keys in ReleaseNotesPage.
- **PR #166**: 🎨 Palette: add dialog semantics and Escape handling to selection/history modals.
- **PR #165**: 🎨 Palette: make queue song items keyboard-accessible.

## [2.7.65] - 2026-11-14

### Changed

- **PR #162**: 🛡️ Sentinel: Fix compliance CSV export using incorrect rating level and brittle any-cast types
- **PR #163**: 🔧 Bolt: Auto-fix: music-ai-multi-tool-hub eviction sort
- **PR #164**: 🎨 Palette: Make CheckboxField keyboard accessible

## [2.7.64] - 2026-11-11

### Changed

- **PR #160**: 🎨 Palette: Make ToggleSwitch controls keyboard operable (role="switch", keyboard handlers, focus styles, accessible labeling).
- **PR #159**: 🎨 Palette: Make song table column sorting keyboard accessible (sortable headers rendered as focusable buttons).

## [2.7.63] - 2026-11-10

### Changed

- **Build/runtime pinning:** added `.node-version`/`.nvmrc` (Node 20.19.0), declared Node engines, and switched Tailwind build to the local `tailwindcss` binary (PR #157).
- **Dependencies:** upgraded `react-simple-maps` to v5 and refreshed the lockfile (PR #157).

### Security

- **Suno player cache:** validate deserialized localStorage song cache before use and discard malformed entries to prevent corrupted/injected cache data from being consumed (PR #157).

## [2.7.62] - 2026-11-09

### Changed

- **PR #156**: ⚡ Bolt: Optimize tags parsing to use single-pass reduce
- **PR #155**: 🛡️ Sentinel: upgrade react-simple-maps to resolve d3-color ReDoS
- **PR #154**: 🎨 Palette: [UX improvement]
- **PR #153**: 🛡️ Sentinel: bump dependencies to resolve npm audit vulnerabilities
- **PR #152**: 🎨 Palette: [UX improvement] Add missing aria-labels to interactive elements


### Changed

- **PR #151**: Remove @google/genai dependency from gemini-worker index.js and update package-lock.json

## [2.7.60] - 2026-11-05

### Changed

- **PR #150**: Fix XSS bypass in URL sanitization
- **PR #149**: Optimize queue ordering array allocations

## [2.7.59] - 2026-11-05

### Fixed

- **PR #147**: Fix inconsistent localStorage access in SongStructureBuilderTool — use safeGetItem/safeSetItem consistently for SSR-safe storage access
- **PR #148**: Guard JSON.parse on drag-and-drop payload in SongStructureBuilderTool to prevent crash on malformed data; remove unused dependency

## [2.7.58] - 2026-11-04
### Changed
- **PR #146**: Make Gemini worker URL configurable in aiAnalysisService and StatsPage


## [2.7.57] - 2026-11-04
### Added
### Changed
### Fixed
### Security
## [2.7.56] - 2026-11-04

### Added

### Changed

### Fixed

### Security

- **PR #145**: Make telemetry worker URL configurable via `VITE_GEMINI_WORKER_URL` env var
- **PR #144**: ⚡ Bolt: Refactor Array.prototype.reduce to standard for loop for chart optimisations
- **PR #143**: Add 30s timeout to audio fetch in BPM Tapper to prevent indefinite hangs
- **PR #142**: Improve SparkTune collapsible section accessibility

- **PR #141**: 🛡️ Sentinel: make Gemini worker URL configurable via `VITE_GEMINI_WORKER_URL` env var with fallback, removing hardcoded proxy endpoint from client bundle

## [2.7.54] - 2026-11-01

### Added

### Changed

### Fixed

- **PR #139 / #140**: 🛡️ Sentinel: close protocol obfuscation bypass in `sanitizeUrlForHref` — return the cleaned URL instead of the original un-sanitized input

### Security

## [2.7.53] - 2026-10-29


### Added

### Changed

- **PR #138**: 🎨 Palette: [UX improvement] Add accessible form associations to dropdowns in spinner setup

### Fixed

### Security

## [2.7.52] - 2026-10-24

### Added

### Changed

- **PR #137**: 🛡️ Sentinel: [security improvement] Add sandbox attribute to third-party iframes

### Fixed

### Security

## [2.7.51] - 2026-10-24

### Added

### Changed

### Fixed

### Security
## [2.7.50] - 2026-10-24 - 2026-10-23

### Changed

- **PR #134**: Optimized `calculateStandardDeviation` in `src/utils/mathUtils.ts` with standard for loops, consolidating reduce passes and improving accuracy by avoiding catastrophic cancellation.
- **PR #133**: Added tooltip explanations for disabled action buttons in `SunoMusicPlayerTool` and `SunoUserStatsTool` to improve accessibility and UX.

## [2.7.50] - 2026-10-24 - 2026-10-22

### Fixed

- **PR #132**: Made the delete button in `CreativeConceptBlender`'s custom-items modal visible on keyboard focus by adding `focus-visible:opacity-100`, so keyboard users can see and interact with it without needing a mouse hover.

## [2.7.50] - 2026-10-24 - 2026-10-20

### Security

- **PR #131**: Added `referrerPolicy="no-referrer"` to all external image elements across 20 components (image uploads, Suno player info boxes, user stats charts, Deck picker, audio tools, and compliance tools) to prevent referrer leakage when loading external images.

## [2.7.50] - 2026-10-24 - 2026-10-20

### Changed

- **PR #130**: Consolidated `.filter(Boolean).map()` into a single-pass `.reduce()` in `CreativeConceptBlender`'s `formatConceptForClipboard`, avoiding the intermediate array allocation when building the concept parts list.

## [2.7.50] - 2026-10-24 - 2026-10-16

### Changed

- **PR #129**: Build the parallel Chart.js `labels` / `data` arrays in a single pass with pre-allocated arrays instead of one `.map()` traversal per array, in `StatsPage` and the `PlaylistCreationDateChart`, `SongTrendChart`, `TopCommentedSongsChart`, and `TopEngagingSongsChart` components. `SongTrendChart` also folds its `suggestedMax` max-scan into that same pass, replacing three `useMemo` hooks with one.
- Restored explicit `string[]` / `number[]` annotations on the pre-allocated arrays, so the extracted values stay type-checked instead of degrading to `any[]`.

### Added

- Regression test (`src/components/sunoUserStats/charts/__tests__/chartArrayExtraction.test.tsx`) asserting the loop-based extraction produces exactly the same `labels` and `data` as the previous `.map()` implementation, including sort/filter ordering, `suggestedMax`, the `|| 0` count fallbacks, and the empty-input path. Verified load-bearing: it fails on an off-by-one loop, a swapped label/value assignment, and an incorrect `suggestedMax` scan.

## [2.7.50] - 2026-10-24 - 2026-10-15

### Fixed

- **Analytics tool crash**: `StatsPage` violated the Rules of Hooks by placing its `useMemo` calls after the `loading` / `error` / `!stats` early returns. The hook count changed between the loading render and the data render, so React threw error #310 ("Rendered more hooks than during the previous render") and the whole Analytics tool failed to load. All hooks now run before any early return, with null-safe inputs.
- Added a regression test (`src/pages/__tests__/StatsPage.test.tsx`) covering the loading-to-success and loading-to-error transitions so the hook-ordering regression cannot silently return.

## [2.7.50] - 2026-10-24 - 2026-10-15

### Changed

- **PR #128**: Pre-allocate chart color arrays in charts for better performance

## [2.7.50] - 2026-10-24 - 2026-10-15

### Changed

- **PR #127**: Add aria-labels to hidden file inputs for better accessibility across `BPMTapperTool`, `LyricsSynchronizerTool`, `RandomMusicStyleGenerator`, `SunoMusicPlayerTool`, `SunoSongComplianceTool`, and `SunoUserStatsTool`

## [2.7.50] - 2026-10-24 - 2026-10-13

### Changed

- **PR #125**: Add explanatory tooltips to disabled buttons across `LyricsSynchronizerTool`, `SongStructureBuilderTool`, `SunoCommunitySpinnerTool`, `SunoMusicPlayerTool`, and `SunoSongComplianceTool`, so the reason a control is unavailable is surfaced instead of leaving a silently inert button.

## [2.7.50] - 2026-10-24 - 2026-10-13

### Changed

- **PR #124**: Add focus states to collapsible sections in Palette
- **PR #123**: Optimize chart parallel array generation in Bolt

## [2.7.50] - 2026-10-24 - 2026-10-09

### Changed

- **PR #122**: Add aria-labels to hidden file inputs for better accessibility
- **PR #121**: Replace multiple .map calls with single-pass loops in charts for performance

## [2.7.50] - 2026-10-24 - 2026-10-06

### Security
- **Add referrerPolicy to external images (Sentinel, PR #120)**: Added `referrerPolicy="no-referrer"` to Buy Me A Coffee images in `Sidebar.tsx` and `AboutPage.tsx` to prevent referrer leakage to external CDN domains.

## [2.7.50] - 2026-10-24 - 2026-10-06

### Accessibility
- **Make hover-only UI controls keyboard accessible (Palette, PR #119)**: Added `focus-within:opacity-100` to hover-only control containers in `CreativeConceptBlender`, `LyricProcessorTool`, `LyricsSynchronizerTool`, and `SunoMusicPlayerTool` so keyboard users can reach inline action buttons without mouse hover.

## [2.7.50] - 2026-10-24 - 2026-10-06



### Changed

- **Performance: Replace chained filter+map with single-pass reduce (Bolt, PR #118)**: Consolidated `.filter(Boolean).map(...)` into `.reduce(...)` in `useRandomMusicStyle.ts` across three call sites (style summary, pipe-delimited tags, and copyable tags with bracket removal), eliminating intermediate array allocations.


## [2.7.50] - 2026-10-24 - 2026-10-05

### Changed
- **Improve BPMTapperTool performance (Bolt, PR #116)**: Consolidated the `map` + `reduce` into a single `for` loop to avoid O(N) array allocation when computing standard deviation of tap intervals.

### Security
- **Add Content Security Policy header (Sentinel, PR #115)**: Added a `Content-Security-Policy` header to `public/_headers` to mitigate XSS and data injection attacks.

## [2.7.50] - 2026-10-24 - 2026-10-04

### Changed
- **Focus states on modal close buttons (Palette, PR #114)**: The close buttons in `KeyboardShortcutsModal` and `SongLifecycleChartModal` now carry `outline-none focus-visible:ring-2 focus-visible:ring-emerald-500`, making dismiss controls reachable and clearly highlighted for keyboard users.

## [2.7.50] - 2026-10-24 - 2026-10-04

### Security
- **Fixed XSS bypass in URL sanitization (Sentinel, PR #112)**: The `sanitizeUrlForHref` utility now strips control characters and whitespace before parsing URLs to prevent protocol obfuscation attacks that could bypass the safe-protocol filter.

### Changed
- **Optimized rank computation in song deck picker (Bolt, PR #111)**: The `useSongDeckPickerLogic` hook now derives the maximum rank of unrevealed cards in a single pass instead of filtering + mapping + spreading, preventing call stack overflow on decks with many cards.
- **Eliminated Math.max spread calls in chart scaling (Bolt, PR #113)**: Replaced 18 `Math.max(...spread)` calls with `.reduce()` in Suno User Stats charts (`CommentCountDistributionChart`, `DailySongCreationChart`, `GenreUsageChart`, `GenreVotesChart`, `PlayCountDistributionChart`, `PlaylistCreationDateChart`, `SongTrendChart`, `SongsByDayOfWeekChart`, `SongsByHourOfDayChart`, `TagUsageChart`, `TagVotesChart`, `TopCommentedSongsChart`, `TopEngagingSongsChart`, `TopSongsByCommentRateChart`, `TopSongsChart`, `UpvoteCountDistributionChart`). This eliminates `RangeError: Maximum call stack size exceeded` crashes on large datasets and improves performance.

## [2.7.50] - 2026-10-24 - 2026-10-02

### Changed
- **Accessibility tooltips on disabled controls (Palette, PR #110)**: The `ChordProgressionTool` now displays context-aware `title` tooltips on disabled select menus and buttons to explain why controls are unavailable (e.g., "Cannot change root note while recording"). The `Select` component now accepts a `title` prop for consistent tooltip delivery.
- **Keyboard-accessible wheel spinner (Palette, PR #110)**: The `SunoCommunitySpinnerTool` wheel canvas is now keyboard-focusable (`tabIndex={0}`), announces its purpose via `aria-label`, and triggers the spin action on `Enter` or `Space` key press. The focus ring appears via `focus-visible:ring-2 focus-visible:ring-emerald-500`.

## [2.7.50] - 2026-10-24 - 2026-10-02

### Changed
- **Single-pass min/max computation in Suno User Stats trend charts (Bolt, PR #109)**: `UpvotesTrendChart`, `CommentsTrendChart`, `PlaysTrendChart`, and `FollowersTrendChart` now build their `values`/`labels` arrays and derive `minVal`/`maxVal` in one `for` loop instead of four separate traversals. This removes two redundant O(N) passes and intermediate allocations, and eliminates the `RangeError: Maximum call stack size exceeded` crash that the `Math.min(...values)` / `Math.max(...values)` spread calls could trigger on very large historical datasets.

## [2.7.50] - 2026-10-24 - 2026-10-01

### Security
- **Prevented error message leakage in the Cloudflare Worker (Sentinel, PRs #97, #98, #100, #103, #105)**: The proxy endpoints no longer return raw `err.message` values in 500/502 responses. The Suno proxy, generic CORS proxy, and Gemini handler now log the original error via `console.error` for debugging and respond with generic messages such as `An internal error occurred`, closing a defense-in-depth gap that could expose internal paths, dependencies, and upstream configuration.

### Changed
- **Keyboard-accessible tooltips (Palette, PRs #96, #99)**: `InfoIcon` tooltips in the Lyric Processor, Song Compliance, TextArea, and Suno User Stats tools are now reachable by keyboard — triggers receive `tabIndex={0}`, `role="button"`, an `aria-label`, and a `focus-visible` ring, and the tooltip reveals on `group-focus` / `group-focus-within`.
- **Hover-only controls visible on keyboard focus (Palette, PR #96)**: The lyric reorder/insert controls in the Song Structure Builder and the queue remove button in the Music Player now pair `group-hover:opacity-100` with `focus-within:opacity-100` / `focus:opacity-100`, so they no longer disappear for keyboard users.
- **Single-pass chart scale computation (Bolt, PRs #101, #102, #106)**: `PlaysCommentsScatterPlot` and `PlaysUpvotesScatterPlot` now derive `maxPlays` inside the same `useMemo` pass that maps the dataset, removing an intermediate array allocation and avoiding `Maximum call stack size exceeded` crashes on large result sets. `StatsPage` computes `maxVisitors` with `reduce` for the same reason.
- **Consolidated redundant reduce loops (Bolt, PR #104)**: Playlist analysis, 30-day stats aggregation, and `fetchSunoPlaylistById` now accumulate plays, upvotes, and comments in a single O(N) loop instead of three separate passes.

### Fixed
- **Local agent notes excluded from the repository**: Merged branches reintroduced `.jules/` and `.Jules/` documentation files that had previously been removed as accidental. They are now git-ignored so they stay local.

## [2.7.50] - 2026-10-24 - 2026-09-25

### Security
- **Hardened proxy secret comparison**: Updated the Worker's `timingSafeEqual` implementation to compare across the maximum input length without an early length-mismatch return, while enforcing a 512-character limit to reduce timing leaks and prevent excessive comparison work.

### Changed
- **Stats page interaction performance**: Memoized country mapping, map data, maximum visitor calculations, the color scale, and Chart.js timeline configuration so map hover updates no longer repeat expensive transformations.
- **Project metadata cleanup**: Removed accidentally tracked `.Jules/` notes and their date-rewrite helper from the release branch.

### Fixed
- **Color picker accessibility**: Added descriptive `aria-label` values to color inputs in the Song Cover Art and Suno Community Spinner tools so screen readers announce each control's purpose.

## [2.7.50] - 2026-10-24 - 2026-09-24

### Security
- **Prevent timing attacks and information leakage in API proxy (Sentinel)**: Removed timing-sensitive comparisons in the proxy layer to prevent information-leakage via timing side-channels.

### Changed
- **Performance table memoization fix**: Removed pre-computed lowercased helper properties from DetailedSongPerformanceTable; search/filter now uses inline toLowerCase() to avoid stale cached state.
- **Custom Select cleanup**: Removed the ariaLabel prop and associated aria-label attribute from the shared Select component.
- **Cleaned project notes**: Removed .jules/ documentation files that were accidentally tracked.

## [2.7.50] - 2026-10-24 - 2026-09-24

### Changed
- **Song performance table search speed**: `DetailedSongPerformanceTable.tsx` now pre-computes lowercased search variants (`title`, `display_name`, `handle`, `tags`) once inside the memoized data-enhancement pass, replacing repeated `.toLowerCase()` calls during filtering and sorting with O(1) property access.
- **Custom Select accessibility**: The shared `Select` component trigger now accepts an `aria-label` prop and falls back to the component's `label`/`placeholder` props to guarantee an accessible name on the listbox trigger.

## [2.7.50] - 2026-10-24 - 2026-09-23

### Changed
- **About page performance**: `AboutPage.tsx` now memoizes the category-based tool grouping with `useMemo`, preventing redundant `reduce` work on every re-render and matching the existing `Sidebar.tsx` pattern.

## [2.7.50] - 2026-10-24 - 2026-09-23

### Security
- **Worker rate-limit sliding window fix (stats/telemetry endpoints)**: Extended the HIGH-priority sliding-window fix from v2.7.21 to the rate-limit checks on `/stats` and `/telemetry` endpoints. Both now use the `getRateLimitState` helper to enforce proper time-window semantics instead of relying on KV TTL extension (preventing slow-drip attack lockouts).

### Changed
- **Timeline lyric reorder button tooltips**: The move-up/move-down buttons for timeline lyrics in `SongStructureBuilder` now show context-aware tooltips when disabled (Cannot move up: Already at the top / Cannot move down: Already at the bottom), improving accessibility and UX.

## [2.7.50] - 2026-10-24 - 2026-09-22

### Changed
- **File upload keyboard focus rings**: The custom file upload dropzones in `BPMTapperTool` and `LyricsSynchronizerTool` now show a visible emerald focus ring on the parent container when the hidden file input receives focus, fixing WCAG focus visibility for sighted keyboard users without breaking native file input semantics or drag-and-drop.

## [2.7.50] - 2026-10-24 - 2026-09-22

### Security
- **Exposed proxy auth token removed (CRITICAL)**: The frontend bundle no longer reads `VITE_PROXY_AUTH_TOKEN` or sends an `X-Proxy-Auth` header. The insecure local `/proxy/` CORS proxy route was removed from `riffusionService.ts`, so the secret can no longer be baked into the static bundle. The Cloudflare Worker now exposes a secured `/proxy/*` endpoint (rate-limited, host-allowlisted, `X-Proxy-Auth` gated) for Flow Music/Riffusion domains.
- **Resource directory href XSS (HIGH)**: `LocalMusicResourceDirectoryTool.tsx` now wraps each resource link URL in `sanitizeUrlForHref`, blocking `javascript:` / `data:` URI injection when binding `href` in JSX.

### Changed
- **Riffusion CORS proxy list**: Removed the dead local `/proxy/` entry and the token plumbing from `riffusionService.ts`; flow/riffusion fetches rely on the remaining public CORS proxies.
- **Song trend chart performance**: `SongTrendChart.tsx` now memoizes the suggested Y-axis maximum computation with a `useMemo` that depends on the memoized chart data, preventing redundant `Math.max` array iterations on every render/resize.

## [2.7.50] - 2026-10-24 - 2026-09-21

### Changed
- **Followers chart performance**: The `FollowersTrendChart` component now memoizes its data transformations (value/label arrays and Y-axis padding calculation) with `useMemo`, avoiding redundant re-mapping on every render before the Chart.js redraw.
- **Structure palette accessibility**: The SongStructureBuilder color picker input now carries a descriptive `aria-label` for screen readers.

## [2.7.50] - 2026-10-24 - 2026-09-21

### Security
- **Worker rate-limit sliding window fix (HIGH)**: `gemini-worker/index.js` now stores an `attempts` + `windowStart` state object in KV and enforces the window in application code instead of relying on per-write `expirationTtl`. Previously every increment extended the KV TTL from the current time, so slow continuous requests could trigger permanent 429 lockouts on `/suno`, `/verify-password`, and Gemini endpoints (with legacy numeric counters still read for backward compatibility).

### Changed
- **Chart memoization**: `useMemo` now caches array/object data transformations in 10 SunoUserStats chart components (PlaylistCreationDate, SongLifecycle, SongTrend, TopCommented/TopEngaging, Plays/Upvotes distributions, scatter plots) — preventing redundant re-mapping on every render before Chart.js updates.
- **Deck settings accessibility**: All six native color picker inputs in `DeckSettings.tsx` now carry descriptive `aria-label`s for screen readers.

## [2.7.50] - 2026-10-24 - 2026-09-20

### Security
- **Worker rate limiting**: The `/stats` and `/telemetry` endpoints in `gemini-worker/index.js` now enforce IP-based rate limits via TTL-bound `STATS_KV` entries (30 req/min for `/stats`, 120 req/min for `/telemetry`), returning `429` with `Retry-After` to prevent KV quota exhaustion (Denial-of-Wallet) and telemetry spam.

### Changed
- **Loop-invariant optimizations**: Redundant `toLowerCase()` calls were hoisted out of `some()`/`filter()` loops in `useDeckPersistence`, `useSunoDataManagement`, and `useRandomMusicStyle` — eliminating O(N) repeated string allocations during duplicate-name checks.

## [2.7.50] - 2026-10-24 - 2026-09-18

### Security
- **UserStats & Player href XSS**: External `suno_song_url` and `suno_creator_url` values in `DetailedSongPerformanceTable`, `UserProfileCard`, the `TopEngagingSongs`/`TopSongs`/`TopCommentedSongs`/`TopSongsByCommentRate`/`SongTrend` charts, and `SunoMusicPlayerTool` are now passed through `sanitizeUrlForHref` — preventing `javascript:`/`data:` URI injection when links are rendered in `href` attributes.

### Changed
- **SunoUserStats trend charts**: `CommentsTrendChart`, `PlaysTrendChart`, and `UpvotesTrendChart` now memoize their data transformations with `useMemo` before being passed to Chart.js — preventing redundant recalculations on every render; `DailySongCreationChart` does the same for its time-mapping of date points.
- **InputField tooltips**: The info-tooltip icon in `InputField.tsx` is now keyboard accessible — the trigger carries `tabIndex={0}`, `role="button"`, and an `aria-label`, with the tooltip shown via `group-focus:opacity-100` alongside `group-hover`.

## [2.7.50] - 2026-10-24 - 2026-09-17

### Security
- **Suno href XSS**: External `suno_playlist_url`, `suno_creator_url`, and `suno_song_url` values in `InfoBoxes.tsx` and `SunoSongComplianceTool.tsx` are now passed through `sanitizeUrlForHref`, which enforces a strict `http:`/`https:`/`mailto:` protocol whitelist — preventing `javascript:`/`data:` URI injection when links are rendered in `href` attributes.

## [2.7.50] - 2026-10-24 - 2026-09-17

### Changed
- **Stats Tables**: The inline `SortArrow` sort-indicator component was extracted to module scope and wrapped in `React.memo` across `DetailedSongPerformanceTable`, `TagGenrePerformanceTables`, and `TagPairPerformanceTable` — fixing the inline-component anti-pattern that caused full unmount/remount churn on every parent render.
- **TopEngagingSongsChart / TopSongsByCommentRateChart**: Chart.js instances now mutate their data and options in place and call `update('none')` instead of destroying and recreating the canvas on each update — eliminating chart flicker and wasted CPU cycles; cleanup moved to component unmount only.
- **SongCoverArt (PresetModals) / SongDeckPicker (DeckFocusView, DeckLog, DeckView)**: Disabled buttons now display `title` tooltips explaining exactly why they are blocked (no presets to export, max logged songs reached, no logged songs to move, reveal pool exhausted, or deck limits exceeded).

## [2.7.50] - 2026-10-24 - 2026-09-15

### Security
- **SongDeckPicker XSS**: User-provided URLs (imported CSV cards, deck log links) are now passed through `sanitizeUrlForHref`, which enforces a strict `http:`/`https:`/`mailto:` protocol whitelist — preventing `javascript:`/`data:` URI injection when links are rendered in `href` attributes.

### Changed
- **RandomMusicStyleGenerator**: `RenderSavedItemActions` was extracted from the parent render body to module scope and wrapped in `React.memo` (along with the main component) — fixing the inline-component anti-pattern that caused full unmount/remount churn on every parent render.
- **SongDeckPicker (DeckControls)**: Disabled "Build Deck" and "Apply Bonuses" buttons now display `title` tooltips explaining exactly why they are blocked (random pick in progress or missing bonus artists).

## [2.7.50] - 2026-10-24 - 2026-09-14

### Security
- **SongStructureBuilder CSV Export**: `escapeCsvField` now sanitizes CSV fields starting with `=`, `+`, `-`, or `@` by prepending a single quote — preventing CSV Formula (Macro) Injection when exported files are opened in spreadsheet software like Excel or Google Sheets.

## [2.7.50] - 2026-10-24 - 2026-09-14

### Changed
- **BPMTapperTool / LyricProcessorTool**: Disabled tool buttons now display dynamic `title` tooltips explaining exactly why they are blocked (missing input or operation in progress).

## [2.7.50] - 2026-10-24 - 2026-09-14

### Changed
- **Secondary Charts**: Secondary distribution and trend charts (`CommentCountDistribution`, `PlayCountDistribution`, `UpvoteCountDistribution`, `PlaylistCreationDate`, `TopCommentedSongs`, `SongTrend`, and `SongLifecycleChartModal`) now mutate their Chart.js data/options in place and call `update('none')` instead of destroying and recreating the canvas on every update — eliminating chart flicker and wasted CPU cycles; cleanup moved to component unmount only.
- **DetailedSongPerformanceTable**: Table filtering now hoists invariant calculations (`toLowerCase()`, `parseInt()`) out of the `.filter()` loop instead of recomputing them per song — reducing redundant work for large song lists.
- **MP3CutterTool**: "Play Selection" and "Crop & Download" buttons now display dynamic `title` tooltips explaining exactly why they are disabled (no valid time range, waveform not ready, or selection over the 50% legal limit).

## [2.7.50] - 2026-10-24 - 2026-09-11

### Changed
- **Scatter Plots (Plays vs Comments / Plays vs Upvotes)**: Chart.js instances now mutate data in-place and call `update('none')` instead of destroying and recreating the canvas on every render/resize — eliminating chart flicker and wasted CPU cycles; cleanup moved to component unmount only.

## [2.7.50] - 2026-10-24 - 2026-09-10

### Security
- **ID Generation**: Unique identifiers across `SongDeckPicker` (external source cards, deck themes, song groups), `useSunoDataManagement` saved playlists, `RandomMusicStyleGenerator`, `CreativeConceptBlender`, `ChordProgressionTool`, `SongCoverArtTool`, `SongStructureBuilderTool`, `SparkTuneTool`, and `SunoCommunitySpinnerTool` now use `crypto.randomUUID()` instead of `Date.now()`-derived values — eliminating predictable, collision-prone IDs.

### Changed
- **SunoMusicPlayer / SongDeckPicker / SunoUserStats**: Buttons that are conditionally disabled (empty queue CSV export, no saved themes to load, no user data to update/clear) now display explanatory `title` tooltips indicating why the action is blocked.

## [2.7.50] - 2026-10-24 - 2026-09-10

### Changed
- **Suno Queue**: Search filtering in `useSunoQueue` now lowercases the filter query once before applying it inside the `.filter()` loop instead of recomputing `.toLowerCase()` up to four times per song for each render — reducing redundant string calculations in the audio queue.

## [2.7.50] - 2026-10-24 - 2026-09-09

### Changed
- **LyricProcessorTool**: Formatting toolbar buttons (UPPERCASE / lowercase / Title Case) now have descriptive `aria-label`s so screen readers announce their action clearly.

## [2.7.50] - 2026-10-24 - 2026-09-09

### Changed
- **TopSongsChart**: Chart.js instance now mutates data in-place and calls `update('none')` instead of destroying and recreating the canvas on every render/resize — eliminating chart flicker and wasted work; cleanup moved to component unmount only. Chart data and labels memoized to prevent unnecessary re-allocation.

### Security
- **CSV Export**: Fields exported via `src/services/csvExportService.ts` that begin with `=`, `+`, `-`, or `@` are now escaped with a leading single quote — preventing CSV Formula Injection (macro injection) when imported into spreadsheet applications like Excel or Google Sheets.

## [2.7.50] - 2026-10-24 - 2026-09-08

### Changed
- **SongsByHourOfDayChart**: Chart.js instance now mutates data in-place and calls `update('none')` instead of destroying and recreating the canvas on every resize/render — eliminating UI lag and canvas flashing; cleanup moved to component unmount only. `hoursOfDay` array memoized to prevent re-allocation.

### Security
- **SongDeckPicker**: `Link` values imported via "Copy & Paste Key-Value" are now validated against `http:`/`https:` protocols before being bound to `href` — preventing an XSS vector where a `javascript:` URI could execute arbitrary code when a user clicked the link.

## [2.7.50] - 2026-10-24 - 2026-09-08

### Changed
- **Palette Preset Modals**: The custom file upload trigger now uses a `label` wrapper with `tabIndex`, `role="button"`, and space/enter key handlers around a hidden file `input` — making it truly keyboard and screen-reader accessible instead of a visually-hidden absolute input.
- **Palette Preset Modals**: The delete preset button's `aria-label` now includes the preset name (e.g. "Delete preset: myPreset") so screen readers convey which preset will be deleted.

## [2.7.50] - 2026-10-24 - 2026-09-08

### Changed
- **GenreVotesChart / TagUsageChart / TagVotesChart**: Chart.js instances now mutate data in-place instead of destroying and recreating on every render/resize — preventing chart flicker and wasted work when the sidebar collapses; cleanup moved to component unmount only.
- **SongsByDayOfWeekChart**: Same Chart.js in-place update optimization; daysOfWeek array memoized to prevent unnecessary re-allocations.

### Security
- **Suno API proxy**: added per-IP rate limiting (60 requests/60s) on the unauthenticated Suno proxy endpoint to prevent denial-of-wallet and quota exhaustion.

## [2.7.50] - 2026-10-24 - 2026-09-06

### Added
- **BPM Tapper**: the BPM Tools tabs now use proper WAI-ARIA `tablist`/`tab`/`tabpanel` semantics, and the TAP, Reset Stream, and Load buttons have accessible labels.

### Changed
- **DailySongCreationChart**: Chart.js instance now updates its dataset and options in place (with `update('none')`) instead of destroying and recreating on every render/resize — preventing chart flicker and wasted work when the sidebar collapses; cleanup moved to component unmount only.

## [2.7.50] - 2026-10-24 - 2026-09-04

### Changed
- **GenreUsageChart**: Chart.js instances now mutate data in-place instead of destroying and recreating on every render/resize; chart cleanup moved to component unmount only.

### Security
- **Gemini proxy**: added per-IP rate limiting (10 requests/60s) on the unauthenticated Gemini API proxy endpoint to prevent denial-of-wallet and resource exhaustion.

## [2.7.50] - 2026-10-24 - 2026-09-04

### Changed
- **Spinner Wheel export**: Download button is now disabled when configuration is empty, with a tooltip explaining why.
- **Suno User Stats**: Inspect button in the Detailed Song Performance table now includes an `aria-label` for screen readers.

### Fixed
- Accessibility improvement for the song analysis action button.

## [2.7.50] - 2026-10-24 - 2026-09-04

### Changed
- **Unified design system**: the two UI modes (Architect/Classic) are merged into a single clean style; the mode toggle in the header is removed and only light/dark theme remains. The theme tokens are centralized in `index.css`.
- **Legibility**: micro-label font sizes bumped and letter-spacing tightened app-wide (centralized overrides), so labels are readable without touching every component.
- **Theme-aware colors**: all tools now use light/dark-correct text, borders, and panels — no more white-on-white or translucent-white elements that were invisible in light mode.
- **Clearer vocabulary**: replaced the sci-fi "architect" jargon in Suno User Stats (Affinity→Upvotes, Flux→Plays, Echoes→Comments, Genesis→Created, Span→Duration, Signals→Songs, Observers→Followers, Ops→Actions, etc.) and across other tools (Neural FX→Effects, Live Signal→Live, Advanced Neural Mapping→Advanced Options, ...).
- **Tool names**: renamed to clearer names — Style Architect→Random Music Style, Magic Spin→Community Spinner, Resource Nexus→Resource Directory; "Vault"/"Chrono Vault" sections renamed to Favorites/History/Saved.
- **SparkTune**: challenge templates and form labels rewritten in plain language (no more "synchronize our networks", "Arsenal Gear", "Extraction Deadline", ...).
- **Suno User Stats tables**: standardized readable font sizes and theme-aware headers/rows across Cohort, Tag Correlation, Duration, Tag, Genre, and Detailed Song Performance tables; SVG sort indicators replace emoji arrows.
- **Charts**: lighter card background and softer grid lines in light mode (grid/axis slightly darkened for clarity); chart cards are now theme-aware.
- **Cleaner shell**: removed decorative background orbs/aurora and gradient text effects; simplified header, sidebar, and footer typography.

### Fixed
- White-on-white and low-contrast text/panels in light mode across all tools.
- Sidebar items now truly left-align (Tailwind `justify-center`/`justify-start` conflict).
- "About This Hub" now uses the full browser width instead of a narrow centered column.
- Profile stats (Songs/Followers/Plays/Upvotes/Comments) displayed with larger, readable labels and values.

## [2.7.50] - 2026-10-24 - 2026-09-03

### Fixed
- **Lyrics Synchronizer**: the "SYNC VECTOR" button now actually marks the next unsynced line (it had no click handler), and the spacebar shortcut works whenever an audio file is loaded (it previously required the audio to be playing). Space no longer misfires when a button is focused — it activates the focused button natively.
- **Select dropdown (Song Deck Picker / shared)**: the Picker Mode dropdown menu background is now near-opaque instead of transparent, with legible hover/selected option states in both light and dark mode.

## [2.7.50] - 2026-10-24 - 2026-09-03

### Fixed
- **File uploads no longer erase metadata** in the analysis tools (Lyrics Synchronizer, MP3 Cutter, BPM Tapper): uploading an MP3 now keeps the title/artist/cover already fetched from a Suno/Riffusion URL or typed by the user (the filename is only used as a title fallback). MP3 Cutter additionally now resolves Suno URLs and fills in the song metadata, matching the other tools, while still requiring a manual MP3 upload for the audio (TOS compliance).

## [2.7.50] - 2026-10-24 - 2026-09-03

### Fixed
- **Lyrics Synchronizer**: loading a Suno URL now fetches and fills the song metadata (title, artist, cover art, and lyrics when the prompt looks like lyrics) while still requiring a manual MP3 upload for the audio (TOS compliance) — and it no longer wipes an MP3 that was already uploaded, so you can combine "upload MP3 + fetch the rest from the Suno URL".

## [2.7.50] - 2026-10-24 - 2026-09-03

### Fixed
- **localStorage quota self-healing**: `safeStorage` now evicts the largest regenerable caches (`sunoMusicPlayer_user_`/`playlist_` dumps, `sunoUserStats_` snapshots, song info caches) and transient logs before failing, so the app no longer spams "quota has been exceeded" errors or drops the last-session / user-cache persistence when storage fills up.
- **Suno "forbidden" media placeholder**: clips whose `audio_url`/`video_url` are Suno's `.../api/forbidden` placeholder are now sanitized before caching, so the placeholder never leaks into localStorage or triggers blocked cross-origin requests.
- **Daily active ping robustness**: a corrupted `myVisitsLog` JSON no longer throws on startup.
- **Broken release-notes build**: `sync-release-notes.js` no longer injects markdown template comments/headings into `releaseNotesData.tsx`, and the polluted `CHANGELOG.md` (v2.6.23 bullets duplicated across older sections) was cleaned up so `npm run build` succeeds.

## [2.7.50] - 2026-10-24 - 2026-09-03

### Changed
- **Suno TOS compliance**: Tutti gli strumenti ora mostrano errore immediato per URL Suno senza caricare CDN audio; player musica usa iframe embed ufficiale; tool di analisi (MP3 Cutter, BPM Tapper, Lyrics Sync) richiedono upload manuale MP3.
- **safeStorage.ts**: nuovo modulo auto-guarigione localStorage quota che si autopulisce quando lo storage è pieno.
- **Sidebar**: voci menu allineate a sinistra con indent per ogni voce.
- **Footer**: rimosso @flickerlog, visualizza solo @spupuz.
- **SongDeckPicker**: anteprima iframe Suno embed al posto di audio CDN per le card classifica.

## [2.7.50] - 2026-10-24 - 2026-09-03

### Changed
- **Prevent chart recreation on resize/updates in Suno User Stats**: `CommentsTrendChart`, `FollowersTrendChart`, `PlaysTrendChart`, and `UpvotesTrendChart` now reuse their existing Chart.js instance (updating labels, dataset, and options in place via `update('none')`) instead of destroying and recreating the chart on every `screenWidth` change or data update, reducing jank and CPU churn during window resizes.

### Security
- **Added rate limiting to the `/verify-password` endpoint**: the Worker now enforces a 5-attempt cap (per client IP) over a 300-second window using the existing `STATS_KV` store, returning HTTP 429 with a `Retry-After` header once the threshold is hit, to prevent brute-force discovery of the shared committee password.

## [2.7.50] - 2026-10-24 - 2026-09-02

### Accessibility
- **Made drag-and-drop file upload zones keyboard accessible**: `ImageUpload.tsx` and the Song Structure Builder import zone (`ImportExportModal.tsx`) now expose `role="button"`, `tabIndex={0}`, `onKeyDown` handlers (Enter/Space) that trigger the file picker, and visible focus rings — so keyboard and screen-reader users can activate uploads.
- **Added explanatory titles to disabled buttons in Suno Music Player**: buttons like "Save New" playlist, "Clear Queue", and "Copy Lyrics" now show a `title` explaining why they're disabled (e.g. "Please enter a name for the new playlist"), so users understand what's preventing the action.

## [2.7.50] - 2026-10-24 - 2026-09-01

### Security
- **Fixed weak random ID generation in `LyricsSynchronizerTool`**: replaced remaining `Date.now()`-based lyric line ID generation with `crypto.randomUUID()` across parsed lyric lines, empty line placeholders, and LRC file imports to ensure robust, collision-resistant uniqueness.

## [2.7.50] - 2026-10-24 - 2026-08-31

### Accessibility
- **Added `aria-controls` to local playlist manager toggle**: the playlist Import/Export & Local Saves expandable button in `LocalPlaylistManager.tsx` now references its collapsible panel via `aria-controls` (alongside the existing `aria-expanded`), and the panel itself carries a matching `id="playlist-management-panel"` so screen readers can announce the relationship between the button and the panel it controls.

## [2.7.50] - 2026-10-24 - 2026-08-31

### Security
- **Fixed weak random ID generation in `LyricsSynchronizerTool`**: lyric line IDs are now generated with `crypto.randomUUID()` instead of `Math.random().toString(16)` combined with `Date.now()`, eliminating predictable/collision-prone identifiers for parsed lyric lines.

### Changed
- **Memoized chart data transformations in stat charts**: `GenreUsageChart`, `GenreVotesChart`, `TagUsageChart`, and `TagVotesChart` now compute labels, counts, `suggestedMax`, and color shades inside a `useMemo` block keyed on data/theme, preventing costly O(n) re-calculations on every render (e.g. on `screenWidth` changes from window resizes).

### Accessibility
- **Added `aria-label` to new-playlist input fields**: the two new-playlist name inputs in the Local Playlist manager (`LocalPlaylistManager.tsx`) now expose descriptive `aria-label`s for screen readers.

## [2.7.50] - 2026-10-24 - 2026-08-28

### Security
- **Fixed timing attack on password verification**: the Gemini Worker's `/verify-password` endpoint now uses a constant-time string comparison (bitwise XOR loop) instead of the short-circuiting `===` operator, mitigating side-channel information leakage about the committee password.

### Changed
- **Memoized data-heavy performance tables**: `CohortPerformanceTable`, `SongDurationPerformanceTable`, `TagGenrePerformanceTables`, and `TagPairPerformanceTable` are now wrapped in `React.memo` to prevent unnecessary re-renders and re-sorts when the parent `StatChartsArea` updates its state (e.g. `selectedPeriod`) but their props remain unchanged.

## [2.7.50] - 2026-10-24 - 2026-08-27

### Security
- **Fixed overly permissive CORS matching in the Worker**: replaced the `http://localhost:` prefix check (which allowed spoofed origins like `http://localhost.evil.com`) with strict hostname/port validation so only genuine localhost/127.0.0.1 origins are accepted.
- **Added model name validation to the Gemini proxy**: reject `model` values that don't match `^[a-zA-Z0-9.-]+$`, preventing path traversal / URL injection into the upstream Gemini URL.

### Accessibility
- **Added ARIA labels to icon-only buttons**: the Local Playlist manager, Queue manager, and Song Structure Builder now expose descriptive `aria-label`s (including interpolated playlist name context) on their icon-only action buttons for screen readers.

### Changed
- **Memoized chart data generation**: chart data transformations in the Suno User Stats scatter/bar charts are now wrapped in `useMemo` to avoid recomputation on every render and to preserve memoized child components.
- **Optimized scatter-plot deduplication**: replaced the O(n²) `filter`/`findIndex` combination of top played/upvoted songs with a memoized O(n) `Map`-based approach.
- **Wrapped Header in `React.memo`**: prevents unnecessary re-renders of the app header when layout state changes.

## [2.7.50] - 2026-10-24 - 2026-08-18

### Security
- **Fixed Server-Side Request Forgery (SSRF) in Suno proxy**: the Cloudflare Worker's Suno proxy now uses the `URL` constructor to safely compose target URLs and strictly enforces hostname matching, preventing path manipulation attacks (e.g., `@attacker.com` authority injection) that could redirect outbound fetches to malicious hosts.

### Changed
- **Memoized DetailedSongPerformanceTable**: wrapped the large song performance table component in `React.memo` to prevent unnecessary re-renders when parent state changes, reducing lag in the Suno User Stats page.

## [2.7.50] - 2026-10-24 - 2026-08-17

### Security
- **Cloudflare Pages security headers**: added `public/_headers` to enforce `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security`, `X-XSS-Protection`, and `Permissions-Policy` on all responses.

## [2.7.50] - 2026-10-24 - 2026-08-17

### Changed
- **Optimized Music Theory Wiki search**: cached parsed HTML content in a `useMemo` map to prevent expensive `ReactDOMServer.renderToStaticMarkup` calls on every keystroke during search, improving responsiveness.

### Added
- **Wiki search optimization notes**: added learning documentation in `.jules/bolt.md` about caching React content trees for search.

## [2.7.50] - 2026-10-24 - 2026-08-16

### Added
- **Keyboard-accessible file uploads**: custom file upload buttons in the Suno player playlist manager now support `tabIndex`, `role="button"`, and Enter/Space key handling with visible focus rings, so keyboard and screen-reader users can trigger TXT/CSV playlist imports.
- **ARIA labels for icon-only buttons**: randomize buttons in Song Cover Art and SparkTune, plus the preset delete button, now carry descriptive `aria-label`s so screen readers announce their purpose.

### Changed
- **Faster Sidebar re-renders**: the Sidebar component is wrapped in `React.memo` and the tool grouping is memoized with `useMemo`, cutting CPU time on every render.

### Fixed
- **Reverse tabnabbing**: `window.open(..., '_blank')` calls in the Sidebar and About page now pass `'noopener,noreferrer'`, preventing newly opened pages from accessing the opener window.

## [2.7.50] - 2026-10-24 - 2026-08-14

### Changed
- **No more public CORS proxy fallbacks**: the Suno service now relies strictly on the verified Cloudflare Worker proxy for all fetches and short-URL resolution, removing the hardcoded fallback chain of unvetted public proxies (corsproxy.io, allorigins, thingproxy, cors-anywhere, etc.).

### Security
- **Removed unvetted public CORS proxies**: third-party public proxy fallbacks could intercept traffic and exposed the app to SSRF-style risks; all Suno API reads and `suno.com/song` link resolution now go through the Worker proxy only.

## [2.7.50] - 2026-10-24 - 2026-08-14

### Changed
- **Accessible import/export modals**: the Suno community spinner's export textarea now carries an `aria-label`, the import file picker and JSON textarea have proper `htmlFor`/`id` label associations, so screen readers announce these fields correctly.

## [2.7.50] - 2026-10-24 - 2026-08-13

### Changed
- **Faster Suno player re-renders**: `SunoMusicPlayerTool` is wrapped in `React.memo`, so the component no longer re-renders when parent state changes without prop updates.

## [2.7.50] - 2026-10-24 - 2026-08-13

### Changed
- **Accessible buttons**: the shared `Button` component now shows a visible emerald keyboard focus ring (`focus-visible:ring-2`) on the "Report a bug" links across the Sidebar and About page, so keyboard users can tell where they are.

### Security
- **Safe external links**: all "Report a bug" links opening in a new tab now include `rel="noopener noreferrer"`, preventing the opened page from hijacking the app via `window.opener`.

## [2.7.50] - 2026-10-24 - 2026-08-12

### Changed
- **Smoother audio visualizer**: the Suno player's `AudioVisualizer` is wrapped in `React.memo` and its `analyserNodes` prop is memoized with `useMemo`, so frequent playback time updates no longer restart its `requestAnimationFrame` loop (fixes animation micro-stutters during playback).
- **Select accessibility**: the custom Select dropdown now exposes WAI-ARIA `listbox`/`option` roles with `aria-haspopup`, `aria-expanded` and `aria-selected` states, plus a visible `focus-visible` ring for keyboard users.

### Security
- **Stronger IDs**: `Math.random()`-based identifiers in the Song Structure Builder and Song Deck Picker (blocks, lyric lines, imported/returned cards) are now generated with `crypto.randomUUID()`.

## [2.7.50] - 2026-10-24 - 2026-08-11

### Changed
- **Faster stats charts**: sunoUserStats charts now memoize their sorting/aggregation with `useMemo` and copy arrays before sorting (`[...data].sort()`), eliminating prop mutation side effects and redundant re-sorts on every render.

### Fixed
- **Modal accessibility**: close buttons in the SunoMusicPlayer lyrics and metadata modals now carry `aria-label`s, so screen readers announce their purpose.

## [2.7.50] - 2026-10-24 - 2026-08-07

### Changed
- **Support section revamp**: removed the Floot referral link from the About page and made the Buy Me a Coffee button more prominent (larger, emerald-highlighted card) in both support sections.

## [2.7.50] - 2026-10-24 - 2026-08-07

### Fixed
- **Resource Nexus cards not visible**: the `stagger-fade` entrance animation used `animation-fill-mode: backwards`, which reverted cards to `opacity: 0` once the fade-in completed (now `both`, retaining the visible end state). Also removed `content-visibility: auto` (`cv-section`) from directory sections, which could prevent the `ScrollReveal` observer from firing for off-screen sections.
- **ScrollReveal reliability**: `useScrollReveal` now reveals elements already in/near the viewport on mount and falls back to a scroll listener, so content is never left permanently hidden if `IntersectionObserver` never fires.
- **White-on-white titles in light mode**: About and Special Mentions pages used hardcoded `text-white` for headings in Architect mode, making titles invisible on the light background. Now `text-gray-900 dark:text-white`.

## [2.7.50] - 2026-10-24 - 2026-08-06

### Security
- **No sensitive data in the repo**: `.env` is no longer tracked (untracked via `git rm --cached`), and docs/AGENTS now enforce that `.env`, `.dev.vars`, and `.wrangler/` stay out of git.
- **`wrangler.toml` policy**: documented that it holds only non-secret bindings (names, KV namespace IDs) — API keys and passwords are set exclusively via `wrangler secret put` / the dashboard, never committed.

## [2.7.50] - 2026-10-24 - 2026-08-06

### Changed
- **Suno proxy cache optimization**: the Worker now caches per-endpoint — clips for 24h (immutable data), profiles for 10 min, playlists for 5 min, short links for 1h. Faster repeat loads and less load on Suno.

## [2.7.50] - 2026-10-24 - 2026-08-06

### Fixed
- **Clean console**: `sunoService` no longer attempts the guaranteed-to-fail direct browser fetch to Suno hosts (always blocked by CORS) — it goes straight to the Cloudflare Worker proxy, eliminating CORS error spam in the browser console.

## [2.7.50] - 2026-10-24 - 2026-08-06

### Added
- **Definitive Suno Proxy**: Suno API calls now route through the app's own Cloudflare Worker (`GET /suno/*`) instead of unreliable public CORS proxies. The Worker fetches Suno server-side (no browser CORS), caches responses at the edge for 10 minutes, and returns proper CORS headers. Public proxies remain only as a last-resort fallback.
- **Short URL Resolution via Worker**: `suno.com/s/...` links are resolved through the Worker (`GET /suno-web/*`) first, falling back to public proxies.

### Changed
- **sunoService**: Worker proxy URL is configurable via `VITE_SUNO_WORKER_URL` for local testing (pointing at a local `wrangler dev` instance).

### Fixed
- **Suno CORS errors**: Profile, playlist and clip fetches no longer fail when free CORS proxies are down (thingproxy, corsproxy.org, yacdn, codetabs, etc.).

## [2.7.50] - 2026-10-24 - 2026-08-06

### Fixed
- **Release Notes Fallback**: GitHub releases whose bodies lack `###` section headers (older releases published as plain commit-subject lists) now render their content as a fallback bullet list instead of showing only the version title.

## [2.7.50] - 2026-10-24 - 2025-08-05

### Added
- **Service Layer Caching**: Added persistent caching layer for Suno clip data, Riffusion song data, and short URL resolutions to reduce redundant network requests.
- **Parallel Proxy Racing**: Both `sunoService` and `riffusionService` now race all CORS proxies in parallel — the first successful response wins, dramatically improving fetch reliability.
- **Animated Stat Counters**: Added `useCountUp` hook with animated number transitions on the Analytics dashboard.
- **ScrollReveal Component**: New stagger-fade scroll animation wrapper for resource directory and compliance tool.
- **Toast & Error Boundary**: Added `ToastProvider` for transient notifications and `ToolErrorBoundary` for graceful tool-level crash recovery.
- **Chart.js Centralized Setup**: Moved all Chart.js registration to `chartSetup.ts` to eliminate redundant imports.
- **Manual Vite Chunking**: Configured `rollupOptions.manualChunks` to split vendor dependencies, reducing main bundle size.

### Changed
- **AI Analysis Service**: Added 30s request timeout and external abort signal support; refactored code-fence stripping into reusable `stripCodeFence` utility.
- **Gemini Proxy Calls**: Enhanced error handling with distinct timeout vs. cancellation error messages.
- **CSS Transition Optimization**: Replaced generic `transition-all` with specific property transitions (`transition-[transform,box-shadow,...]`) for better rendering performance.
- **Image Loading**: Added `loading="lazy"` and `decoding="async"` to all image elements for deferred loading and non-blocking decode.
- **Sidebar Migration**: Moved sidebar component from `src/Sidebar.tsx` to `src/components/Sidebar.tsx`.
- **Title Styling**: Applied gradient animated text to About, Release Notes, and Analytics page headers.
- **Tailwind Config**: Removed unused `classic-header` and `classic-body` font families.

### Removed
- **Dead Code**: Deleted empty placeholder services (`geminiService.ts`, `huggingfaceService.ts`) and old `src/Sidebar.tsx`.
- **StatChartsPlaceholder**: Removed empty placeholder component.
- **Console Log Cleanup**: Stripped noisy debug `console.log` statements from `sunoService.ts` and `riffusionService.ts`.

## [2.7.50] - 2026-10-24 - 2026-03-31

### Changed
- **Mobile UI & Accessibility Refinement**: Performed a high-precision overhaul for 375px+ viewports. Standardized responsive paddings and eliminated horizontal overflow across all tools.
- **Light Mode Visual Polish**: Extensive theme-aware refactoring for `Suno Music Player`, `Visual Synth`, and `Creative Concept Blender`. Replaced hardcoded charcoal regions with dynamic, translucent slate surfaces.
- **Audio Visualizer Redesign**: Upgraded the visualizer with a premium glassmorphic background (`backdrop-blur`), `rounded-3xl` corners, and theme-sensitive border contrast.
- **Suno Music Player Refinement**: Control buttons (Previous, Next, Shuffle) and volume sliders now feature improved visibility and interaction states in Light Mode.
- **Sidebar UX Optimization**: Removed redundant application titles from the sidebar drawer to maximize vertical space and decrease visual clutter on mobile devices.

### Fixed
- **Community Spinner Polish**: Resolved the "flashing blue square" glitch by implementing custom focus rings and a more elegant `pulse-gentle` animation for the Spin button.
- **Text Contrast**: Audited and corrected low-contrast technical status labels (e.g., "System Idle", "Waiting for Signal") across the Hub.

## [2.7.50] - 2026-10-24 - 2026-03-11

### Added
- **Hub Stats Page**: New interactive dashboard for site-wide telemetry and visitor analytics.
- **Interactive World Map**: Real-time visualization of global activity with country-level breakdown.
- **Centralized Icon System**: Introduced `components/Icons.tsx` to unify SVG icons across the application.

### Changed
- **Performance**: Optimized Hub Stats loading state with a smaller, more integrated Spinner.

### Fixed
- **Map Visualization**: Resolved prorejection scaling and centering issues to prevent geographical truncation (e.g., Greenland/Russia).
- **Data Accuracy**: Standardized site metrics to track "Visits" instead of "Installations".
- **Visual Consistency**: Replaced emoji placeholders with premium SVG icons in the Stats dashboard.

## [2.7.50] - 2026-10-24 - 2026-03-11

### Fixed
- **Full Mobile Responsiveness Overhaul**: Eliminated horizontal overflow across the entire application, focusing on the Suno User Stats tool.
- **Aggressive Spacing Optimization**: Reclaimed horizontal space by zeroing out paddings on mobile containers (`Layout`, `Tool Container`, `ChartContainer`).
- **Responsive Charts**: Implemented dynamic scaling for Chart.js labels, padding, and decimal precision (e.g., rounding percentages on mobile).
- **Responsive Tables**: Added intelligent header abbreviations (e.g., "Avg Plays" &rarr; "Plays") and cell compaction for small screens.
- **Header Scaling**: Optimized the main header to ensure branding remains on a single line on all devices using dynamic font sizes and ellipsis.
- **Clean UI**: Removed redundant mobile-only "small screen" warning as the UI is now fully optimized.

## [2.7.50] - 2026-10-24 - 2026-02-22

### Added
- **Cloudflare Pages Migration**: The Hub is now a pure static site deployed on Cloudflare Pages.
- **Gemini Proxy Worker**: Introduced a Cloudflare Worker (`gemini-proxy`) to secure API calls.
- **Server-side Password Verification**: "Committee" password is now verified via Worker secrets, removing it from the client bundle.
- **Public Repository Readiness**: Performed a full security audit and git history scrub for open-source release.
- **Official Open-Source Launch**: The repository is now public on GitHub!
- **Removed Obsolete Links**: Deleted the unused Community Feedback Board links from the Sidebar and About page.

### Changed
- **Architecture**: Transitioned from Docker/Nginx/CORS-Proxy to a modern serverless stack.
- **Documentation**: Completely rewritten README, DEPLOYMENT, and CONTEXT guides.
- **Environment**: Simplified local setup by utilizing the production Worker as a proxy.

### Removed
- **Legacy Infrastructure**: Deleted `Dockerfile`, `docker-compose.yml`, and Watchtower configurations.
- **CI/CD**: Removed GitHub Actions for Docker builds in favor of Cloudflare Pages' native builds.
- **Dead Code**: Removed unused `release-notes/` TSX components.

---

## [2.7.50] - 2026-10-24 - 2026-02-21

### Added
- **Lyric Processor Meta Update**: Enhanced metadata and legal clarity for processed lyrics.
- **Copyright Disclaimer**: Automatically appended to cleaned lyrics.
- **Creator Handle Capture**: Intelligent extraction from Suno/Riffusion URLs.

---

## [2.7.50] - 2026-10-24 - 2026-02-21

### Added
- **About Page Enhancements**: 
  - **Quick Start Workflows Section**: Added a goal-oriented section to help newcomers find the right tools.
  - **Goal-Oriented Navigation**: Cards like "I need inspiration...", "I'm writing a song..." with direct tool links.
- **Improved Onboarding**: Better discoverability by turning the Hub into a guided creative suite.

---

## [2.7.50] - 2026-10-24 - 2026-02-21

### Added
- **Producer.AI Integration**: 
  - Seamless support for `producer.ai` URLs across the Hub.
  - Automatic extraction of song IDs and transformation to `riffusion.com` format.
- **Tool Updates**: 
  - Music Shuffler, Compliance Checker, Cover Art Creator, MP3 Cutter, Lyric Processor, Lyrics Synchronizer, and Song Deck Picker all support Producer.AI links.

---

## [2.7.50] - 2026-10-24 - 2026-02-21

### Added
- **Ranking Reveal Mode (Song Deck Picker)**: 
  - **New Game-like Reveal**: Cards are face-down and revealed in reverse rank order (from #10 to #1).
  - **Special Previews**: Top-ranked cards trigger flip animations and audio snippets in an enlarged modal.
- **UI Polish**: 
  - Enhanced modal display preserves aspect ratio and visual elements.
  - Improved interaction flow for closing modals.

---

## [2.7.50] - 2026-10-24 - 2026-02-21

### Added
- **Song Structure Builder "Power-Up"**: 
  - **Line-by-Line Lyric Management**: Dedicated lyric editor for each block on the timeline.
  - **Automatic Version Control**: Saves drafts on blur with a history modal for easy reverting.
  - **Live Syllable Counting**: Real-time syllable counter for each lyric line.
- **Saved Arrangement Management**: 
  - **Safe Deletion**: 3-click confirmation for deleting saved arrangements.
  - **New Import/Export**: Export to `.txt` (AI prompt format) or `.csv`.
- **Lyric Utils**: Shared syllable counting logic moved to `utils/lyricUtils.ts`.

---

## [2.7.50] - 2026-10-24 - 2026-02-21

### Added
- **Riffusion Integration Across Tools**: 
  - **Music Shuffler**: Load and play Riffusion tracks.
  - **Song Cover Art Creator**: Fetch info/artwork from Riffusion URLs.
  - **Lyric Processor**: Fetch lyrics/title/artist from Riffusion links.
  - **MP3 Cutter**: Load audio directly from Riffusion songs.

---

## [2.7.50] - 2026-10-24 - 2026-02-21

### Added
- **MP3 Cutter Riffusion Support**: Load and edit audio directly from Riffusion song URLs. Fetch metadata and stream automatically.

---

## [2.7.50] - 2026-10-24 - 2026-02-20

### Added
- **Music Shuffler Riffusion Integration**: Support for `riffusion.com/song/...` URLs with multi-platform playlist capability.
- **Hub Reorganization**: 
  - New **"AI Music Platforms"** sidebar category.
  - Moved Music Shuffler, User Stats, and Song Compliance under the new category.

---

## [2.7.50] - 2026-10-24 - 2026-02-20

### Added
- **SparkTune Super-Generator**: 
  - **Creative Constraints**: Vocal Style (with randomizer), Tempo (BPM), and Negative Constraints.
  - **Dual Post Generation**: Distinct Announcement and Reminder posts with tabbed navigation.
  - **Smarter Content**: Dynamic hashtags and intelligent line omission for blank fields.

---

## [2.7.50] - 2026-10-24 - 2026-02-20

### Added
- **Lyrics Synchronizer Layout**: 
  - Player controls relocated to the load section for better flow.
  - Single-column layout for the synchronization interface.
  - Scrollable lyrics list with max height.

---

## [2.7.50] - 2026-10-24 - 2026-02-19

### Added
- **Suno Shuffler Improvements**: 
  - **Remove Song from Playlist**: Trash can icon added to queue items for individual removal.
  - **UI Fixes**: Shortened example URL text to prevent overflow on mobile.

---

## [2.7.50] - 2026-10-24 - 2026-02-19

### Added
- **Snippet Mode**: 30-second random song previews for rapid discovery in Suno Music Shuffler.
- **Reveal Cards Mode (Song Deck Picker)**: Face-down card game with customizable card backs.
- **Technical Fixes**: 
  - Fixed `SyntaxError` in placeholder files.
  - Corrected TypeScript types for browser timers and audio player.

---

## [2.7.50] - 2026-10-24 - 2026-02-19

### Added
- **Suno User Stats "Data Nerd" Pack**: 
  - **Song Performance Lifecycle Modal**: Detailed line charts for individual song growth.
  - **Plays vs. Comments Scatter Plot**: Identify "talkable" songs based on engagement rates.
  - **Cross-Chart Filtering**: Click chart data to filter the performance table.
  - **Stickiness Metrics**: Avg. Upvote/Comment rates for Tags and Genres.
  - **Duration Buckets**: Performance analysis grouped by song length.

---

## [2.7.50] - 2026-10-24 - 2026-02-18

### Added
- **Duration Check (Compliance)**: Configurable duration limits (default 300s) for batch song validation. Includes CSV and summary report updates.

---

## [2.7.50] - 2026-10-24 - 2026-02-18

### Added
- **Custom URL Lists (Shuffler)**: Input a raw list of Suno URLs (one per line) to create on-the-fly playlists.

---

## [2.7.50] - 2026-10-24 - 2026-02-18

### Added
- **MP3 Cutter Enhancements**: Cover art display, MP3 export (via `lamejs`), and legal copyright disclaimer.

---

## [2.7.50] - 2026-10-24 - 2026-02-17

### Added
- **New Tool: MP3 Cutter & Cropper**: Visual waveform editing via `wavesurfer.js`, precise region selection, and audio export.

---

## [2.7.50] - 2026-10-24 - 2026-02-16

### Added
- **Comment Engagement Tracking**: Integrated comment counts across Stats charts, Shuffler queue, and Player info.

---

## [2.7.50] - 2026-10-24 - 2026-02-15

### Added
- **New Tool: Local Music Resource Directory**: Curated hub for samples, communities, and production tutorials.

---

## [2.7.50] - 2026-10-24 - 2026-02-15

### Added
- **OS Media Control Integration**: Robust Media Session API support for lock screen controls.
- **Direct Suno Links**: Clickable cover art in player to open song on Suno.com.

---

## [2.7.50] - 2026-10-24 - 2026-02-15

### Added
- **Follower Growth Metrics**: 7d/30d growth rates and percentage displays.
- **Operational Security**: Password gating for AI compliance checks.

---

## [2.7.50] - 2026-10-24 - 2026-02-15

### Added
- **Suno Song Compliance Checker**: Batch processing, Gemini AI lyrics analysis, selectable content ratings (G to R), and CSV export.

---

## [2.7.50] - 2026-10-24 - 2026-02-14

### Added
- **Initial Launch**: 20+ specialized AI music tools including Suno Shuffler, Lyric Processor, Style Generator, Concept Blender, and Music Theory Wiki.
