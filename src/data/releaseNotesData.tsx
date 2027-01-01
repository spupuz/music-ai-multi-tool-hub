import React from 'react';
import { P, UL, LI, CODE, STRONG, SectionTitle, SubSectionTitle } from '@/components/ReleaseNoteElements';

export interface ReleaseNoteItem {
  version: string;
  content: React.ReactNode;
}

export const releaseNotes: ReleaseNoteItem[] = [
  {
    version: "2.7.82",
    content: (
      <section id="version-2.7.82">
        <SectionTitle>Version 2.7.82 - 2027-01-01</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #200</STRONG>: Add optional <CODE>info</CODE> prop with a keyboard-accessible info tooltip to <CODE>CheckboxField</CODE>, <CODE>SelectField</CODE>, and <CODE>SliderField</CODE> — Tab-focusable trigger (<CODE>tabIndex={0}</CODE>, <CODE>role="button"</CODE>, <CODE>aria-label</CODE>, focus-visible ring) that reveals on focus, matching <CODE>InputField</CODE>/<CODE>TextAreaField</CODE>. Fully backward-compatible.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.81",
    content: (
      <section id="version-2.7.81">
        <SectionTitle>Version 2.7.81 - 2027-01-01</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #199</STRONG>: Stabilize ResizeObserver in useWheelDrawing across spin frames to prevent canvas reset on every animation frame.</LI>
          <LI><STRONG>PR #198</STRONG>: Fix malformed JSX tag in releaseNotesData.tsx breaking TypeScript compilation.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.80",
    content: (
      <section id="version-2.7.80">
        <SectionTitle>Version 2.7.80 - 2026-12-29</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #197</STRONG>: Improve a11y of the audio upload dropzone in LyricsSynchronizer — keyboard (Enter/Space) activation, <CODE>role="button"</CODE>, <CODE>tabIndex</CODE>, and <CODE>aria-label</CODE> for screen-reader access.</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #196</STRONG>: Wrap raw lyrics in a delimited data block in Gemini analysis prompts to mitigate prompt injection from user-supplied lyrics.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.79",
    content: (
      <section id="version-2.7.79">
        <SectionTitle>Version 2.7.79 - 2026-12-21</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #195</STRONG>: Add <CODE>Dockerfile</CODE> and <CODE>.dockerignore</CODE> for self-hosted static deployment of the SPA via nginx, with docs in <CODE>README.md</CODE>.</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #194</STRONG>: Fix duplicate JSX attributes (<CODE>role</CODE>, <CODE>tabIndex</CODE>, <CODE>aria-label</CODE>) on modal dialogs and close buttons introduced in the accessibility pass, restoring TypeScript compilation; improve keyboard/screen-reader access on <CODE>LyricHistoryModal</CODE>, <CODE>SongLifecycleChartModal</CODE>, and <CODE>SunoMusicPlayerTool</CODE> lyrics modal.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.78",
    content: (
      <section id="version-2.7.78">
        <SectionTitle>Version 2.7.78 - 2026-12-15</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #193</STRONG>: Add <CODE>aria-labelledby</CODE> to the ImageUpload crop modal and an <CODE>id</CODE> to its heading so the dialog has an accessible name for screen readers.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.77",
    content: (
      <section id="version-2.7.77">
        <SectionTitle>Version 2.7.77 - 2026-12-11</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #192</STRONG>: Sanitize <CODE>Link</CODE> URLs in the Song Deck Picker custom-format parser via the shared <CODE>sanitizeUrlForHref</CODE> helper, ensuring only safe <CODE>http</CODE>/<CODE>https</CODE> links are rendered as anchors.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.76",
    content: (
      <section id="version-2.7.76">
        <SectionTitle>Version 2.7.76 - 2026-12-09</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #191</STRONG>: Optimize unlogged deck filtering in Song Deck Picker from O(N*M) per recompute to O(N) by precomputing Set lookups for logged cards and grouped songs.</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #190</STRONG>: Add <CODE>aria-label</CODE> attributes to icon-only Lyrics, Metadata, and Share controls in the Suno Music Player for screen-reader accessibility.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.75",
    content: (
      <section id="version-2.7.75">
        <SectionTitle>Version 2.7.75 - 2026-12-04</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #187</STRONG>: Add keyboard accessibility (role, tabIndex, Enter/Space activation, focus-visible rings, aria-labels) to clickable div elements across ChordProgression, CreativeConceptBlender, RandomMusicStyleGenerator, and SparkTune tools.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #189</STRONG>: Replace biased <CODE>sort(Math.random())</CODE> shuffle with Fisher-Yates (<CODE>shuffleArray</CODE>) in <CODE>getRandomElements</CODE> for unbiased random music-style selection.</LI>
          <LI><STRONG>PR #186</STRONG>: Precompute song creation timestamps once per recompute in <CODE>DetailedSongPerformanceTable</CODE> instead of allocating fresh <CODE>Date</CODE> objects for every per-day metric; sort by precomputed <CODE>_createdAtMs</CODE>.</LI>
          <LI><STRONG>PR #185</STRONG>: Reuse <CODE>Uint8Array</CODE> buffers and pre-compute gradient stops in <CODE>AudioVisualizer</CODE> to eliminate per-frame allocation and <CODE>createLinearGradient</CODE> calls at 60fps.</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #188</STRONG>: Fix analytics map choropleth for <CODE>react-simple-maps</CODE> v5 — track hovered geography via state and apply hover fill/stroke/cursor directly instead of tooltip-only styling.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.74",
    content: (
      <section id="version-2.7.74">
        <SectionTitle>Version 2.7.74 - 2026-11-26</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #184</STRONG>: Optimize cache sorting in <CODE>cacheUtils.ts</CODE> — read and parse each localStorage entry once upfront instead of O(n log n) re-reads per comparison, significantly reducing overhead for large caches.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.73",
    content: (
      <section id="version-2.7.73">
        <SectionTitle>Version 2.7.73 - 2026-11-25</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #183</STRONG>: Use <CODE>safeRemoveItem</CODE> instead of raw <CODE>localStorage.removeItem</CODE> in <CODE>cacheUtils.ts</CODE> to avoid throwing in privacy/quota mode.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.72",
    content: (
      <section id="version-2.7.72">
        <SectionTitle>Version 2.7.72 - 2026-11-24</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #182</STRONG>: Fix Riffusion/Flow Music playback: Howler hardcoded <CODE>format: ['mp3']</CODE> but those clips are GCS <CODE>.m4a</CODE>/<CODE>.wav</CODE> files, so direct-stream playback silently failed. Derive format from URL extension.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #181</STRONG>: Convert <CODE>commonGenres</CODE> arrays to <CODE>Set</CODE> for O(1) membership testing in hot paths (<CODE>usePlaylistAnalysis.ts</CODE> filter loops, <CODE>useSunoUserStatsData.ts</CODE> tag-split loops).</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.71",
    content: (
      <section id="version-2.7.71">
        <SectionTitle>Version 2.7.71 - 2026-11-23</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #180</STRONG>: Add dialog semantics, aria-labels, and aria-hidden to Suno player modals and deck card images for improved accessibility.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.70",
    content: (
      <section id="version-2.7.70">
        <SectionTitle>Version 2.7.70 - 2026-11-22</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #179</STRONG>: 🛡️ Sentinel: enforce request body size limit on the actual streamed body, not only the (client-controlled, optional) <CODE>Content-Length</CODE> header, so chunked or misreported large payloads cannot bypass it.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.69",
    content: (
      <section id="version-2.7.69">
        <SectionTitle>Version 2.7.69 - 2026-11-20</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #173</STRONG>: 🛡️ Sentinel: add <CODE>X-Content-Type-Options: nosniff</CODE> to Suno proxy cache/origin responses.</LI>
          <LI><STRONG>PR #174</STRONG>: 🛡️ Sentinel: add <CODE>Vary: Origin</CODE> header to worker CORS responses to prevent cache poisoning across origins.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.68",
    content: (
      <section id="version-2.7.68">
        <SectionTitle>Version 2.7.68 - 2026-11-19</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #172</STRONG>: 🛡️ Sentinel: enforce http/https protocol validation on the <CODE>/proxy/*</CODE> target URL to block non-safe schemes (file://, javascript:, etc.).</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.67",
    content: (
      <section id="version-2.7.67">
        <SectionTitle>Version 2.7.67 - 2026-11-18</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #171</STRONG>: 🛡️ Sentinel: fail closed on missing or weak <CODE>TELEMETRY_SALT</CODE> in telemetry worker (no hardcoded fallback).</LI>
          <LI><STRONG>PR #170</STRONG>: 🛡️ Sentinel: prevent reflected content-type XSS in <CODE>/proxy/*</CODE> route (force <CODE>text/plain</CODE> + <CODE>nosniff</CODE>).</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.66",
    content: (
      <section id="version-2.7.66">
        <SectionTitle>Version 2.7.66 - 2026-11-16</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #168</STRONG>: ⚡ Bolt: hoist syllable-counter constants out of the hot per-word path (adds <CODE>src/utils/lyricUtils.test.ts</CODE>).</LI>
          <LI><STRONG>PR #167</STRONG>: 🔨 Forge: pre-compute version sort keys in ReleaseNotesPage.</LI>
          <LI><STRONG>PR #166</STRONG>: 🎨 Palette: add dialog semantics and Escape handling to selection/history modals.</LI>
          <LI><STRONG>PR #165</STRONG>: 🎨 Palette: make queue song items keyboard-accessible.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.65",
    content: (
      <section id="version-2.7.65">
        <SectionTitle>Version 2.7.65 - 2026-11-14</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #162</STRONG>: 🛡️ Sentinel: Fix compliance CSV export using incorrect rating level and brittle any-cast types</LI>
          <LI><STRONG>PR #163</STRONG>: 🔧 Bolt: Auto-fix: music-ai-multi-tool-hub eviction sort</LI>
          <LI><STRONG>PR #164</STRONG>: 🎨 Palette: Make CheckboxField keyboard accessible</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.64",
    content: (
      <section id="version-2.7.64">
        <SectionTitle>Version 2.7.64 - 2026-11-11</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #160</STRONG>: 🎨 Palette: Make ToggleSwitch controls keyboard operable (role="switch", keyboard handlers, focus styles, accessible labeling).</LI>
          <LI><STRONG>PR #159</STRONG>: 🎨 Palette: Make song table column sorting keyboard accessible (sortable headers rendered as focusable buttons).</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.63",
    content: (
      <section id="version-2.7.63">
        <SectionTitle>Version 2.7.63 - 2026-11-10</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Build/runtime pinning:</STRONG> added <CODE>.node-version</CODE>/<CODE>.nvmrc</CODE> (Node 20.19.0), declared Node engines, and switched Tailwind build to the local <CODE>tailwindcss</CODE> binary (PR #157).</LI>
          <LI><STRONG>Dependencies:</STRONG> upgraded <CODE>react-simple-maps</CODE> to v5 and refreshed the lockfile (PR #157).</LI>
        </UL>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Suno player cache:</STRONG> validate deserialized localStorage song cache before use and discard malformed entries to prevent corrupted/injected cache data from being consumed (PR #157).</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.62",
    content: (
      <section id="version-2.7.62">
        <SectionTitle>Version 2.7.62 - 2026-11-09</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #156</STRONG>: ⚡ Bolt: Optimize tags parsing to use single-pass reduce</LI>
          <LI><STRONG>PR #155</STRONG>: 🛡️ Sentinel: upgrade react-simple-maps to resolve d3-color ReDoS</LI>
          <LI><STRONG>PR #154</STRONG>: 🎨 Palette: [UX improvement]</LI>
          <LI><STRONG>PR #153</STRONG>: 🛡️ Sentinel: bump dependencies to resolve npm audit vulnerabilities</LI>
          <LI><STRONG>PR #152</STRONG>: 🎨 Palette: [UX improvement] Add missing aria-labels to interactive elements</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #151</STRONG>: Remove @google/genai dependency from gemini-worker index.js and update package-lock.json</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.60",
    content: (
      <section id="version-2.7.60">
        <SectionTitle>Version 2.7.60 - 2026-11-05</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #150</STRONG>: Fix XSS bypass in URL sanitization</LI>
          <LI><STRONG>PR #149</STRONG>: Optimize queue ordering array allocations</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.59",
    content: (
      <section id="version-2.7.59">
        <SectionTitle>Version 2.7.59 - 2026-11-05</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #147</STRONG>: Fix inconsistent localStorage access in SongStructureBuilderTool — use safeGetItem/safeSetItem consistently for SSR-safe storage access</LI>
          <LI><STRONG>PR #148</STRONG>: Guard JSON.parse on drag-and-drop payload in SongStructureBuilderTool to prevent crash on malformed data; remove unused dependency</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.58",
    content: (
      <section id="version-2.7.58">
        <SectionTitle>Version 2.7.58 - 2026-11-04</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #146</STRONG>: Make Gemini worker URL configurable in aiAnalysisService and StatsPage</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.57",
    content: (
      <section id="version-2.7.57">
        <SectionTitle>Version 2.7.57 - 2026-11-04</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
      </section>
    )
  },
  {
    version: "2.7.56",
    content: (
      <section id="version-2.7.56">
        <SectionTitle>Version 2.7.56 - 2026-11-04</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #145</STRONG>: Make telemetry worker URL configurable via <CODE>VITE_GEMINI_WORKER_URL</CODE> env var</LI>
          <LI><STRONG>PR #144</STRONG>: ⚡ Bolt: Refactor Array.prototype.reduce to standard for loop for chart optimisations</LI>
          <LI><STRONG>PR #143</STRONG>: Add 30s timeout to audio fetch in BPM Tapper to prevent indefinite hangs</LI>
          <LI><STRONG>PR #142</STRONG>: Improve SparkTune collapsible section accessibility</LI>
          <LI><STRONG>PR #141</STRONG>: 🛡️ Sentinel: make Gemini worker URL configurable via <CODE>VITE_GEMINI_WORKER_URL</CODE> env var with fallback, removing hardcoded proxy endpoint from client bundle</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.54",
    content: (
      <section id="version-2.7.54">
        <SectionTitle>Version 2.7.54 - 2026-11-01</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #139 / #140</STRONG>: 🛡️ Sentinel: close protocol obfuscation bypass in <CODE>sanitizeUrlForHref</CODE> — return the cleaned URL instead of the original un-sanitized input</LI>
        </UL>
        <SubSectionTitle>Security</SubSectionTitle>
      </section>
    )
  },
  {
    version: "2.7.53",
    content: (
      <section id="version-2.7.53">
        <SectionTitle>Version 2.7.53 - 2026-10-29</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #138</STRONG>: 🎨 Palette: [UX improvement] Add accessible form associations to dropdowns in spinner setup</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
      </section>
    )
  },
  {
    version: "2.7.52",
    content: (
      <section id="version-2.7.52">
        <SectionTitle>Version 2.7.52 - 2026-10-24</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #137</STRONG>: 🛡️ Sentinel: [security improvement] Add sandbox attribute to third-party iframes</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
      </section>
    )
  },
  {
    version: "2.7.51",
    content: (
      <section id="version-2.7.51">
        <SectionTitle>Version 2.7.51 - 2026-10-24</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-23</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #134</STRONG>: Optimized <CODE>calculateStandardDeviation</CODE> in <CODE>src/utils/mathUtils.ts</CODE> with standard for loops, consolidating reduce passes and improving accuracy by avoiding catastrophic cancellation.</LI>
          <LI><STRONG>PR #133</STRONG>: Added tooltip explanations for disabled action buttons in <CODE>SunoMusicPlayerTool</CODE> and <CODE>SunoUserStatsTool</CODE> to improve accessibility and UX.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-22</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #132</STRONG>: Made the delete button in <CODE>CreativeConceptBlender</CODE>'s custom-items modal visible on keyboard focus by adding <CODE>focus-visible:opacity-100</CODE>, so keyboard users can see and interact with it without needing a mouse hover.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-20</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #131</STRONG>: Added <CODE>referrerPolicy="no-referrer"</CODE> to all external image elements across 20 components (image uploads, Suno player info boxes, user stats charts, Deck picker, audio tools, and compliance tools) to prevent referrer leakage when loading external images.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-20</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #130</STRONG>: Consolidated <CODE>.filter(Boolean).map()</CODE> into a single-pass <CODE>.reduce()</CODE> in <CODE>CreativeConceptBlender</CODE>'s <CODE>formatConceptForClipboard</CODE>, avoiding the intermediate array allocation when building the concept parts list.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-16</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #129</STRONG>: Build the parallel Chart.js <CODE>labels</CODE> / <CODE>data</CODE> arrays in a single pass with pre-allocated arrays instead of one <CODE>.map()</CODE> traversal per array, in <CODE>StatsPage</CODE> and the <CODE>PlaylistCreationDateChart</CODE>, <CODE>SongTrendChart</CODE>, <CODE>TopCommentedSongsChart</CODE>, and <CODE>TopEngagingSongsChart</CODE> components. <CODE>SongTrendChart</CODE> also folds its <CODE>suggestedMax</CODE> max-scan into that same pass, replacing three <CODE>useMemo</CODE> hooks with one.</LI>
          <LI>Restored explicit <CODE>string[]</CODE> / <CODE>number[]</CODE> annotations on the pre-allocated arrays, so the extracted values stay type-checked instead of degrading to <CODE>any[]</CODE>.</LI>
        </UL>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI>Regression test (<CODE>src/components/sunoUserStats/charts/__tests__/chartArrayExtraction.test.tsx</CODE>) asserting the loop-based extraction produces exactly the same <CODE>labels</CODE> and <CODE>data</CODE> as the previous <CODE>.map()</CODE> implementation, including sort/filter ordering, <CODE>suggestedMax</CODE>, the <CODE>|| 0</CODE> count fallbacks, and the empty-input path. Verified load-bearing: it fails on an off-by-one loop, a swapped label/value assignment, and an incorrect <CODE>suggestedMax</CODE> scan.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-15</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Analytics tool crash</STRONG>: <CODE>StatsPage</CODE> violated the Rules of Hooks by placing its <CODE>useMemo</CODE> calls after the <CODE>loading</CODE> / <CODE>error</CODE> / <CODE>!stats</CODE> early returns. The hook count changed between the loading render and the data render, so React threw error #310 ("Rendered more hooks than during the previous render") and the whole Analytics tool failed to load. All hooks now run before any early return, with null-safe inputs.</LI>
          <LI>Added a regression test (<CODE>src/pages/__tests__/StatsPage.test.tsx</CODE>) covering the loading-to-success and loading-to-error transitions so the hook-ordering regression cannot silently return.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-15</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #128</STRONG>: Pre-allocate chart color arrays in charts for better performance</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-15</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #127</STRONG>: Add aria-labels to hidden file inputs for better accessibility across <CODE>BPMTapperTool</CODE>, <CODE>LyricsSynchronizerTool</CODE>, <CODE>RandomMusicStyleGenerator</CODE>, <CODE>SunoMusicPlayerTool</CODE>, <CODE>SunoSongComplianceTool</CODE>, and <CODE>SunoUserStatsTool</CODE></LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-13</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #125</STRONG>: Add explanatory tooltips to disabled buttons across <CODE>LyricsSynchronizerTool</CODE>, <CODE>SongStructureBuilderTool</CODE>, <CODE>SunoCommunitySpinnerTool</CODE>, <CODE>SunoMusicPlayerTool</CODE>, and <CODE>SunoSongComplianceTool</CODE>, so the reason a control is unavailable is surfaced instead of leaving a silently inert button.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-13</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #124</STRONG>: Add focus states to collapsible sections in Palette</LI>
          <LI><STRONG>PR #123</STRONG>: Optimize chart parallel array generation in Bolt</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-09</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>PR #122</STRONG>: Add aria-labels to hidden file inputs for better accessibility</LI>
          <LI><STRONG>PR #121</STRONG>: Replace multiple .map calls with single-pass loops in charts for performance</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-06</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Add referrerPolicy to external images (Sentinel, PR #120)</STRONG>: Added <CODE>referrerPolicy="no-referrer"</CODE> to Buy Me A Coffee images in <CODE>Sidebar.tsx</CODE> and <CODE>AboutPage.tsx</CODE> to prevent referrer leakage to external CDN domains.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-06</SectionTitle>
        <SubSectionTitle>Accessibility</SubSectionTitle>
        <UL>
          <LI><STRONG>Make hover-only UI controls keyboard accessible (Palette, PR #119)</STRONG>: Added <CODE>focus-within:opacity-100</CODE> to hover-only control containers in <CODE>CreativeConceptBlender</CODE>, <CODE>LyricProcessorTool</CODE>, <CODE>LyricsSynchronizerTool</CODE>, and <CODE>SunoMusicPlayerTool</CODE> so keyboard users can reach inline action buttons without mouse hover.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-06</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Performance: Replace chained filter+map with single-pass reduce (Bolt, PR #118)</STRONG>: Consolidated <CODE>.filter(Boolean).map(...)</CODE> into <CODE>.reduce(...)</CODE> in <CODE>useRandomMusicStyle.ts</CODE> across three call sites (style summary, pipe-delimited tags, and copyable tags with bracket removal), eliminating intermediate array allocations.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-05</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Improve BPMTapperTool performance (Bolt, PR #116)</STRONG>: Consolidated the <CODE>map</CODE> + <CODE>reduce</CODE> into a single <CODE>for</CODE> loop to avoid O(N) array allocation when computing standard deviation of tap intervals.</LI>
        </UL>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Add Content Security Policy header (Sentinel, PR #115)</STRONG>: Added a <CODE>Content-Security-Policy</CODE> header to <CODE>public/_headers</CODE> to mitigate XSS and data injection attacks.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-04</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Focus states on modal close buttons (Palette, PR #114)</STRONG>: The close buttons in <CODE>KeyboardShortcutsModal</CODE> and <CODE>SongLifecycleChartModal</CODE> now carry <CODE>outline-none focus-visible:ring-2 focus-visible:ring-emerald-500</CODE>, making dismiss controls reachable and clearly highlighted for keyboard users.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-04</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Fixed XSS bypass in URL sanitization (Sentinel, PR #112)</STRONG>: The <CODE>sanitizeUrlForHref</CODE> utility now strips control characters and whitespace before parsing URLs to prevent protocol obfuscation attacks that could bypass the safe-protocol filter.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Optimized rank computation in song deck picker (Bolt, PR #111)</STRONG>: The <CODE>useSongDeckPickerLogic</CODE> hook now derives the maximum rank of unrevealed cards in a single pass instead of filtering + mapping + spreading, preventing call stack overflow on decks with many cards.</LI>
          <LI><STRONG>Eliminated Math.max spread calls in chart scaling (Bolt, PR #113)</STRONG>: Replaced 18 <CODE>Math.max(...spread)</CODE> calls with <CODE>.reduce()</CODE> in Suno User Stats charts (<CODE>CommentCountDistributionChart</CODE>, <CODE>DailySongCreationChart</CODE>, <CODE>GenreUsageChart</CODE>, <CODE>GenreVotesChart</CODE>, <CODE>PlayCountDistributionChart</CODE>, <CODE>PlaylistCreationDateChart</CODE>, <CODE>SongTrendChart</CODE>, <CODE>SongsByDayOfWeekChart</CODE>, <CODE>SongsByHourOfDayChart</CODE>, <CODE>TagUsageChart</CODE>, <CODE>TagVotesChart</CODE>, <CODE>TopCommentedSongsChart</CODE>, <CODE>TopEngagingSongsChart</CODE>, <CODE>TopSongsByCommentRateChart</CODE>, <CODE>TopSongsChart</CODE>, <CODE>UpvoteCountDistributionChart</CODE>). This eliminates <CODE>RangeError: Maximum call stack size exceeded</CODE> crashes on large datasets and improves performance.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-02</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Accessibility tooltips on disabled controls (Palette, PR #110)</STRONG>: The <CODE>ChordProgressionTool</CODE> now displays context-aware <CODE>title</CODE> tooltips on disabled select menus and buttons to explain why controls are unavailable (e.g., "Cannot change root note while recording"). The <CODE>Select</CODE> component now accepts a <CODE>title</CODE> prop for consistent tooltip delivery.</LI>
          <LI><STRONG>Keyboard-accessible wheel spinner (Palette, PR #110)</STRONG>: The <CODE>SunoCommunitySpinnerTool</CODE> wheel canvas is now keyboard-focusable (<CODE>tabIndex={0}</CODE>), announces its purpose via <CODE>aria-label</CODE>, and triggers the spin action on <CODE>Enter</CODE> or <CODE>Space</CODE> key press. The focus ring appears via <CODE>focus-visible:ring-2 focus-visible:ring-emerald-500</CODE>.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-02</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Single-pass min/max computation in Suno User Stats trend charts (Bolt, PR #109)</STRONG>: <CODE>UpvotesTrendChart</CODE>, <CODE>CommentsTrendChart</CODE>, <CODE>PlaysTrendChart</CODE>, and <CODE>FollowersTrendChart</CODE> now build their <CODE>values</CODE>/<CODE>labels</CODE> arrays and derive <CODE>minVal</CODE>/<CODE>maxVal</CODE> in one <CODE>for</CODE> loop instead of four separate traversals. This removes two redundant O(N) passes and intermediate allocations, and eliminates the <CODE>RangeError: Maximum call stack size exceeded</CODE> crash that the <CODE>Math.min(...values)</CODE> / <CODE>Math.max(...values)</CODE> spread calls could trigger on very large historical datasets.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-10-01</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Prevented error message leakage in the Cloudflare Worker (Sentinel, PRs #97, #98, #100, #103, #105)</STRONG>: The proxy endpoints no longer return raw <CODE>err.message</CODE> values in 500/502 responses. The Suno proxy, generic CORS proxy, and Gemini handler now log the original error via <CODE>console.error</CODE> for debugging and respond with generic messages such as <CODE>An internal error occurred</CODE>, closing a defense-in-depth gap that could expose internal paths, dependencies, and upstream configuration.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Keyboard-accessible tooltips (Palette, PRs #96, #99)</STRONG>: <CODE>InfoIcon</CODE> tooltips in the Lyric Processor, Song Compliance, TextArea, and Suno User Stats tools are now reachable by keyboard — triggers receive <CODE>tabIndex={0}</CODE>, <CODE>role="button"</CODE>, an <CODE>aria-label</CODE>, and a <CODE>focus-visible</CODE> ring, and the tooltip reveals on <CODE>group-focus</CODE> / <CODE>group-focus-within</CODE>.</LI>
          <LI><STRONG>Hover-only controls visible on keyboard focus (Palette, PR #96)</STRONG>: The lyric reorder/insert controls in the Song Structure Builder and the queue remove button in the Music Player now pair <CODE>group-hover:opacity-100</CODE> with <CODE>focus-within:opacity-100</CODE> / <CODE>focus:opacity-100</CODE>, so they no longer disappear for keyboard users.</LI>
          <LI><STRONG>Single-pass chart scale computation (Bolt, PRs #101, #102, #106)</STRONG>: <CODE>PlaysCommentsScatterPlot</CODE> and <CODE>PlaysUpvotesScatterPlot</CODE> now derive <CODE>maxPlays</CODE> inside the same <CODE>useMemo</CODE> pass that maps the dataset, removing an intermediate array allocation and avoiding <CODE>Maximum call stack size exceeded</CODE> crashes on large result sets. <CODE>StatsPage</CODE> computes <CODE>maxVisitors</CODE> with <CODE>reduce</CODE> for the same reason.</LI>
          <LI><STRONG>Consolidated redundant reduce loops (Bolt, PR #104)</STRONG>: Playlist analysis, 30-day stats aggregation, and <CODE>fetchSunoPlaylistById</CODE> now accumulate plays, upvotes, and comments in a single O(N) loop instead of three separate passes.</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Local agent notes excluded from the repository</STRONG>: Merged branches reintroduced <CODE>.jules/</CODE> and <CODE>.Jules/</CODE> documentation files that had previously been removed as accidental. They are now git-ignored so they stay local.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-25</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Hardened proxy secret comparison</STRONG>: Updated the Worker's <CODE>timingSafeEqual</CODE> implementation to compare across the maximum input length without an early length-mismatch return, while enforcing a 512-character limit to reduce timing leaks and prevent excessive comparison work.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Stats page interaction performance</STRONG>: Memoized country mapping, map data, maximum visitor calculations, the color scale, and Chart.js timeline configuration so map hover updates no longer repeat expensive transformations.</LI>
          <LI><STRONG>Project metadata cleanup</STRONG>: Removed accidentally tracked <CODE>.Jules/</CODE> notes and their date-rewrite helper from the release branch.</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Color picker accessibility</STRONG>: Added descriptive <CODE>aria-label</CODE> values to color inputs in the Song Cover Art and Suno Community Spinner tools so screen readers announce each control's purpose.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-24</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Prevent timing attacks and information leakage in API proxy (Sentinel)</STRONG>: Removed timing-sensitive comparisons in the proxy layer to prevent information-leakage via timing side-channels.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Performance table memoization fix</STRONG>: Removed pre-computed lowercased helper properties from DetailedSongPerformanceTable; search/filter now uses inline toLowerCase() to avoid stale cached state.</LI>
          <LI><STRONG>Custom Select cleanup</STRONG>: Removed the ariaLabel prop and associated aria-label attribute from the shared Select component.</LI>
          <LI><STRONG>Cleaned project notes</STRONG>: Removed .jules/ documentation files that were accidentally tracked.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-24</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Song performance table search speed</STRONG>: <CODE>DetailedSongPerformanceTable.tsx</CODE> now pre-computes lowercased search variants (<CODE>title</CODE>, <CODE>display_name</CODE>, <CODE>handle</CODE>, <CODE>tags</CODE>) once inside the memoized data-enhancement pass, replacing repeated <CODE>.toLowerCase()</CODE> calls during filtering and sorting with O(1) property access.</LI>
          <LI><STRONG>Custom Select accessibility</STRONG>: The shared <CODE>Select</CODE> component trigger now accepts an <CODE>aria-label</CODE> prop and falls back to the component's <CODE>label</CODE>/<CODE>placeholder</CODE> props to guarantee an accessible name on the listbox trigger.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-23</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>About page performance</STRONG>: <CODE>AboutPage.tsx</CODE> now memoizes the category-based tool grouping with <CODE>useMemo</CODE>, preventing redundant <CODE>reduce</CODE> work on every re-render and matching the existing <CODE>Sidebar.tsx</CODE> pattern.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-23</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Worker rate-limit sliding window fix (stats/telemetry endpoints)</STRONG>: Extended the HIGH-priority sliding-window fix from v2.7.21 to the rate-limit checks on <CODE>/stats</CODE> and <CODE>/telemetry</CODE> endpoints. Both now use the <CODE>getRateLimitState</CODE> helper to enforce proper time-window semantics instead of relying on KV TTL extension (preventing slow-drip attack lockouts).</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Timeline lyric reorder button tooltips</STRONG>: The move-up/move-down buttons for timeline lyrics in <CODE>SongStructureBuilder</CODE> now show context-aware tooltips when disabled (Cannot move up: Already at the top / Cannot move down: Already at the bottom), improving accessibility and UX.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-22</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>File upload keyboard focus rings</STRONG>: The custom file upload dropzones in <CODE>BPMTapperTool</CODE> and <CODE>LyricsSynchronizerTool</CODE> now show a visible emerald focus ring on the parent container when the hidden file input receives focus, fixing WCAG focus visibility for sighted keyboard users without breaking native file input semantics or drag-and-drop.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-22</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Exposed proxy auth token removed (CRITICAL)</STRONG>: The frontend bundle no longer reads <CODE>VITE_PROXY_AUTH_TOKEN</CODE> or sends an <CODE>X-Proxy-Auth</CODE> header. The insecure local <CODE>/proxy/</CODE> CORS proxy route was removed from <CODE>riffusionService.ts</CODE>, so the secret can no longer be baked into the static bundle. The Cloudflare Worker now exposes a secured <CODE>/proxy/*</CODE> endpoint (rate-limited, host-allowlisted, <CODE>X-Proxy-Auth</CODE> gated) for Flow Music/Riffusion domains.</LI>
          <LI><STRONG>Resource directory href XSS (HIGH)</STRONG>: <CODE>LocalMusicResourceDirectoryTool.tsx</CODE> now wraps each resource link URL in <CODE>sanitizeUrlForHref</CODE>, blocking <CODE>javascript:</CODE> / <CODE>data:</CODE> URI injection when binding <CODE>href</CODE> in JSX.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Riffusion CORS proxy list</STRONG>: Removed the dead local <CODE>/proxy/</CODE> entry and the token plumbing from <CODE>riffusionService.ts</CODE>; flow/riffusion fetches rely on the remaining public CORS proxies.</LI>
          <LI><STRONG>Song trend chart performance</STRONG>: <CODE>SongTrendChart.tsx</CODE> now memoizes the suggested Y-axis maximum computation with a <CODE>useMemo</CODE> that depends on the memoized chart data, preventing redundant <CODE>Math.max</CODE> array iterations on every render/resize.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-21</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Followers chart performance</STRONG>: The <CODE>FollowersTrendChart</CODE> component now memoizes its data transformations (value/label arrays and Y-axis padding calculation) with <CODE>useMemo</CODE>, avoiding redundant re-mapping on every render before the Chart.js redraw.</LI>
          <LI><STRONG>Structure palette accessibility</STRONG>: The SongStructureBuilder color picker input now carries a descriptive <CODE>aria-label</CODE> for screen readers.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-21</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Worker rate-limit sliding window fix (HIGH)</STRONG>: <CODE>gemini-worker/index.js</CODE> now stores an <CODE>attempts</CODE> + <CODE>windowStart</CODE> state object in KV and enforces the window in application code instead of relying on per-write <CODE>expirationTtl</CODE>. Previously every increment extended the KV TTL from the current time, so slow continuous requests could trigger permanent 429 lockouts on <CODE>/suno</CODE>, <CODE>/verify-password</CODE>, and Gemini endpoints (with legacy numeric counters still read for backward compatibility).</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Chart memoization</STRONG>: <CODE>useMemo</CODE> now caches array/object data transformations in 10 SunoUserStats chart components (PlaylistCreationDate, SongLifecycle, SongTrend, TopCommented/TopEngaging, Plays/Upvotes distributions, scatter plots) — preventing redundant re-mapping on every render before Chart.js updates.</LI>
          <LI><STRONG>Deck settings accessibility</STRONG>: All six native color picker inputs in <CODE>DeckSettings.tsx</CODE> now carry descriptive <CODE>aria-label</CODE>s for screen readers.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-20</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Worker rate limiting</STRONG>: The <CODE>/stats</CODE> and <CODE>/telemetry</CODE> endpoints in <CODE>gemini-worker/index.js</CODE> now enforce IP-based rate limits via TTL-bound <CODE>STATS_KV</CODE> entries (30 req/min for <CODE>/stats</CODE>, 120 req/min for <CODE>/telemetry</CODE>), returning <CODE>429</CODE> with <CODE>Retry-After</CODE> to prevent KV quota exhaustion (Denial-of-Wallet) and telemetry spam.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Loop-invariant optimizations</STRONG>: Redundant <CODE>toLowerCase()</CODE> calls were hoisted out of <CODE>some()</CODE>/<CODE>filter()</CODE> loops in <CODE>useDeckPersistence</CODE>, <CODE>useSunoDataManagement</CODE>, and <CODE>useRandomMusicStyle</CODE> — eliminating O(N) repeated string allocations during duplicate-name checks.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-18</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>UserStats & Player href XSS</STRONG>: External <CODE>suno_song_url</CODE> and <CODE>suno_creator_url</CODE> values in <CODE>DetailedSongPerformanceTable</CODE>, <CODE>UserProfileCard</CODE>, the <CODE>TopEngagingSongs</CODE>/<CODE>TopSongs</CODE>/<CODE>TopCommentedSongs</CODE>/<CODE>TopSongsByCommentRate</CODE>/<CODE>SongTrend</CODE> charts, and <CODE>SunoMusicPlayerTool</CODE> are now passed through <CODE>sanitizeUrlForHref</CODE> — preventing <CODE>javascript:</CODE>/<CODE>data:</CODE> URI injection when links are rendered in <CODE>href</CODE> attributes.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>SunoUserStats trend charts</STRONG>: <CODE>CommentsTrendChart</CODE>, <CODE>PlaysTrendChart</CODE>, and <CODE>UpvotesTrendChart</CODE> now memoize their data transformations with <CODE>useMemo</CODE> before being passed to Chart.js — preventing redundant recalculations on every render; <CODE>DailySongCreationChart</CODE> does the same for its time-mapping of date points.</LI>
          <LI><STRONG>InputField tooltips</STRONG>: The info-tooltip icon in <CODE>InputField.tsx</CODE> is now keyboard accessible — the trigger carries <CODE>tabIndex={0}</CODE>, <CODE>role="button"</CODE>, and an <CODE>aria-label</CODE>, with the tooltip shown via <CODE>group-focus:opacity-100</CODE> alongside <CODE>group-hover</CODE>.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-17</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Suno href XSS</STRONG>: External <CODE>suno_playlist_url</CODE>, <CODE>suno_creator_url</CODE>, and <CODE>suno_song_url</CODE> values in <CODE>InfoBoxes.tsx</CODE> and <CODE>SunoSongComplianceTool.tsx</CODE> are now passed through <CODE>sanitizeUrlForHref</CODE>, which enforces a strict <CODE>http:</CODE>/<CODE>https:</CODE>/<CODE>mailto:</CODE> protocol whitelist — preventing <CODE>javascript:</CODE>/<CODE>data:</CODE> URI injection when links are rendered in <CODE>href</CODE> attributes.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-17</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Stats Tables</STRONG>: The inline <CODE>SortArrow</CODE> sort-indicator component was extracted to module scope and wrapped in <CODE>React.memo</CODE> across <CODE>DetailedSongPerformanceTable</CODE>, <CODE>TagGenrePerformanceTables</CODE>, and <CODE>TagPairPerformanceTable</CODE> — fixing the inline-component anti-pattern that caused full unmount/remount churn on every parent render.</LI>
          <LI><STRONG>TopEngagingSongsChart / TopSongsByCommentRateChart</STRONG>: Chart.js instances now mutate their data and options in place and call <CODE>update('none')</CODE> instead of destroying and recreating the canvas on each update — eliminating chart flicker and wasted CPU cycles; cleanup moved to component unmount only.</LI>
          <LI><STRONG>SongCoverArt (PresetModals) / SongDeckPicker (DeckFocusView, DeckLog, DeckView)</STRONG>: Disabled buttons now display <CODE>title</CODE> tooltips explaining exactly why they are blocked (no presets to export, max logged songs reached, no logged songs to move, reveal pool exhausted, or deck limits exceeded).</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-15</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>SongDeckPicker XSS</STRONG>: User-provided URLs (imported CSV cards, deck log links) are now passed through <CODE>sanitizeUrlForHref</CODE>, which enforces a strict <CODE>http:</CODE>/<CODE>https:</CODE>/<CODE>mailto:</CODE> protocol whitelist — preventing <CODE>javascript:</CODE>/<CODE>data:</CODE> URI injection when links are rendered in <CODE>href</CODE> attributes.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>RandomMusicStyleGenerator</STRONG>: <CODE>RenderSavedItemActions</CODE> was extracted from the parent render body to module scope and wrapped in <CODE>React.memo</CODE> (along with the main component) — fixing the inline-component anti-pattern that caused full unmount/remount churn on every parent render.</LI>
          <LI><STRONG>SongDeckPicker (DeckControls)</STRONG>: Disabled "Build Deck" and "Apply Bonuses" buttons now display <CODE>title</CODE> tooltips explaining exactly why they are blocked (random pick in progress or missing bonus artists).</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-14</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>SongStructureBuilder CSV Export</STRONG>: <CODE>escapeCsvField</CODE> now sanitizes CSV fields starting with <CODE>=</CODE>, <CODE>+</CODE>, <CODE>-</CODE>, or <CODE>@</CODE> by prepending a single quote — preventing CSV Formula (Macro) Injection when exported files are opened in spreadsheet software like Excel or Google Sheets.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-14</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>BPMTapperTool / LyricProcessorTool</STRONG>: Disabled tool buttons now display dynamic <CODE>title</CODE> tooltips explaining exactly why they are blocked (missing input or operation in progress).</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-14</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Secondary Charts</STRONG>: Secondary distribution and trend charts (<CODE>CommentCountDistribution</CODE>, <CODE>PlayCountDistribution</CODE>, <CODE>UpvoteCountDistribution</CODE>, <CODE>PlaylistCreationDate</CODE>, <CODE>TopCommentedSongs</CODE>, <CODE>SongTrend</CODE>, and <CODE>SongLifecycleChartModal</CODE>) now mutate their Chart.js data/options in place and call <CODE>update('none')</CODE> instead of destroying and recreating the canvas on every update — eliminating chart flicker and wasted CPU cycles; cleanup moved to component unmount only.</LI>
          <LI><STRONG>DetailedSongPerformanceTable</STRONG>: Table filtering now hoists invariant calculations (<CODE>toLowerCase()</CODE>, <CODE>parseInt()</CODE>) out of the <CODE>.filter()</CODE> loop instead of recomputing them per song — reducing redundant work for large song lists.</LI>
          <LI><STRONG>MP3CutterTool</STRONG>: "Play Selection" and "Crop & Download" buttons now display dynamic <CODE>title</CODE> tooltips explaining exactly why they are disabled (no valid time range, waveform not ready, or selection over the 50% legal limit).</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-11</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Scatter Plots (Plays vs Comments / Plays vs Upvotes)</STRONG>: Chart.js instances now mutate data in-place and call <CODE>update('none')</CODE> instead of destroying and recreating the canvas on every render/resize — eliminating chart flicker and wasted CPU cycles; cleanup moved to component unmount only.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-10</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>ID Generation</STRONG>: Unique identifiers across <CODE>SongDeckPicker</CODE> (external source cards, deck themes, song groups), <CODE>useSunoDataManagement</CODE> saved playlists, <CODE>RandomMusicStyleGenerator</CODE>, <CODE>CreativeConceptBlender</CODE>, <CODE>ChordProgressionTool</CODE>, <CODE>SongCoverArtTool</CODE>, <CODE>SongStructureBuilderTool</CODE>, <CODE>SparkTuneTool</CODE>, and <CODE>SunoCommunitySpinnerTool</CODE> now use <CODE>crypto.randomUUID()</CODE> instead of <CODE>Date.now()</CODE>-derived values — eliminating predictable, collision-prone IDs.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>SunoMusicPlayer / SongDeckPicker / SunoUserStats</STRONG>: Buttons that are conditionally disabled (empty queue CSV export, no saved themes to load, no user data to update/clear) now display explanatory <CODE>title</CODE> tooltips indicating why the action is blocked.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-10</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Suno Queue</STRONG>: Search filtering in <CODE>useSunoQueue</CODE> now lowercases the filter query once before applying it inside the <CODE>.filter()</CODE> loop instead of recomputing <CODE>.toLowerCase()</CODE> up to four times per song for each render — reducing redundant string calculations in the audio queue.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-09</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>LyricProcessorTool</STRONG>: Formatting toolbar buttons (UPPERCASE / lowercase / Title Case) now have descriptive <CODE>aria-label</CODE>s so screen readers announce their action clearly.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-09</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>TopSongsChart</STRONG>: Chart.js instance now mutates data in-place and calls <CODE>update('none')</CODE> instead of destroying and recreating the canvas on every render/resize — eliminating chart flicker and wasted work; cleanup moved to component unmount only. Chart data and labels memoized to prevent unnecessary re-allocation.</LI>
        </UL>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>CSV Export</STRONG>: Fields exported via <CODE>src/services/csvExportService.ts</CODE> that begin with <CODE>=</CODE>, <CODE>+</CODE>, <CODE>-</CODE>, or <CODE>@</CODE> are now escaped with a leading single quote — preventing CSV Formula Injection (macro injection) when imported into spreadsheet applications like Excel or Google Sheets.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-08</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>SongsByHourOfDayChart</STRONG>: Chart.js instance now mutates data in-place and calls <CODE>update('none')</CODE> instead of destroying and recreating the canvas on every resize/render — eliminating UI lag and canvas flashing; cleanup moved to component unmount only. <CODE>hoursOfDay</CODE> array memoized to prevent re-allocation.</LI>
        </UL>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>SongDeckPicker</STRONG>: <CODE>Link</CODE> values imported via "Copy & Paste Key-Value" are now validated against <CODE>http:</CODE>/<CODE>https:</CODE> protocols before being bound to <CODE>href</CODE> — preventing an XSS vector where a <CODE>javascript:</CODE> URI could execute arbitrary code when a user clicked the link.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-08</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Palette Preset Modals</STRONG>: The custom file upload trigger now uses a <CODE>label</CODE> wrapper with <CODE>tabIndex</CODE>, <CODE>role="button"</CODE>, and space/enter key handlers around a hidden file <CODE>input</CODE> — making it truly keyboard and screen-reader accessible instead of a visually-hidden absolute input.</LI>
          <LI><STRONG>Palette Preset Modals</STRONG>: The delete preset button's <CODE>aria-label</CODE> now includes the preset name (e.g. "Delete preset: myPreset") so screen readers convey which preset will be deleted.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-08</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>GenreVotesChart / TagUsageChart / TagVotesChart</STRONG>: Chart.js instances now mutate data in-place instead of destroying and recreating on every render/resize — preventing chart flicker and wasted work when the sidebar collapses; cleanup moved to component unmount only.</LI>
          <LI><STRONG>SongsByDayOfWeekChart</STRONG>: Same Chart.js in-place update optimization; daysOfWeek array memoized to prevent unnecessary re-allocations.</LI>
        </UL>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Suno API proxy</STRONG>: added per-IP rate limiting (60 requests/60s) on the unauthenticated Suno proxy endpoint to prevent denial-of-wallet and quota exhaustion.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-06</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>BPM Tapper</STRONG>: the BPM Tools tabs now use proper WAI-ARIA <CODE>tablist</CODE>/<CODE>tab</CODE>/<CODE>tabpanel</CODE> semantics, and the TAP, Reset Stream, and Load buttons have accessible labels.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>DailySongCreationChart</STRONG>: Chart.js instance now updates its dataset and options in place (with <CODE>update('none')</CODE>) instead of destroying and recreating on every render/resize — preventing chart flicker and wasted work when the sidebar collapses; cleanup moved to component unmount only.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-04</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>GenreUsageChart</STRONG>: Chart.js instances now mutate data in-place instead of destroying and recreating on every render/resize; chart cleanup moved to component unmount only.</LI>
        </UL>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Gemini proxy</STRONG>: added per-IP rate limiting (10 requests/60s) on the unauthenticated Gemini API proxy endpoint to prevent denial-of-wallet and resource exhaustion.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-04</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Spinner Wheel export</STRONG>: Download button is now disabled when configuration is empty, with a tooltip explaining why.</LI>
          <LI><STRONG>Suno User Stats</STRONG>: Inspect button in the Detailed Song Performance table now includes an <CODE>aria-label</CODE> for screen readers.</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI>Accessibility improvement for the song analysis action button.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-04</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Unified design system</STRONG>: the two UI modes (Architect/Classic) are merged into a single clean style; the mode toggle in the header is removed and only light/dark theme remains. The theme tokens are centralized in <CODE>index.css</CODE>.</LI>
          <LI><STRONG>Legibility</STRONG>: micro-label font sizes bumped and letter-spacing tightened app-wide (centralized overrides), so labels are readable without touching every component.</LI>
          <LI><STRONG>Theme-aware colors</STRONG>: all tools now use light/dark-correct text, borders, and panels — no more white-on-white or translucent-white elements that were invisible in light mode.</LI>
          <LI><STRONG>Clearer vocabulary</STRONG>: replaced the sci-fi "architect" jargon in Suno User Stats (Affinity→Upvotes, Flux→Plays, Echoes→Comments, Genesis→Created, Span→Duration, Signals→Songs, Observers→Followers, Ops→Actions, etc.) and across other tools (Neural FX→Effects, Live Signal→Live, Advanced Neural Mapping→Advanced Options, ...).</LI>
          <LI><STRONG>Tool names</STRONG>: renamed to clearer names — Style Architect→Random Music Style, Magic Spin→Community Spinner, Resource Nexus→Resource Directory; "Vault"/"Chrono Vault" sections renamed to Favorites/History/Saved.</LI>
          <LI><STRONG>SparkTune</STRONG>: challenge templates and form labels rewritten in plain language (no more "synchronize our networks", "Arsenal Gear", "Extraction Deadline", ...).</LI>
          <LI><STRONG>Suno User Stats tables</STRONG>: standardized readable font sizes and theme-aware headers/rows across Cohort, Tag Correlation, Duration, Tag, Genre, and Detailed Song Performance tables; SVG sort indicators replace emoji arrows.</LI>
          <LI><STRONG>Charts</STRONG>: lighter card background and softer grid lines in light mode (grid/axis slightly darkened for clarity); chart cards are now theme-aware.</LI>
          <LI><STRONG>Cleaner shell</STRONG>: removed decorative background orbs/aurora and gradient text effects; simplified header, sidebar, and footer typography.</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI>White-on-white and low-contrast text/panels in light mode across all tools.</LI>
          <LI>Sidebar items now truly left-align (Tailwind <CODE>justify-center</CODE>/<CODE>justify-start</CODE> conflict).</LI>
          <LI>"About This Hub" now uses the full browser width instead of a narrow centered column.</LI>
          <LI>Profile stats (Songs/Followers/Plays/Upvotes/Comments) displayed with larger, readable labels and values.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-03</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Lyrics Synchronizer</STRONG>: the "SYNC VECTOR" button now actually marks the next unsynced line (it had no click handler), and the spacebar shortcut works whenever an audio file is loaded (it previously required the audio to be playing). Space no longer misfires when a button is focused — it activates the focused button natively.</LI>
          <LI><STRONG>Select dropdown (Song Deck Picker / shared)</STRONG>: the Picker Mode dropdown menu background is now near-opaque instead of transparent, with legible hover/selected option states in both light and dark mode.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-03</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>File uploads no longer erase metadata</STRONG> in the analysis tools (Lyrics Synchronizer, MP3 Cutter, BPM Tapper): uploading an MP3 now keeps the title/artist/cover already fetched from a Suno/Riffusion URL or typed by the user (the filename is only used as a title fallback). MP3 Cutter additionally now resolves Suno URLs and fills in the song metadata, matching the other tools, while still requiring a manual MP3 upload for the audio (TOS compliance).</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-03</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Lyrics Synchronizer</STRONG>: loading a Suno URL now fetches and fills the song metadata (title, artist, cover art, and lyrics when the prompt looks like lyrics) while still requiring a manual MP3 upload for the audio (TOS compliance) — and it no longer wipes an MP3 that was already uploaded, so you can combine "upload MP3 + fetch the rest from the Suno URL".</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-03</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>localStorage quota self-healing</STRONG>: <CODE>safeStorage</CODE> now evicts the largest regenerable caches (<CODE>sunoMusicPlayer_user_</CODE>/<CODE>playlist_</CODE> dumps, <CODE>sunoUserStats_</CODE> snapshots, song info caches) and transient logs before failing, so the app no longer spams "quota has been exceeded" errors or drops the last-session / user-cache persistence when storage fills up.</LI>
          <LI><STRONG>Suno "forbidden" media placeholder</STRONG>: clips whose <CODE>audio_url</CODE>/<CODE>video_url</CODE> are Suno's <CODE>.../api/forbidden</CODE> placeholder are now sanitized before caching, so the placeholder never leaks into localStorage or triggers blocked cross-origin requests.</LI>
          <LI><STRONG>Daily active ping robustness</STRONG>: a corrupted <CODE>myVisitsLog</CODE> JSON no longer throws on startup.</LI>
          <LI><STRONG>Broken release-notes build</STRONG>: <CODE>sync-release-notes.js</CODE> no longer injects markdown template comments/headings into <CODE>releaseNotesData.tsx</CODE>, and the polluted <CODE>CHANGELOG.md</CODE> (v2.6.23 bullets duplicated across older sections) was cleaned up so <CODE>npm run build</CODE> succeeds.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-03</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Suno TOS compliance</STRONG>: Tutti gli strumenti ora mostrano errore immediato per URL Suno senza caricare CDN audio; player musica usa iframe embed ufficiale; tool di analisi (MP3 Cutter, BPM Tapper, Lyrics Sync) richiedono upload manuale MP3.</LI>
          <LI><STRONG>safeStorage.ts</STRONG>: nuovo modulo auto-guarigione localStorage quota che si autopulisce quando lo storage è pieno.</LI>
          <LI><STRONG>Sidebar</STRONG>: voci menu allineate a sinistra con indent per ogni voce.</LI>
          <LI><STRONG>Footer</STRONG>: rimosso @flickerlog, visualizza solo @spupuz.</LI>
          <LI><STRONG>SongDeckPicker</STRONG>: anteprima iframe Suno embed al posto di audio CDN per le card classifica.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-03</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Prevent chart recreation on resize/updates in Suno User Stats</STRONG>: <CODE>CommentsTrendChart</CODE>, <CODE>FollowersTrendChart</CODE>, <CODE>PlaysTrendChart</CODE>, and <CODE>UpvotesTrendChart</CODE> now reuse their existing Chart.js instance (updating labels, dataset, and options in place via <CODE>update('none')</CODE>) instead of destroying and recreating the chart on every <CODE>screenWidth</CODE> change or data update, reducing jank and CPU churn during window resizes.</LI>
        </UL>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Added rate limiting to the <CODE>/verify-password</CODE> endpoint</STRONG>: the Worker now enforces a 5-attempt cap (per client IP) over a 300-second window using the existing <CODE>STATS_KV</CODE> store, returning HTTP 429 with a <CODE>Retry-After</CODE> header once the threshold is hit, to prevent brute-force discovery of the shared committee password.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-02</SectionTitle>
        <SubSectionTitle>Accessibility</SubSectionTitle>
        <UL>
          <LI><STRONG>Made drag-and-drop file upload zones keyboard accessible</STRONG>: <CODE>ImageUpload.tsx</CODE> and the Song Structure Builder import zone (<CODE>ImportExportModal.tsx</CODE>) now expose <CODE>role="button"</CODE>, <CODE>tabIndex={0}</CODE>, <CODE>onKeyDown</CODE> handlers (Enter/Space) that trigger the file picker, and visible focus rings — so keyboard and screen-reader users can activate uploads.</LI>
          <LI><STRONG>Added explanatory titles to disabled buttons in Suno Music Player</STRONG>: buttons like "Save New" playlist, "Clear Queue", and "Copy Lyrics" now show a <CODE>title</CODE> explaining why they're disabled (e.g. "Please enter a name for the new playlist"), so users understand what's preventing the action.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-09-01</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Fixed weak random ID generation in <CODE>LyricsSynchronizerTool</CODE></STRONG>: replaced remaining <CODE>Date.now()</CODE>-based lyric line ID generation with <CODE>crypto.randomUUID()</CODE> across parsed lyric lines, empty line placeholders, and LRC file imports to ensure robust, collision-resistant uniqueness.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-31</SectionTitle>
        <SubSectionTitle>Accessibility</SubSectionTitle>
        <UL>
          <LI><STRONG>Added <CODE>aria-controls</CODE> to local playlist manager toggle</STRONG>: the playlist Import/Export & Local Saves expandable button in <CODE>LocalPlaylistManager.tsx</CODE> now references its collapsible panel via <CODE>aria-controls</CODE> (alongside the existing <CODE>aria-expanded</CODE>), and the panel itself carries a matching <CODE>id="playlist-management-panel"</CODE> so screen readers can announce the relationship between the button and the panel it controls.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-31</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Fixed weak random ID generation in <CODE>LyricsSynchronizerTool</CODE></STRONG>: lyric line IDs are now generated with <CODE>crypto.randomUUID()</CODE> instead of <CODE>Math.random().toString(16)</CODE> combined with <CODE>Date.now()</CODE>, eliminating predictable/collision-prone identifiers for parsed lyric lines.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Memoized chart data transformations in stat charts</STRONG>: <CODE>GenreUsageChart</CODE>, <CODE>GenreVotesChart</CODE>, <CODE>TagUsageChart</CODE>, and <CODE>TagVotesChart</CODE> now compute labels, counts, <CODE>suggestedMax</CODE>, and color shades inside a <CODE>useMemo</CODE> block keyed on data/theme, preventing costly O(n) re-calculations on every render (e.g. on <CODE>screenWidth</CODE> changes from window resizes).</LI>
        </UL>
        <SubSectionTitle>Accessibility</SubSectionTitle>
        <UL>
          <LI><STRONG>Added <CODE>aria-label</CODE> to new-playlist input fields</STRONG>: the two new-playlist name inputs in the Local Playlist manager (<CODE>LocalPlaylistManager.tsx</CODE>) now expose descriptive <CODE>aria-label</CODE>s for screen readers.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-28</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Fixed timing attack on password verification</STRONG>: the Gemini Worker's <CODE>/verify-password</CODE> endpoint now uses a constant-time string comparison (bitwise XOR loop) instead of the short-circuiting <CODE>===</CODE> operator, mitigating side-channel information leakage about the committee password.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Memoized data-heavy performance tables</STRONG>: <CODE>CohortPerformanceTable</CODE>, <CODE>SongDurationPerformanceTable</CODE>, <CODE>TagGenrePerformanceTables</CODE>, and <CODE>TagPairPerformanceTable</CODE> are now wrapped in <CODE>React.memo</CODE> to prevent unnecessary re-renders and re-sorts when the parent <CODE>StatChartsArea</CODE> updates its state (e.g. <CODE>selectedPeriod</CODE>) but their props remain unchanged.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-27</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Fixed overly permissive CORS matching in the Worker</STRONG>: replaced the <CODE>http://localhost:</CODE> prefix check (which allowed spoofed origins like <CODE>http://localhost.evil.com</CODE>) with strict hostname/port validation so only genuine localhost/127.0.0.1 origins are accepted.</LI>
          <LI><STRONG>Added model name validation to the Gemini proxy</STRONG>: reject <CODE>model</CODE> values that don't match <CODE>^[a-zA-Z0-9.-]+$</CODE>, preventing path traversal / URL injection into the upstream Gemini URL.</LI>
        </UL>
        <SubSectionTitle>Accessibility</SubSectionTitle>
        <UL>
          <LI><STRONG>Added ARIA labels to icon-only buttons</STRONG>: the Local Playlist manager, Queue manager, and Song Structure Builder now expose descriptive <CODE>aria-label</CODE>s (including interpolated playlist name context) on their icon-only action buttons for screen readers.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Memoized chart data generation</STRONG>: chart data transformations in the Suno User Stats scatter/bar charts are now wrapped in <CODE>useMemo</CODE> to avoid recomputation on every render and to preserve memoized child components.</LI>
          <LI><STRONG>Optimized scatter-plot deduplication</STRONG>: replaced the O(n²) <CODE>filter</CODE>/<CODE>findIndex</CODE> combination of top played/upvoted songs with a memoized O(n) <CODE>Map</CODE>-based approach.</LI>
          <LI><STRONG>Wrapped Header in <CODE>React.memo</CODE></STRONG>: prevents unnecessary re-renders of the app header when layout state changes.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-18</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Fixed Server-Side Request Forgery (SSRF) in Suno proxy</STRONG>: the Cloudflare Worker's Suno proxy now uses the <CODE>URL</CODE> constructor to safely compose target URLs and strictly enforces hostname matching, preventing path manipulation attacks (e.g., <CODE>@attacker.com</CODE> authority injection) that could redirect outbound fetches to malicious hosts.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Memoized DetailedSongPerformanceTable</STRONG>: wrapped the large song performance table component in <CODE>React.memo</CODE> to prevent unnecessary re-renders when parent state changes, reducing lag in the Suno User Stats page.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-17</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Cloudflare Pages security headers</STRONG>: added <CODE>public/_headers</CODE> to enforce <CODE>X-Frame-Options: DENY</CODE>, <CODE>X-Content-Type-Options: nosniff</CODE>, <CODE>Referrer-Policy: strict-origin-when-cross-origin</CODE>, <CODE>Strict-Transport-Security</CODE>, <CODE>X-XSS-Protection</CODE>, and <CODE>Permissions-Policy</CODE> on all responses.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-17</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Optimized Music Theory Wiki search</STRONG>: cached parsed HTML content in a <CODE>useMemo</CODE> map to prevent expensive <CODE>ReactDOMServer.renderToStaticMarkup</CODE> calls on every keystroke during search, improving responsiveness.</LI>
        </UL>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Wiki search optimization notes</STRONG>: added learning documentation in <CODE>.jules/bolt.md</CODE> about caching React content trees for search.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-16</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Keyboard-accessible file uploads</STRONG>: custom file upload buttons in the Suno player playlist manager now support <CODE>tabIndex</CODE>, <CODE>role="button"</CODE>, and Enter/Space key handling with visible focus rings, so keyboard and screen-reader users can trigger TXT/CSV playlist imports.</LI>
          <LI><STRONG>ARIA labels for icon-only buttons</STRONG>: randomize buttons in Song Cover Art and SparkTune, plus the preset delete button, now carry descriptive <CODE>aria-label</CODE>s so screen readers announce their purpose.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Faster Sidebar re-renders</STRONG>: the Sidebar component is wrapped in <CODE>React.memo</CODE> and the tool grouping is memoized with <CODE>useMemo</CODE>, cutting CPU time on every render.</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Reverse tabnabbing</STRONG>: <CODE>window.open(..., '_blank')</CODE> calls in the Sidebar and About page now pass <CODE>'noopener,noreferrer'</CODE>, preventing newly opened pages from accessing the opener window.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-14</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>No more public CORS proxy fallbacks</STRONG>: the Suno service now relies strictly on the verified Cloudflare Worker proxy for all fetches and short-URL resolution, removing the hardcoded fallback chain of unvetted public proxies (corsproxy.io, allorigins, thingproxy, cors-anywhere, etc.).</LI>
        </UL>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Removed unvetted public CORS proxies</STRONG>: third-party public proxy fallbacks could intercept traffic and exposed the app to SSRF-style risks; all Suno API reads and <CODE>suno.com/song</CODE> link resolution now go through the Worker proxy only.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-14</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Accessible import/export modals</STRONG>: the Suno community spinner's export textarea now carries an <CODE>aria-label</CODE>, the import file picker and JSON textarea have proper <CODE>htmlFor</CODE>/<CODE>id</CODE> label associations, so screen readers announce these fields correctly.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-13</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Faster Suno player re-renders</STRONG>: <CODE>SunoMusicPlayerTool</CODE> is wrapped in <CODE>React.memo</CODE>, so the component no longer re-renders when parent state changes without prop updates.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-13</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Accessible buttons</STRONG>: the shared <CODE>Button</CODE> component now shows a visible emerald keyboard focus ring (<CODE>focus-visible:ring-2</CODE>) on the "Report a bug" links across the Sidebar and About page, so keyboard users can tell where they are.</LI>
        </UL>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Safe external links</STRONG>: all "Report a bug" links opening in a new tab now include <CODE>rel="noopener noreferrer"</CODE>, preventing the opened page from hijacking the app via <CODE>window.opener</CODE>.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-12</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Smoother audio visualizer</STRONG>: the Suno player's <CODE>AudioVisualizer</CODE> is wrapped in <CODE>React.memo</CODE> and its <CODE>analyserNodes</CODE> prop is memoized with <CODE>useMemo</CODE>, so frequent playback time updates no longer restart its <CODE>requestAnimationFrame</CODE> loop (fixes animation micro-stutters during playback).</LI>
          <LI><STRONG>Select accessibility</STRONG>: the custom Select dropdown now exposes WAI-ARIA <CODE>listbox</CODE>/<CODE>option</CODE> roles with <CODE>aria-haspopup</CODE>, <CODE>aria-expanded</CODE> and <CODE>aria-selected</CODE> states, plus a visible <CODE>focus-visible</CODE> ring for keyboard users.</LI>
        </UL>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>Stronger IDs</STRONG>: <CODE>Math.random()</CODE>-based identifiers in the Song Structure Builder and Song Deck Picker (blocks, lyric lines, imported/returned cards) are now generated with <CODE>crypto.randomUUID()</CODE>.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-11</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Faster stats charts</STRONG>: sunoUserStats charts now memoize their sorting/aggregation with <CODE>useMemo</CODE> and copy arrays before sorting (<CODE>[...data].sort()</CODE>), eliminating prop mutation side effects and redundant re-sorts on every render.</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Modal accessibility</STRONG>: close buttons in the SunoMusicPlayer lyrics and metadata modals now carry <CODE>aria-label</CODE>s, so screen readers announce their purpose.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-07</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Support section revamp</STRONG>: removed the Floot referral link from the About page and made the Buy Me a Coffee button more prominent (larger, emerald-highlighted card) in both support sections.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-07</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Resource Nexus cards not visible</STRONG>: the <CODE>stagger-fade</CODE> entrance animation used <CODE>animation-fill-mode: backwards</CODE>, which reverted cards to <CODE>opacity: 0</CODE> once the fade-in completed (now <CODE>both</CODE>, retaining the visible end state). Also removed <CODE>content-visibility: auto</CODE> (<CODE>cv-section</CODE>) from directory sections, which could prevent the <CODE>ScrollReveal</CODE> observer from firing for off-screen sections.</LI>
          <LI><STRONG>ScrollReveal reliability</STRONG>: <CODE>useScrollReveal</CODE> now reveals elements already in/near the viewport on mount and falls back to a scroll listener, so content is never left permanently hidden if <CODE>IntersectionObserver</CODE> never fires.</LI>
          <LI><STRONG>White-on-white titles in light mode</STRONG>: About and Special Mentions pages used hardcoded <CODE>text-white</CODE> for headings in Architect mode, making titles invisible on the light background. Now <CODE>text-gray-900 dark:text-white</CODE>.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-06</SectionTitle>
        <SubSectionTitle>Security</SubSectionTitle>
        <UL>
          <LI><STRONG>No sensitive data in the repo</STRONG>: <CODE>.env</CODE> is no longer tracked (untracked via <CODE>git rm --cached</CODE>), and docs/AGENTS now enforce that <CODE>.env</CODE>, <CODE>.dev.vars</CODE>, and <CODE>.wrangler/</CODE> stay out of git.</LI>
          <LI><STRONG><CODE>wrangler.toml</CODE> policy</STRONG>: documented that it holds only non-secret bindings (names, KV namespace IDs) — API keys and passwords are set exclusively via <CODE>wrangler secret put</CODE> / the dashboard, never committed.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-06</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Suno proxy cache optimization</STRONG>: the Worker now caches per-endpoint — clips for 24h (immutable data), profiles for 10 min, playlists for 5 min, short links for 1h. Faster repeat loads and less load on Suno.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-06</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Clean console</STRONG>: <CODE>sunoService</CODE> no longer attempts the guaranteed-to-fail direct browser fetch to Suno hosts (always blocked by CORS) — it goes straight to the Cloudflare Worker proxy, eliminating CORS error spam in the browser console.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-06</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Definitive Suno Proxy</STRONG>: Suno API calls now route through the app's own Cloudflare Worker (<CODE>GET /suno/*</CODE>) instead of unreliable public CORS proxies. The Worker fetches Suno server-side (no browser CORS), caches responses at the edge for 10 minutes, and returns proper CORS headers. Public proxies remain only as a last-resort fallback.</LI>
          <LI><STRONG>Short URL Resolution via Worker</STRONG>: <CODE>suno.com/s/...</CODE> links are resolved through the Worker (<CODE>GET /suno-web/*</CODE>) first, falling back to public proxies.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>sunoService</STRONG>: Worker proxy URL is configurable via <CODE>VITE_SUNO_WORKER_URL</CODE> for local testing (pointing at a local <CODE>wrangler dev</CODE> instance).</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Suno CORS errors</STRONG>: Profile, playlist and clip fetches no longer fail when free CORS proxies are down (thingproxy, corsproxy.org, yacdn, codetabs, etc.).</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-08-06</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Release Notes Fallback</STRONG>: GitHub releases whose bodies lack <CODE>###</CODE> section headers (older releases published as plain commit-subject lists) now render their content as a fallback bullet list instead of showing only the version title.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2025-08-05</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Service Layer Caching</STRONG>: Added persistent caching layer for Suno clip data, Riffusion song data, and short URL resolutions to reduce redundant network requests.</LI>
          <LI><STRONG>Parallel Proxy Racing</STRONG>: Both <CODE>sunoService</CODE> and <CODE>riffusionService</CODE> now race all CORS proxies in parallel — the first successful response wins, dramatically improving fetch reliability.</LI>
          <LI><STRONG>Animated Stat Counters</STRONG>: Added <CODE>useCountUp</CODE> hook with animated number transitions on the Analytics dashboard.</LI>
          <LI><STRONG>ScrollReveal Component</STRONG>: New stagger-fade scroll animation wrapper for resource directory and compliance tool.</LI>
          <LI><STRONG>Toast & Error Boundary</STRONG>: Added <CODE>ToastProvider</CODE> for transient notifications and <CODE>ToolErrorBoundary</CODE> for graceful tool-level crash recovery.</LI>
          <LI><STRONG>Chart.js Centralized Setup</STRONG>: Moved all Chart.js registration to <CODE>chartSetup.ts</CODE> to eliminate redundant imports.</LI>
          <LI><STRONG>Manual Vite Chunking</STRONG>: Configured <CODE>rollupOptions.manualChunks</CODE> to split vendor dependencies, reducing main bundle size.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>AI Analysis Service</STRONG>: Added 30s request timeout and external abort signal support; refactored code-fence stripping into reusable <CODE>stripCodeFence</CODE> utility.</LI>
          <LI><STRONG>Gemini Proxy Calls</STRONG>: Enhanced error handling with distinct timeout vs. cancellation error messages.</LI>
          <LI><STRONG>CSS Transition Optimization</STRONG>: Replaced generic <CODE>transition-all</CODE> with specific property transitions (<CODE>transition-[transform,box-shadow,...]</CODE>) for better rendering performance.</LI>
          <LI><STRONG>Image Loading</STRONG>: Added <CODE>loading="lazy"</CODE> and <CODE>decoding="async"</CODE> to all image elements for deferred loading and non-blocking decode.</LI>
          <LI><STRONG>Sidebar Migration</STRONG>: Moved sidebar component from <CODE>src/Sidebar.tsx</CODE> to <CODE>src/components/Sidebar.tsx</CODE>.</LI>
          <LI><STRONG>Title Styling</STRONG>: Applied gradient animated text to About, Release Notes, and Analytics page headers.</LI>
          <LI><STRONG>Tailwind Config</STRONG>: Removed unused <CODE>classic-header</CODE> and <CODE>classic-body</CODE> font families.</LI>
        </UL>
        <SubSectionTitle>Removed</SubSectionTitle>
        <UL>
          <LI><STRONG>Dead Code</STRONG>: Deleted empty placeholder services (<CODE>geminiService.ts</CODE>, <CODE>huggingfaceService.ts</CODE>) and old <CODE>src/Sidebar.tsx</CODE>.</LI>
          <LI><STRONG>StatChartsPlaceholder</STRONG>: Removed empty placeholder component.</LI>
          <LI><STRONG>Console Log Cleanup</STRONG>: Stripped noisy debug <CODE>console.log</CODE> statements from <CODE>sunoService.ts</CODE> and <CODE>riffusionService.ts</CODE>.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-03-31</SectionTitle>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Mobile UI & Accessibility Refinement</STRONG>: Performed a high-precision overhaul for 375px+ viewports. Standardized responsive paddings and eliminated horizontal overflow across all tools.</LI>
          <LI><STRONG>Light Mode Visual Polish</STRONG>: Extensive theme-aware refactoring for <CODE>Suno Music Player</CODE>, <CODE>Visual Synth</CODE>, and <CODE>Creative Concept Blender</CODE>. Replaced hardcoded charcoal regions with dynamic, translucent slate surfaces.</LI>
          <LI><STRONG>Audio Visualizer Redesign</STRONG>: Upgraded the visualizer with a premium glassmorphic background (<CODE>backdrop-blur</CODE>), <CODE>rounded-3xl</CODE> corners, and theme-sensitive border contrast.</LI>
          <LI><STRONG>Suno Music Player Refinement</STRONG>: Control buttons (Previous, Next, Shuffle) and volume sliders now feature improved visibility and interaction states in Light Mode.</LI>
          <LI><STRONG>Sidebar UX Optimization</STRONG>: Removed redundant application titles from the sidebar drawer to maximize vertical space and decrease visual clutter on mobile devices.</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Community Spinner Polish</STRONG>: Resolved the "flashing blue square" glitch by implementing custom focus rings and a more elegant <CODE>pulse-gentle</CODE> animation for the Spin button.</LI>
          <LI><STRONG>Text Contrast</STRONG>: Audited and corrected low-contrast technical status labels (e.g., "System Idle", "Waiting for Signal") across the Hub.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-03-11</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Hub Stats Page</STRONG>: New interactive dashboard for site-wide telemetry and visitor analytics.</LI>
          <LI><STRONG>Interactive World Map</STRONG>: Real-time visualization of global activity with country-level breakdown.</LI>
          <LI><STRONG>Centralized Icon System</STRONG>: Introduced <CODE>components/Icons.tsx</CODE> to unify SVG icons across the application.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Performance</STRONG>: Optimized Hub Stats loading state with a smaller, more integrated Spinner.</LI>
        </UL>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Map Visualization</STRONG>: Resolved prorejection scaling and centering issues to prevent geographical truncation (e.g., Greenland/Russia).</LI>
          <LI><STRONG>Data Accuracy</STRONG>: Standardized site metrics to track "Visits" instead of "Installations".</LI>
          <LI><STRONG>Visual Consistency</STRONG>: Replaced emoji placeholders with premium SVG icons in the Stats dashboard.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-03-11</SectionTitle>
        <SubSectionTitle>Fixed</SubSectionTitle>
        <UL>
          <LI><STRONG>Full Mobile Responsiveness Overhaul</STRONG>: Eliminated horizontal overflow across the entire application, focusing on the Suno User Stats tool.</LI>
          <LI><STRONG>Aggressive Spacing Optimization</STRONG>: Reclaimed horizontal space by zeroing out paddings on mobile containers (<CODE>Layout</CODE>, <CODE>Tool Container</CODE>, <CODE>ChartContainer</CODE>).</LI>
          <LI><STRONG>Responsive Charts</STRONG>: Implemented dynamic scaling for Chart.js labels, padding, and decimal precision (e.g., rounding percentages on mobile).</LI>
          <LI><STRONG>Responsive Tables</STRONG>: Added intelligent header abbreviations (e.g., "Avg Plays" &rarr; "Plays") and cell compaction for small screens.</LI>
          <LI><STRONG>Header Scaling</STRONG>: Optimized the main header to ensure branding remains on a single line on all devices using dynamic font sizes and ellipsis.</LI>
          <LI><STRONG>Clean UI</STRONG>: Removed redundant mobile-only "small screen" warning as the UI is now fully optimized.</LI>
        </UL>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-22</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Cloudflare Pages Migration</STRONG>: The Hub is now a pure static site deployed on Cloudflare Pages.</LI>
          <LI><STRONG>Gemini Proxy Worker</STRONG>: Introduced a Cloudflare Worker (<CODE>gemini-proxy</CODE>) to secure API calls.</LI>
          <LI><STRONG>Server-side Password Verification</STRONG>: "Committee" password is now verified via Worker secrets, removing it from the client bundle.</LI>
          <LI><STRONG>Public Repository Readiness</STRONG>: Performed a full security audit and git history scrub for open-source release.</LI>
          <LI><STRONG>Official Open-Source Launch</STRONG>: The repository is now public on GitHub!</LI>
          <LI><STRONG>Removed Obsolete Links</STRONG>: Deleted the unused Community Feedback Board links from the Sidebar and About page.</LI>
        </UL>
        <SubSectionTitle>Changed</SubSectionTitle>
        <UL>
          <LI><STRONG>Architecture</STRONG>: Transitioned from Docker/Nginx/CORS-Proxy to a modern serverless stack.</LI>
          <LI><STRONG>Documentation</STRONG>: Completely rewritten README, DEPLOYMENT, and CONTEXT guides.</LI>
          <LI><STRONG>Environment</STRONG>: Simplified local setup by utilizing the production Worker as a proxy.</LI>
        </UL>
        <SubSectionTitle>Removed</SubSectionTitle>
        <UL>
          <LI><STRONG>Legacy Infrastructure</STRONG>: Deleted <CODE>Dockerfile</CODE>, <CODE>docker-compose.yml</CODE>, and Watchtower configurations.</LI>
          <LI><STRONG>CI/CD</STRONG>: Removed GitHub Actions for Docker builds in favor of Cloudflare Pages' native builds.</LI>
          <LI><STRONG>Dead Code</STRONG>: Removed unused <CODE>release-notes/</CODE> TSX components.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-21</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Lyric Processor Meta Update</STRONG>: Enhanced metadata and legal clarity for processed lyrics.</LI>
          <LI><STRONG>Copyright Disclaimer</STRONG>: Automatically appended to cleaned lyrics.</LI>
          <LI><STRONG>Creator Handle Capture</STRONG>: Intelligent extraction from Suno/Riffusion URLs.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-21</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>About Page Enhancements</STRONG>:</LI>
          <UL>
            <LI><STRONG>Quick Start Workflows Section</STRONG>: Added a goal-oriented section to help newcomers find the right tools.</LI>
            <LI><STRONG>Goal-Oriented Navigation</STRONG>: Cards like "I need inspiration...", "I'm writing a song..." with direct tool links.</LI>
          </UL>
          <LI><STRONG>Improved Onboarding</STRONG>: Better discoverability by turning the Hub into a guided creative suite.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-21</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Producer.AI Integration</STRONG>:</LI>
          <UL>
            <LI>Seamless support for <CODE>producer.ai</CODE> URLs across the Hub.</LI>
            <LI>Automatic extraction of song IDs and transformation to <CODE>riffusion.com</CODE> format.</LI>
          </UL>
          <LI><STRONG>Tool Updates</STRONG>:</LI>
          <UL>
            <LI>Music Shuffler, Compliance Checker, Cover Art Creator, MP3 Cutter, Lyric Processor, Lyrics Synchronizer, and Song Deck Picker all support Producer.AI links.</LI>
          </UL>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-21</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Ranking Reveal Mode (Song Deck Picker)</STRONG>:</LI>
          <UL>
            <LI><STRONG>New Game-like Reveal</STRONG>: Cards are face-down and revealed in reverse rank order (from #10 to #1).</LI>
            <LI><STRONG>Special Previews</STRONG>: Top-ranked cards trigger flip animations and audio snippets in an enlarged modal.</LI>
          </UL>
          <LI><STRONG>UI Polish</STRONG>:</LI>
          <UL>
            <LI>Enhanced modal display preserves aspect ratio and visual elements.</LI>
            <LI>Improved interaction flow for closing modals.</LI>
          </UL>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-21</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Song Structure Builder "Power-Up"</STRONG>:</LI>
          <UL>
            <LI><STRONG>Line-by-Line Lyric Management</STRONG>: Dedicated lyric editor for each block on the timeline.</LI>
            <LI><STRONG>Automatic Version Control</STRONG>: Saves drafts on blur with a history modal for easy reverting.</LI>
            <LI><STRONG>Live Syllable Counting</STRONG>: Real-time syllable counter for each lyric line.</LI>
          </UL>
          <LI><STRONG>Saved Arrangement Management</STRONG>:</LI>
          <UL>
            <LI><STRONG>Safe Deletion</STRONG>: 3-click confirmation for deleting saved arrangements.</LI>
            <LI><STRONG>New Import/Export</STRONG>: Export to <CODE>.txt</CODE> (AI prompt format) or <CODE>.csv</CODE>.</LI>
          </UL>
          <LI><STRONG>Lyric Utils</STRONG>: Shared syllable counting logic moved to <CODE>utils/lyricUtils.ts</CODE>.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-21</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Riffusion Integration Across Tools</STRONG>:</LI>
          <UL>
            <LI><STRONG>Music Shuffler</STRONG>: Load and play Riffusion tracks.</LI>
            <LI><STRONG>Song Cover Art Creator</STRONG>: Fetch info/artwork from Riffusion URLs.</LI>
            <LI><STRONG>Lyric Processor</STRONG>: Fetch lyrics/title/artist from Riffusion links.</LI>
            <LI><STRONG>MP3 Cutter</STRONG>: Load audio directly from Riffusion songs.</LI>
          </UL>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-21</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>MP3 Cutter Riffusion Support</STRONG>: Load and edit audio directly from Riffusion song URLs. Fetch metadata and stream automatically.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-20</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Music Shuffler Riffusion Integration</STRONG>: Support for <CODE>riffusion.com/song/...</CODE> URLs with multi-platform playlist capability.</LI>
          <LI><STRONG>Hub Reorganization</STRONG>:</LI>
          <UL>
            <LI>New <STRONG>"AI Music Platforms"</STRONG> sidebar category.</LI>
            <LI>Moved Music Shuffler, User Stats, and Song Compliance under the new category.</LI>
          </UL>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-20</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>SparkTune Super-Generator</STRONG>:</LI>
          <UL>
            <LI><STRONG>Creative Constraints</STRONG>: Vocal Style (with randomizer), Tempo (BPM), and Negative Constraints.</LI>
            <LI><STRONG>Dual Post Generation</STRONG>: Distinct Announcement and Reminder posts with tabbed navigation.</LI>
            <LI><STRONG>Smarter Content</STRONG>: Dynamic hashtags and intelligent line omission for blank fields.</LI>
          </UL>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-20</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Lyrics Synchronizer Layout</STRONG>:</LI>
          <UL>
            <LI>Player controls relocated to the load section for better flow.</LI>
            <LI>Single-column layout for the synchronization interface.</LI>
            <LI>Scrollable lyrics list with max height.</LI>
          </UL>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-19</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Suno Shuffler Improvements</STRONG>:</LI>
          <UL>
            <LI><STRONG>Remove Song from Playlist</STRONG>: Trash can icon added to queue items for individual removal.</LI>
            <LI><STRONG>UI Fixes</STRONG>: Shortened example URL text to prevent overflow on mobile.</LI>
          </UL>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-19</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Snippet Mode</STRONG>: 30-second random song previews for rapid discovery in Suno Music Shuffler.</LI>
          <LI><STRONG>Reveal Cards Mode (Song Deck Picker)</STRONG>: Face-down card game with customizable card backs.</LI>
          <LI><STRONG>Technical Fixes</STRONG>:</LI>
          <UL>
            <LI>Fixed <CODE>SyntaxError</CODE> in placeholder files.</LI>
            <LI>Corrected TypeScript types for browser timers and audio player.</LI>
          </UL>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-19</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Suno User Stats "Data Nerd" Pack</STRONG>:</LI>
          <UL>
            <LI><STRONG>Song Performance Lifecycle Modal</STRONG>: Detailed line charts for individual song growth.</LI>
            <LI><STRONG>Plays vs. Comments Scatter Plot</STRONG>: Identify "talkable" songs based on engagement rates.</LI>
            <LI><STRONG>Cross-Chart Filtering</STRONG>: Click chart data to filter the performance table.</LI>
            <LI><STRONG>Stickiness Metrics</STRONG>: Avg. Upvote/Comment rates for Tags and Genres.</LI>
            <LI><STRONG>Duration Buckets</STRONG>: Performance analysis grouped by song length.</LI>
          </UL>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-18</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Duration Check (Compliance)</STRONG>: Configurable duration limits (default 300s) for batch song validation. Includes CSV and summary report updates.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-18</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Custom URL Lists (Shuffler)</STRONG>: Input a raw list of Suno URLs (one per line) to create on-the-fly playlists.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-18</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>MP3 Cutter Enhancements</STRONG>: Cover art display, MP3 export (via <CODE>lamejs</CODE>), and legal copyright disclaimer.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-17</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>New Tool: MP3 Cutter & Cropper</STRONG>: Visual waveform editing via <CODE>wavesurfer.js</CODE>, precise region selection, and audio export.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-16</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Comment Engagement Tracking</STRONG>: Integrated comment counts across Stats charts, Shuffler queue, and Player info.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-15</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>New Tool: Local Music Resource Directory</STRONG>: Curated hub for samples, communities, and production tutorials.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-15</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>OS Media Control Integration</STRONG>: Robust Media Session API support for lock screen controls.</LI>
          <LI><STRONG>Direct Suno Links</STRONG>: Clickable cover art in player to open song on Suno.com.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-15</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Follower Growth Metrics</STRONG>: 7d/30d growth rates and percentage displays.</LI>
          <LI><STRONG>Operational Security</STRONG>: Password gating for AI compliance checks.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-15</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Suno Song Compliance Checker</STRONG>: Batch processing, Gemini AI lyrics analysis, selectable content ratings (G to R), and CSV export.</LI>
        </UL>
        <P>---</P>
      </section>
    )
  },
  {
    version: "2.7.50",
    content: (
      <section id="version-2.7.50">
        <SectionTitle>Version 2.7.50 - 2026-10-24 - 2026-02-14</SectionTitle>
        <SubSectionTitle>Added</SubSectionTitle>
        <UL>
          <LI><STRONG>Initial Launch</STRONG>: 20+ specialized AI music tools including Suno Shuffler, Lyric Processor, Style Generator, Concept Blender, and Music Theory Wiki.</LI>
        </UL>
      </section>
    )
  }
];
