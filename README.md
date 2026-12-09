# Aria — virtual assistant dashboard

A calm, responsive virtual-assistant workspace: urgent email, today's calendar and
the tasks that actually need you, all on one screen.

**Phase 1 is UI-only.** Every screen runs on local mock data so the product can be
reviewed end to end before auth and integrations are wired up.

## Stack

| Layer      | Choice                                      |
| ---------- | ------------------------------------------- |
| Framework  | Next.js 16 (App Router, TypeScript strict)  |
| Styling    | Tailwind CSS v4 with `@theme` design tokens |
| Fonts      | Plus Jakarta Sans (display) + Inter (body)  |
| Icons      | `lucide-react`                              |
| Package mgr| pnpm (`corepack pnpm`)                      |
| Auth       | Deferred to Phase 2 (Auth.js)               |

No chart or UI component libraries — sparkline, bars and primitives are hand-built.

## Scripts

```bash
corepack pnpm install     # install dependencies
corepack pnpm dev         # http://localhost:3000
corepack pnpm build       # production build
corepack pnpm start       # serve the production build
corepack pnpm typecheck   # tsc --noEmit
```

## Routes

| Route        | What it is                                                        |
| ------------ | ----------------------------------------------------------------- |
| `/dashboard` | Main overview: urgent attention, email, calendar, tasks, insights |
| `/email`     | Three-pane mail workspace: folders, unread-first list, reading pane and inline composer |
| `/calendar`  | Working month, week and day calendar with Aria planning            |
| `/tasks`     | List + board task workspace: smart lists, projects, checklists, repeats and Aria planning |
| `/reports`   | Interactive time-saved reports: ranges, focus chart, category breakdown, highlights and Aria suggestions |
| `/settings`  | Profile, working preferences, connected accounts, quiet hours     |
| `/login`     | Presentational sign-in (mock submit; Auth.js in Phase 2)          |

## Design system

Tokens live in `src/app/globals.css` under `@theme`:

- Canvas `#F2F2FE`, floating navy sidebar `#08153C` (28px radius)
- Primary `#4B71FA`, soft `#799DFC`, periwinkle `#BAC0F3`, violet `#5A43AD`
- Success `#40C080`, amber `#EBAB40`, urgent `#F04438`
- White cards (24px radius) with a soft navy-tinted shadow

## Layout behaviour

- **≥1280px** — sidebar + four dashboard columns, cards fill the viewport height and
  lists render only the rows that fit (`useFitCount` + `ResizeObserver`), with a
  "showing N of M" footer.
- **1024–1279px** — sidebar stays, dashboard becomes a scrolling 2×2 grid.
- **<1024px** — stacked cards with natural heights; the sidebar becomes a slide-over
  drawer from the top bar.
- The shell locks to `100dvh` on desktop; section pages scroll inside it.

## Structure

```
src/
  app/
    (app)/            # shell layout + dashboard, email, calendar, tasks, reports, settings
    login/            # standalone auth screen
    layout.tsx        # fonts, metadata, toast provider
    globals.css       # Tailwind v4 import, tokens, utilities
  components/
    shell/            # sidebar, mobile nav, brand, headers, notifications, user menu
    dashboard/        # urgent attention, three panels, insights
    sections/         # email, calendar and task workspaces, settings, login
    ui/               # panel, avatar, badge, icon tile, popover, toast, stat tile
  hooks/              # useFitCount (height-aware list rendering)
  lib/
    mock/             # seed data + selectors (single source of truth)
    session.ts        # mock session — swap for Auth.js `auth()` in Phase 2
    types.ts, tone.ts, utils.ts
```

## Phase 2 plan

- Auth.js (Google + magic link), real session and workspace roles
- Gmail/Outlook and Google/Outlook Calendar two-way sync
- AI reply drafting, snooze/send-later, follow-up scheduling
- Task creation from email, meetings and voice notes
- Live reporting, exports and team rollups
