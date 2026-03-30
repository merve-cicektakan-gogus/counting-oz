# Counting Oz — Claude Code Context

> Read this file at the start of every session. It tells you everything about this project so you never have to ask the PM basic questions.

---

## What This App Is

**Counting Oz** is a Progressive Web App (PWA) countdown tracker for important personal dates — birthdays, anniversaries, milestones. Users add events with a name, date, colour, and optional recurrence. The app shows a live countdown and sends push notifications before the event.

**Core value:** Never miss a birthday again. Fast, personal, beautiful.

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Vite + React 18 | Modern, fast, no CRA bloat |
| Styling | Tailwind CSS | Utility-first, consistent with design system |
| PWA | vite-plugin-pwa | Service worker + Web Manifest |
| Storage | localStorage | No backend in v1 |
| Dates | date-fns | Lightweight date utility |
| Icons | lucide-react | Clean, consistent icon set |
| Routing | react-router-dom | Client-side navigation |

---

## Folder Structure

```
/src
  /components     # Reusable UI components (EventCard, Button, Modal, etc.)
  /pages          # Full screens (Home, AddEvent, ArchivedEvents, etc.)
  /hooks          # Custom React hooks (useEvents, useNotifications, etc.)
  /utils          # Pure functions (storage.js, dates.js, notifications.js)
  App.jsx         # Root component + router
  main.jsx        # Entry point
```

---

## Data Model

```js
// Event — stored as array in localStorage under key 'counting-oz-events'
{
  id: string,              // crypto.randomUUID()
  name: string,            // "Mom's Birthday"
  date: string,            // ISO date: "2026-05-15"
  type: 'birthday' | 'anniversary' | 'custom',
  color: string,           // hex: "#F43F5E"
  isRecurring: boolean,    // true = repeats yearly
  isArchived: boolean,     // true = hidden from main list
  notifyDaysBefore: number, // 0 = off, 1 / 3 / 7
  createdAt: string        // ISO datetime
}
```

---

## Storage Helpers (src/utils/storage.js)

All localStorage access goes through these functions:

```js
getEvents()           // returns Event[]
saveEvent(event)      // adds or updates an event
deleteEvent(id)       // removes event by id
updateEvent(id, patch) // partial update
getArchivedEvents()   // returns archived events only
```

---

## Design System

Refer to `DESIGN.md` in the project root for:
- Full colour palette (neutral shell + 8 accent colours)
- Typography scale
- Spacing rules
- Tailwind component patterns (EventCard, Button, Input, Modal, EmptyState)

**Key rules:**
- Mobile-first: design for 390px width (iPhone 12)
- Neutral backgrounds (white / gray-50), accent colours only on events
- Minimum 48px tap targets everywhere
- System fonts always (no custom fonts)
- `rounded-xl` on cards, `rounded-2xl` on sheets

---

## Current State

See `SPRINT.md` for what's been built and what's in progress.
See `FEATURES.md` for full feature registry with statuses.

---

## Key Patterns (established Sprint 1)

- **Accent colours:** Always use `style={{ color: event.color }}` or `style={{ backgroundColor: event.color }}` — never Tailwind dynamic colour classes (they don't generate at runtime)
- **State management:** Use custom hooks in `/src/hooks/` for all localStorage interactions — never call storage.js directly from pages
- **Icons:** Use `lucide-react` throughout — import named icons e.g. `import { Plus, X, RefreshCw } from 'lucide-react'`
- **Bottom sheets:** Controlled by `isOpen` boolean state in parent; backdrop tap closes sheet

## Key Patterns (established Sprint 3)

- **Notifications API:** Always guard with `typeof Notification !== 'undefined'` before any access — Safari on older iOS doesn't support it
- **Notification permission:** Request only after user has shown intent (non-zero notifyDaysBefore setting + tap Save). Never ask on page load.
- **Notification dedup:** Use localStorage key `'counting-oz-notified-dates'` (object `{ [eventId]: "YYYY-MM-DD" }`) to prevent firing more than once per event per day
- **iOS detection:** Use `navigator.userAgent` check for iPhone/iPad/iPod + Safari (exclude CriOS/FxiOS). Check `window.navigator.standalone === true` to detect installed PWA.
- **notifications.js util:** Pure functions `getNotifiedDates()` and `markNotified(eventId)` live in `/src/utils/notifications.js`
- **useNotifications hook:** Runs once on Home mount via `useEffect([], [])`. Uses `getAllEvents()` (not `getEvents()`) and filters internally.

## Key Patterns (established Sprint 4)

- **Archive:** `archiveEvent(id)` and `unarchiveEvent(id)` live in `useEvents` hook, both call `updateEvent(id, patch)` from storage.js. ArchivedEvents page (`/archived` route) reads `getArchivedEvents()` directly with local `useState` — it does NOT use the `useEvents` hook.
- **Calendar:** `CalendarView` is a fully presentational component — all state (calendarView, currentMonth, selectedDay) lives in `Home.jsx`. Import from date-fns: `startOfMonth`, `endOfMonth`, `eachDayOfInterval`, `getDay`, `addMonths`, `subMonths`, `format`, `isSameDay`, `parseISO`, `isToday`. For recurring events on the calendar, match `month + day` only (ignore year).
- **customEmoji:** Stored as `''` (empty string) by default on every event object. Emoji fallback chain everywhere: `event.customEmoji || TYPE_EMOJI[event.type] || '⭐'`. The Premium gate is UI-only — no billing logic.
- **PremiumModal:** Standalone component matching ConfirmDialog pattern. z-index `z-[60]` to appear above sheets. Dismiss by tapping backdrop or "Got it" button.
- **Data model update (Sprint 4):** Event objects now include `customEmoji: string` (empty string = no custom emoji set).

---

## Key Patterns (established Sprint 5)

- **Edit Event:** `AddEventSheet` accepts an optional `initialEvent` prop. When set, the form pre-fills, title shows "Edit Event", and `onSave` is wired to `editEvent` in the parent. When null, behaves as "New Event". The `editingEvent` state lives in `Home.jsx` alongside `selectedEvent`.
- **editEvent hook function:** `editEvent(id, updatedFields)` in `useEvents` calls `updateEvent(id, patch)` then refreshes state. Preserves `id`, `createdAt`, and `isArchived`.
- **Notification dedup on edit:** After saving an edit, call `clearNotifiedDate(eventId)` from `notifications.js` to reset the dedup key so updated reminder timing fires correctly.
- **Toast message:** `Home.jsx` manages a `toastMessage` string alongside `showToast` boolean. "🎉 Event added!" for creates, "✏️ Event updated!" for edits.
- **Date input min:** Only enforce `min={TODAY}` in add mode (`!initialEvent`). In edit mode, allow past dates so users can edit historical birthdays.

## Key Patterns (established Sprint 6)

- **isCountUp field:** Event objects now include `isCountUp: boolean` (default `false`). Existing events without this field are treated as `false` via `event.isCountUp ?? false` everywhere.
- **getDayCount(startDateStr):** Pure function in `dates.js`. Returns `differenceInDays(today, start) + 1` so the start date itself = Day 1. Always clamp display to `Math.max(1, getDayCount(...))`.
- **AddEventSheet count-up toggle:** `isCountUp` state lives in AddEventSheet. When true: date label → "Start Date", `min` constraint removed, save disabled if date is in future, `isCountUp` included in `onSave` payload.
- **Home.jsx event split:** `countUpEvents = allActive.filter(e => e.isCountUp)` rendered in a "Milestones" section at the top. `countdownEvents = allActive.filter(e => !e.isCountUp)` feed the existing upcoming/past sections. The two arrays never mix.
- **EventCard count-up branch:** When `event.isCountUp`, right column shows "Day" label + dayCount number. Date line shows "Since [date]". No muted/opacity styling applied regardless of date being in the past.
- **EventDetailSheet count-up stat:** When `event.isCountUp`, stat block shows "Day / N / and counting 🎯" instead of the days-to-go block.
- **Data model update (Sprint 6):** Event objects now include `isCountUp: boolean` (false = standard countdown).

## Key Patterns (established Sprint 7)

- **cardBackground field:** Event objects now include `cardBackground: string | null`. `null` = no background. A string starting with `"data:"` = uploaded photo (compressed base64). Any other string = a preset ID (e.g. `"preset-confetti"`).
- **backgrounds.js util:** `src/utils/backgrounds.js` exports `PRESETS` (array of `{ id, label, bg }` where `bg` is a CSS gradient string) and `getBackgroundSrc(cardBackground)` which returns a CSS `background-image` value string or `null`.
- **EventCard hasBg branch:** `const hasBg = !!getBackgroundSrc(event.cardBackground)`. When `true`, renders a fixed `h-24` full-bleed background card with white text and gradient scrim. When `false`, renders the existing card exactly unchanged. Clock/seconds toggle is hidden on background cards.
- **EventDetailSheet background hero:** When `hasBg`, the top of the sheet shows a `h-44` image block with a bottom-to-top gradient and white text. The existing hero block (handle bar + emoji + name + date) shows when no background.
- **Image compression:** Uploaded photos are compressed via Canvas API (`max 600px`, `JPEG 0.7`) before being stored as base64. This keeps individual uploads to ~20-40KB.
- **Premium gate:** Preset tiles and Upload tile both trigger `showBgPremiumModal` state → `PremiumModal`. The "None" tile is always free.
- **Data model update (Sprint 7):** Event objects now include `cardBackground: string | null`.

## What NOT To Do

- Do not introduce a backend, database, or auth system
- Do not add new npm packages without flagging it first
- Do not modify files outside the current feature's scope
- Do not use CSS modules or styled-components — Tailwind only
- Do not use `any` types if TypeScript is ever introduced
- Do not build widgets (requires native Swift — not possible in a PWA)

---

## How To Work With This Codebase

1. Read this file first
2. Check `SPRINT.md` to understand the current task
3. Check `FEATURES.md` for the feature's status and scope
4. Check `DESIGN.md` for exact Tailwind classes and component patterns
5. Build only what's in scope — ask before expanding
6. After completing a feature, summarise in plain English what you built

---

*Last updated: 2026-03-26*
