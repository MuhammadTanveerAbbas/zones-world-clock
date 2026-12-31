<a id="top"></a>

<div align="center">

<img src="public/Fevicon.webp" alt="Zones World Clock logo" width="80" height="80">

<h1>Zones World Clock</h1>

<p><strong>See the time in every city that matters to you, with a focus timer built in, for remote teams and anyone working across time zones.</strong></p>

<p>
  <img src="https://img.shields.io/badge/Next.js-15.5.31-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 15.5.31">
  <img src="https://img.shields.io/badge/React-19.3.1-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19.3.1">
  <img src="https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.9.3">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4.3.5">
  <img src="https://img.shields.io/badge/Vitest-4.1.12-6E9F18?style=flat-square&logo=vitest&logoColor=white" alt="Vitest 4.1.12">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/MuhammadTanveerAbbas/zones-world-clock?style=flat-square&color=16A34A" alt="License"></a>
</p>

<p>
  <a href="https://zone-world-clock.vercel.app/"><img src="https://img.shields.io/badge/Live_app-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live app"></a>
</p>

<a href="https://zone-world-clock.vercel.app/"><img src="docs/images/og.png" alt="Zones World Clock: Timezone dashboard with Pomodoro focus timer analytics" width="100%"></a>

<p>
  <a href="#features"><img src="https://api.iconify.design/lucide/sparkles.svg?color=%23F59E0B" width="14" height="14" alt=""> Features</a> ·
  <a href="#setup"><img src="https://api.iconify.design/lucide/rocket.svg?color=%23EF4444" width="14" height="14" alt=""> Setup</a> ·
  <a href="#structure"><img src="https://api.iconify.design/lucide/folder-tree.svg?color=%2310B981" width="14" height="14" alt=""> Structure</a> ·
  <a href="#case-study"><img src="https://api.iconify.design/lucide/book-open.svg?color=%230EA5E9" width="14" height="14" alt=""> Case study</a> ·
  <a href="#learnings"><img src="https://api.iconify.design/lucide/lightbulb.svg?color=%23EAB308" width="14" height="14" alt=""> Learnings</a>
</p>

</div>

<a id="overview"></a>

## <img src="https://api.iconify.design/lucide/info.svg?color=%230EA5E9" width="22" height="22" alt=""> Overview

**Problem:** Time zones turn a simple question, "can we meet at 3?", into a stack of converter tabs, mental arithmetic, and a wrong meeting invite.

**Solution:** Zones World Clock takes a list of cities, keeps them ticking in one dashboard, and returns the time for everyone at a glance, plus a meeting overlap finder and a Pomodoro focus timer with analytics.

> [!NOTE]
> Status: stable. Last verified on 2026-12-23 at version 1.1.0.

<a id="features"></a>

## <img src="https://api.iconify.design/lucide/sparkles.svg?color=%23F59E0B" width="22" height="22" alt=""> Features

| Feature | What you can do | What you get |
|---|---|---|
| <img src="https://api.iconify.design/lucide/layout-grid.svg?color=%233B82F6" width="14" height="14" alt=""> **Four views** | Pick Stack, List, Grid or Mini | The same zones at four densities |
| <img src="https://api.iconify.design/lucide/clock.svg?color=%23F59E0B" width="14" height="14" alt=""> **Time scrubber** | Drag, or use arrow keys and Home | Every zone moves up to 12 hours ahead or behind |
| <img src="https://api.iconify.design/lucide/search.svg?color=%2306B6D4" width="14" height="14" alt=""> **Zone search** | Search any city or country in the IANA database | The zone is added to your dashboard |
| <img src="https://api.iconify.design/lucide/house.svg?color=%2310B981" width="14" height="14" alt=""> **Home zone and reorder** | Mark a reference city, drag rows in List view | Offsets are shown against your home, order is saved |
| <img src="https://api.iconify.design/lucide/calendar-clock.svg?color=%23F97316" width="14" height="14" alt=""> **Meeting finder** | Press M | The best shared working-hours window plus a per-zone 24h heatmap |
| <img src="https://api.iconify.design/lucide/timer.svg?color=%23EF4444" width="14" height="14" alt=""> **Pomodoro timer** | Press P, pick focus, short, long or custom | A timer with auto-start and completion notifications |
| <img src="https://api.iconify.design/lucide/chart-bar.svg?color=%2322C55E" width="14" height="14" alt=""> **Focus dashboard** | Press D | Today, week, month and streak stats, a 7-day chart, session history and JSON export |
| <img src="https://api.iconify.design/lucide/share.svg?color=%230EA5E9" width="14" height="14" alt=""> **Share and import** | Press E | JSON export, a share link, times copied as text or a Markdown table, and import back |
| <img src="https://api.iconify.design/lucide/download.svg?color=%2314B8A6" width="14" height="14" alt=""> **Installable PWA** | Add to home screen | A standalone app that works offline after the first visit |
| <img src="https://api.iconify.design/lucide/keyboard.svg?color=%2364748B" width="14" height="14" alt=""> **Keyboard first** | 1-4 views, A add, T format, D stats, P pomodoro, M meeting, E export, Ctrl+K palette | Every action without the mouse |
| <img src="https://api.iconify.design/lucide/sun-moon.svg?color=%23EAB308" width="14" height="14" alt=""> **Theme and ambient** | Switch light or dark, toggle ambient mode | Saved theme, and per-zone time-of-day gradients |
| <img src="https://api.iconify.design/lucide/vibrate.svg?color=%23EC4899" width="14" height="14" alt=""> **Haptics** | Scrub time on a supported device | A short pulse at each snap |

<a id="setup"></a>

## <img src="https://api.iconify.design/lucide/rocket.svg?color=%23EF4444" width="22" height="22" alt=""> Setup

**You need:** Node.js 18.18 or newer, pnpm 12 (the repo uses pnpm), and nothing else. There is no database, no account and no API key.

```bash
git clone https://github.com/MuhammadTanveerAbbas/zones-world-clock.git
cd zones-world-clock
pnpm install
```

No environment variables are required. The app runs fully in the browser, so there is no `.env` file to fill in.

Start the app:

```bash
pnpm dev
```

Open http://localhost:3000. You should see the world clock with the time in Faisalabad, New York, London and more.

<details>
<summary><strong>All commands</strong></summary>

| Command | What it does |
|---|---|
| `pnpm dev` | Starts local development with Turbopack |
| `pnpm build` | Creates the production build |
| `pnpm start` | Serves the production build |
| `pnpm lint` | Runs Biome (lint and format check) |
| `pnpm format` | Rewrites files with Biome |
| `pnpm typecheck` | Runs TypeScript in check-only mode |
| `pnpm test` | Runs the Vitest suite once |

</details>

<details>
<summary><strong>Troubleshooting</strong></summary>

| Problem | Cause | Fix |
|---|---|---|
| `Port 3000 is in use` | Another dev server is running | Next.js picks the next free port, read the printed URL |
| `localStorage is not available because --localstorage-file was not provided` | Node 26 has its own experimental `localStorage` global that shadows jsdom | The test setup (`src/test/setup.ts`) installs an in-memory storage, keep it in `setupFiles` |
| The zone list is empty until JavaScript runs | The dashboard is client rendered on purpose, because it reads the clock and local storage | Nothing to fix, this is by design |
| `Failed to fetch Inter from Google Fonts` | An older version fetched a Google font at build time | Use the current code, fonts are bundled locally through the `geist` package |

</details>

<a id="usage"></a>

## <img src="https://api.iconify.design/lucide/mouse-pointer-click.svg?color=%23F97316" width="22" height="22" alt=""> Usage

1. Open the app. The default cities are there and Faisalabad is your home zone.
2. Press `A` to search for a city, then add it. Use the List view to drag rows into your order and set any zone as home.
3. Drag the scrubber to see the same moment everywhere, open the meeting finder to plan a call, and start a Pomodoro session. Your dashboard keeps the history.

<a id="architecture"></a>

## <img src="https://api.iconify.design/lucide/network.svg?color=%2306B6D4" width="22" height="22" alt=""> Architecture

```mermaid
flowchart LR
    U["User"] --> A["Next.js App Router UI"]
    A --> S["External stores (useSyncExternalStore)"]
    S --> L[("localStorage")]
    A --> T["Intl API and date-fns-tz"]
    A --> W["Service worker (offline cache)"]
    A --> H["web-haptics (supported devices)"]
```

| Area | Tool and version | Role |
|---|---|---|
| Framework | Next.js 15.5.31 | App Router, metadata, icon routes, static shell |
| Language | TypeScript 5.9.3 | Strict types across app and tests |
| UI | React 19.3.1, Tailwind CSS 4.3.5, Motion 12.43.0 | Components, theme tokens, view and panel animation |
| Data | Browser localStorage | All state: zones, theme, Pomodoro, analytics. There is no server database |
| Time | Intl API, date-fns-tz 3.2.0 | IANA zone list, formatting, offsets and DST |
| Charts | Recharts 2.15.4 | The 7-day focus chart in the dashboard |

**Security:** There is no backend, no auth and no secret to leak. State never leaves the browser. Imported JSON and share links are validated field by field before use (`src/lib/zone-export.ts`). The only raw HTML injection is the JSON-LD block, and its `<` characters are escaped. `next.config.ts` sets `X-Content-Type-Options`, `X-Frame-Options` and `Referrer-Policy` headers.

<a id="structure"></a>

## <img src="https://api.iconify.design/lucide/folder-tree.svg?color=%2310B981" width="22" height="22" alt=""> Structure

```text
zones-world-clock/
    docs/
        images/
            og.png                    social card used by this README
    public/
        images/
            globe-logo.png           globe mark used in the header
        Fevicon.webp                  favicon
        llms.txt                      short site summary for language models
        sw.js                         service worker: precache, offline fallback
    src/
        app/
            about/
                page.tsx              about and contact page
            globals.css               theme tokens, Tailwind, base styles, animations
            layout.tsx                metadata, JSON-LD, fonts, theme provider
            manifest.ts               web app manifest
            not-found.tsx             404 page, no navbar or footer
            opengraph-image.png       Open Graph card
            opengraph-image.alt.txt   card alt text
            page.tsx                  home: views, scrubber and panels
            robots.ts                 robots.txt
            sitemap.ts                sitemap.xml
            twitter-image.png         X card
            twitter-image.alt.txt     card alt text
        components/
            icons/
                index.tsx             all inline SVG icons
            ui/
                overlay-panel.tsx     accessible modal panel with spring motion
                pixel-button.tsx      button and badge primitives
            views/
                compact-view.tsx      grouped compact rows
                grid-view.tsx         card grid
                scroll-view.tsx       reorderable list
                stack-view.tsx        grouped rows
            command-palette.tsx       Ctrl+K quick actions (cmdk)
            dashboard.tsx             focus analytics panel
            error-boundary.tsx        catches render errors per section
            footer.tsx                logo, social links
            grouped-zone-row.tsx      one timezone group row
            logo.tsx                  globe mark through next/image
            meeting-finder.tsx        overlap window and working-hours heatmap
            pomodoro-timer.tsx        timer panel
            pwa-register.tsx          registers the service worker after load
            theme-provider.tsx        next-themes wrapper
            time-scrubber.tsx         pointer and keyboard time travel
            view-switcher.tsx         navigation and menu drawer
            zone-search.tsx           timezone search dialog
            zone-share-panel.tsx      export and import panel
        hooks/
            use-keyboard-shortcuts.ts global shortcut map
            use-pomodoro.ts           Pomodoro store bindings
            use-world-clock.ts        ticking clock and scrub offset
            use-zones-store.ts        zones store bindings
        lib/
            __tests__/
                store-analytics.test.ts
                store-pomodoro.test.ts
                time-utils.test.ts
                zone-export.test.ts
            group-zones.ts            groups zones by UTC offset
            meeting-overlap.ts        overlap window and working-hour helpers
            motion-tokens.ts          shared spring and variant tokens
            site.ts                   site name, URL and author, one source
            store-analytics.ts        focus history in localStorage
            store-pomodoro.ts         Pomodoro state in localStorage
            store.ts                  zones state in localStorage
            structured-data.ts        JSON-LD graph for the layout
            time-of-day.ts            day periods and ambient gradient colors
            time-utils.ts             formatting, offsets, DST helpers
            tz-country-names.ts       country code to name
            tz-metadata.ts            IANA timezone search
            zone-export.ts            validate and encode import and export
            zone-time-export.ts       copy times as text or Markdown
            zones.ts                  Zone type and default zones
        test/
            setup.ts                  in-memory storage shim for Node 26
    .gitignore
    LICENSE
    README.md
    biome.json                        lint and format rules
    next.config.ts                    headers and package import optimization
    package.json                      scripts and dependencies
    pnpm-lock.yaml
    pnpm-workspace.yaml               workspace and postcss override
    postcss.config.mjs
    tsconfig.json
    vitest.config.ts
```

### <img src="https://api.iconify.design/lucide/file-code.svg?color=%233B82F6" width="18" height="18" alt=""> Key files

| File | What it does | Why it exists | How it connects |
|---|---|---|---|
| `src/lib/store.ts` | Holds zones, home, view and format in one external store, persisted to localStorage | The whole app reads the same state without a state library | Read through `use-zones-store.ts`, written by views, panels and import |
| `src/hooks/use-world-clock.ts` | Ticks every second and applies the scrubber offset | One clock for every view | Feeds all four views and the scrubber |
| `src/lib/time-utils.ts` | Formats times, computes offsets, day deltas and DST transitions | Timezone math in one tested place | Used by views, grouping, export and the meeting finder |
| `src/lib/group-zones.ts` | Buckets zones that share a UTC offset | Stack and Mini views show one row per offset | Consumes `time-utils`, used by `page.tsx` |
| `src/lib/zone-export.ts` | Validates payloads and encodes them for links | Imports are untrusted input | Used by the store and the share panel |
| `src/app/layout.tsx` | Metadata, viewport, fonts, providers and JSON-LD | One place for the document shell | Wraps every route |
| `src/lib/site.ts` | Name, URL, description and author | Avoids repeating the same strings in metadata, robots, sitemap and JSON-LD | Imported by app metadata files and `structured-data.ts` |
| `src/components/view-switcher.tsx` | Top navigation and the menu drawer | Holds every mode, theme and tool entry point | Drives `page.tsx` state |

<a id="tech-stack"></a>

## <img src="https://api.iconify.design/lucide/layers.svg?color=%23F59E0B" width="22" height="22" alt=""> Tech stack

| Tool | Role |
|---|---|
| <img src="https://api.iconify.design/simple-icons/nextdotjs.svg" width="18" height="18" alt=""> **Next.js** | App Router, metadata API, generated icon routes |
| <img src="https://api.iconify.design/simple-icons/react.svg?color=%2361DAFB" width="18" height="18" alt=""> **React** | UI and state through external stores |
| <img src="https://api.iconify.design/simple-icons/typescript.svg?color=%233178C6" width="18" height="18" alt=""> **TypeScript** | Strict typing |
| <img src="https://api.iconify.design/simple-icons/tailwindcss.svg?color=%2306B6D4" width="18" height="18" alt=""> **Tailwind CSS** | Theme tokens and utility styling |
| **Motion** | View transitions, panel springs, reorder |
| <img src="https://api.iconify.design/simple-icons/datefns.svg?color=%23770C56" width="18" height="18" alt=""> **date-fns-tz** | Timezone-aware formatting and offsets |
| **Recharts** | Focus chart |
| <img src="https://api.iconify.design/simple-icons/vitest.svg?color=%236E9F18" width="18" height="18" alt=""> **Vitest** | Unit tests for the pure library code |
| <img src="https://api.iconify.design/simple-icons/biome.svg?color=%2360A5FA" width="18" height="18" alt=""> **Biome** | Lint and format |

<a id="how-it-works"></a>

## <img src="https://api.iconify.design/lucide/workflow.svg?color=%2314B8A6" width="22" height="22" alt=""> How it works

1. **Clock:** `use-world-clock.ts` ticks every second, adds the scrubber offset, and hands one `displayTime` to every view. Views format it per zone with `date-fns-tz`.
2. **State:** `store.ts` is a small external store backed by localStorage. Components subscribe through `useSyncExternalStore`, which keeps server and client snapshots separate, so a saved dashboard loads after hydration.
3. **Views:** `group-zones.ts` buckets zones by offset for Stack and Mini. List and Grid render each zone and let you reorder or remove it.
4. **Panels:** Pomodoro and analytics live in their own stores. Completed focus sessions are written to analytics, which the dashboard reads for today, week, month and streak numbers.
5. **Sharing:** `zone-export.ts` validates a payload, encodes it as base64url, and puts it in the URL hash. On load, the hash is imported once and removed from the address bar.

<a id="case-study"></a>

## <img src="https://api.iconify.design/lucide/book-open.svg?color=%230EA5E9" width="22" height="22" alt=""> Case study

**Context:** A personal productivity tool built by Muhammad Tanveer Abbas for people who coordinate across time zones.

**Problem:** Checking the time for a distributed team means opening several converter sites and doing offset math by hand, and planning a meeting on top of that is guesswork.

**Constraints:** No backend and no accounts, so state has to live in the browser. The UI must stay usable offline once installed. It has to run as a static shell on Vercel with no environment variables.

**Approach:** A Next.js App Router app where every feature is a client component over small external stores. The IANA zone list comes from the browser itself. The visual language is a hand-built pixel and neo-brutalist system with 3px borders, hard shadows and uppercase labels.

| Decision | Chosen | Alternative | Reason | Cost of this choice |
|---|---|---|---|---|
| State | localStorage stores | Backend database | No server, no account, works offline | No sync across devices, clearing site data resets the app |
| Time data | Intl plus date-fns-tz | Bundled tzdata and custom math | Correct DST handling with no data package | Depends on the browser's tz database version |
| Clock rendering | Client render after mount | Server render the clock | A prerendered clock is stale and breaks hydration | The zone list appears after JavaScript loads |
| Components | Hand-built pixel primitives | A component library | Unique look, small bundle | Fewer ready-made accessibility patterns |
| Tests | Vitest on pure library code | Full component and E2E tests | Fast and stable | Views and interactions are not covered |

**Outcome:** The app now ships four views, a scrubber, zone search, meeting overlap, a Pomodoro timer with analytics, share and import, a PWA with offline support, and a documented, tested library layer (33 tests).

<a id="learnings"></a>

## <img src="https://api.iconify.design/lucide/lightbulb.svg?color=%23EAB308" width="22" height="22" alt=""> Learnings

| Challenge | What I learned | What I would change |
|---|---|---|
| The clock broke hydration on a prerendered page | Live time must never be part of the first render when the HTML is generated ahead of time | Gate time-dependent UI on mount from the start |
| Timezone math is easy to get subtly wrong | A tested pure library layer pays for itself | Add tests with the fix, not after |
| An unfinished Earth backdrop was never rendered | Unused features rot in the codebase and the README starts lying | Delete or finish a feature before documenting it |
| Node 26 added a `localStorage` global that shadows jsdom | A new runtime global can break an old test environment | Pin the Node version or shim it in the test setup |

<a id="deployment"></a>

## <img src="https://api.iconify.design/lucide/cloud-upload.svg?color=%233B82F6" width="22" height="22" alt=""> Deployment

Deploy to Vercel with no environment variables:

```bash
vercel --prod
```

Then check:

1. [ ] The world clock and the menu work on the production URL
2. [ ] `/manifest.webmanifest`, `/robots.txt`, `/sitemap.xml` and `/llms.txt` respond
3. [ ] The 404 page shows for an unknown URL with status 404
4. [ ] The PWA installs and works offline after one visit

<a id="limitations"></a>

## <img src="https://api.iconify.design/lucide/triangle-alert.svg?color=%23F59E0B" width="22" height="22" alt=""> Limitations

1. No sync across devices. Everything is in one browser's local storage.
2. The Pomodoro timer keeps time through a stored end time, but the in-page ticker only runs while the tab is open.
3. The views and interactions have no automated component or end-to-end tests, only the library layer is covered.
4. Recharts stays on v2. A v3 upgrade is a separate change.

<a id="contributing"></a>

## <img src="https://api.iconify.design/lucide/git-pull-request.svg?color=%2310B981" width="22" height="22" alt=""> Contributing

Make one focused change per pull request and run `pnpm lint`, `pnpm typecheck` and `pnpm test` first. Report security issues privately through GitHub's advisory form on the repository's Security tab.

<a id="license"></a>

## <img src="https://api.iconify.design/lucide/scale.svg?color=%2364748B" width="22" height="22" alt=""> License

Released under the MIT license. See [LICENSE](LICENSE).

<a id="community"></a>

## <img src="https://api.iconify.design/lucide/users.svg?color=%23EC4899" width="22" height="22" alt=""> Community

<a href="https://github.com/MuhammadTanveerAbbas/zones-world-clock"><img src="https://api.iconify.design/lucide/star.svg?color=%23EAB308" width="14" height="14" alt=""> Star the repo</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/zones-world-clock/issues"><img src="https://api.iconify.design/lucide/message-circle.svg?color=%233B82F6" width="14" height="14" alt=""> Feature requests</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/zones-world-clock/releases"><img src="https://api.iconify.design/lucide/rocket.svg?color=%23EF4444" width="14" height="14" alt=""> Releases</a> ·
<a href="https://muhammadtanveerabbas.vercel.app"><img src="https://api.iconify.design/lucide/globe.svg?color=%2310B981" width="14" height="14" alt=""> Website</a> ·
<a href="https://tanveer-resume.netlify.app"><img src="https://api.iconify.design/lucide/file-text.svg?color=%230EA5E9" width="14" height="14" alt=""> Resume</a> ·
<a href="https://linkedin.com/in/muhammadtanveerabbas"><img src="https://api.iconify.design/mdi/linkedin.svg?color=%230A66C2" width="14" height="14" alt=""> LinkedIn</a> ·
<a href="https://github.com/muhammadtanveerabbas"><img src="https://api.iconify.design/mdi/github.svg?color=%23181717" width="14" height="14" alt=""> GitHub</a> ·
<a href="https://x.com/m_tanveerabbas"><img src="https://api.iconify.design/simple-icons/x.svg?color=%23000000" width="14" height="14" alt=""> X</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/zones-world-clock/pulls"><img src="https://api.iconify.design/lucide/code.svg?color=%23F97316" width="14" height="14" alt=""> Contribute</a>
