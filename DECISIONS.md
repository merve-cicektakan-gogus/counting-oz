# Counting Oz — Decision Log

> Every significant product, technical, or design decision gets logged here with rationale.
> Skills write to this file when a decision is made. Never delete entries — mark them superseded if changed.

---

## How to Read This Log

- **Status:** `active` = current decision | `superseded` = replaced by a newer decision
- **Made by:** which skill or person made the call

---

## Product Decisions

| Date | Decision | Why | Alternatives Considered | Status | Made By |
|---|---|---|---|---|---|
| 2026-03-26 | Build as PWA, not native app | Fastest path to ship; no App Store needed; iOS 16.4+ supports Web Push | React Native + Expo (too complex for v1) | `active` | PM |
| 2026-03-26 | No login / signup in v1 | Reduces friction; localStorage sufficient for single-device use | Supabase auth (too much infra) | `active` | PM |
| 2026-03-29 | Edit reuses AddEventSheet (pre-filled) rather than a separate EditEventSheet | No duplicate UI; single source of truth for the form; less code to maintain | Separate EditEventSheet component (unnecessary duplication) | `active` | Feature Brief |
| 2026-03-29 | Edit preserves event id and createdAt | Prevents broken references and preserves event history; edit ≠ delete + recreate | Generate new id on edit (breaks dedup keys, changes sort origin) | `active` | Feature Brief |
| 2026-03-29 | Notification dedup key cleared on edit | Ensures updated reminder timing takes effect immediately after save | Keep old dedup key (user would miss reminders if they changed the date) | `active` | Feature Brief |
| 2026-03-29 | AddEventSheet made edit-aware via initialEvent prop (not a separate EditEventSheet) | Single component, no duplicated form logic; title and save behaviour change based on prop | Separate EditEventSheet component (doubles the form code) | `active` | Tech Architect |
| 2026-03-29 | editingEvent state lives in Home.jsx | Same pattern as selectedEvent; Home owns all sheet state; keeps AddEventSheet stateless about mode | editingEvent state inside AddEventSheet (creates tight coupling) | `active` | Tech Architect |
| 2026-03-29 | date input min constraint removed in edit mode | Users editing a past birthday must be able to select past dates | Always enforce min=today (blocks editing historical events) | `active` | Tech Architect |
| 2026-03-29 | clearNotifiedDate(eventId) added to notifications.js | Keeps dedup logic in one place; consistent with getNotifiedDates/markNotified pattern | Inline localStorage in Home.jsx (breaks single responsibility) | `active` | Tech Architect |
| 2026-03-26 | Skip home screen widgets | Requires native WidgetKit (Swift) — incompatible with PWA | Scriptable JS widgets (too nerdy for users) | `active` | PM |
| 2026-03-26 | Free tier is genuinely useful | Users must get value before paying — core countdown + notifications free | Freemium-only (kills adoption) | `active` | PM |
| 2026-03-29 | Count-up cards placed in "Milestones" section above countdowns on home list | Top placement = celebration; avoids confusion with the muted "IN THE PAST" section; visually separates two fundamentally different use cases | Integrate count-up cards into main countdown list sorted by dayCount (loses the visual distinction) | `active` | Designer |
| 2026-03-29 | Count-up mode is intentional (isCountUp flag), not automatic | Auto-converting all past events to count-up would re-style forgotten events (wrong intent). The flag ensures only events the user deliberately set up as milestones get celebratory display | Auto-detect all past events as count-up (confuses forgotten dates with milestones) | `active` | Feature Brief |
| 2026-03-29 | Card backgrounds scoped to Premium tier | Consistent with existing customisation-as-Premium strategy (custom emoji is Premium); backgrounds are a strong visual differentiator suited to a paid upgrade | Free for all (reduces Premium value proposition) | `active` | Feature Brief |
| 2026-03-29 | Preset backgrounds stored as bundled keys, not in localStorage | Preset images are part of the app bundle — only a key string (e.g. "preset-confetti") is stored in the event object; eliminates storage cost for the most common use case | Store preset image data in localStorage (wastes 5MB limit) | `active` | Feature Brief |
| 2026-03-29 | Preset backgrounds are CSS gradients, not image files | No image assets to bundle or load; gradients render instantly; zero storage cost; can be upgraded to real images later without changing the data model | Bundled JPEG files (requires file creation, larger bundle, loading state) | `active` | Tech Architect |
| 2026-03-29 | getBackgroundSrc() returns a CSS background-image value string (gradient or url()) | Unified interface for both presets and uploads; EventCard and EventDetailSheet both use style={{ backgroundImage: bgSrc }} | Separate code paths for gradients vs images in every component | `active` | Tech Architect |
| 2026-03-29 | cardBackground stored as null | preset-id string | base64 data URL | Three-state field: null = no bg, string without 'data:' = preset, string starting with 'data:' = uploaded photo; distinguishable without a separate type field | Separate cardBackground + cardBackgroundType fields (more complex, unnecessary) | `active` | Tech Architect |
| 2026-03-29 | hasBg branch in EventCard wraps ALL existing card JSX without modifying it | Existing card code (with isCountUp, seconds-mode, muted styling) is fully preserved; no risk of regressions; background is a clean additive branch | Modify existing card in-place with nested conditionals (high regression risk) | `active` | Tech Architect |
| 2026-03-29 | Image upload compressed via Canvas API (max 600px, JPEG 0.7) before localStorage | Canvas API is built-in; no library needed; reduces a 3MB iPhone photo to ~20-40KB; keeps localStorage within safe limits | Full-resolution storage (crashes localStorage); IndexedDB (adds complexity) | `active` | Tech Architect |
| 2026-03-29 | Background cards use fixed h-24 height instead of auto | Image backgrounds require a predictable canvas; auto-height produces inconsistent card sizes across devices | Auto height (card grows with content) | `active` | Designer |
| 2026-03-29 | Preset backgrounds implemented as files in /public/backgrounds/ (or CSS gradient fallback) | Small optimised JPEGs are simpler to bundle than SVG patterns; if image files aren't available, CSS gradients provide a clean fallback with zero storage cost | Inline SVG patterns (complex to maintain); full-resolution images (too large) | `active` | Designer |
| 2026-03-29 | Seconds mode (clock toggle) hidden on background cards | Fixed-height card with background image has no room for the expanded ticker row without obscuring the image | Show seconds mode on background cards (layout breaks) | `active` | Designer |
| 2026-03-29 | New utility file src/utils/backgrounds.js holds PRESETS array and getBackgroundSrc() | Keeps preset data and background resolution logic out of components; single source of truth for all background-related constants | Inline in EventCard (duplicated if used elsewhere) | `active` | Designer |
| 2026-03-29 | Uploaded images must be resized/compressed before localStorage storage | Raw photos from iPhone can be 2–5MB each; localStorage limit is ~5MB total; images must be downscaled (e.g. max 800px wide, JPEG quality 0.7) before being stored as base64 | Store full-resolution uploads (risks crashing localStorage) | `active` | Feature Brief |
| 2026-03-29 | Milestone notifications at round numbers (Day 100, Day 365) deferred to v2 | Too complex for v1 — requires tracking per-milestone dedup state; recurring anniversary notification covers the yearly case | Include milestone notifications in v1 (adds significant notification logic complexity) | `active` | Feature Brief |
| 2026-03-28 | Notifications use check-on-open, not server push | No backend in v1; check-on-open via Notifications API works without VAPID server. Limitation: user must open app on notification day | True Web Push with VAPID server (requires backend — deferred to v2) | `active` | Feature Brief |
| 2026-03-28 | Notification settings changed from Premium to Free | Core loop requires notifications to work for the North Star Metric; gating it Premium would kill the key engagement driver | Keep as Premium (misaligned with "free tier is genuinely useful" principle) | `active` | Feature Brief |
| 2026-03-28 | Archive uses detail sheet (not swipe) | Consistent with Delete UX already established; avoids conflicting gestures | Swipe-to-archive (conflicts with scroll) | `active` | Feature Brief |
| 2026-03-28 | Customise Style scoped to emoji-only for v1 | Highest-value, lowest-complexity customisation; font/layout options too complex for v1 | Full theme customisation (deferred) | `active` | Feature Brief |
| 2026-03-28 | Premium gate is UI-only (no billing in v1) | Sets up paywall surface for future billing; shows locked features to drive upgrade intent | No Premium UI until billing is ready (misses conversion opportunity) | `active` | Feature Brief |
| 2026-03-28 | Calendar view as toggle (not separate route) | Home screen context preserved; no navigation overhead; simpler implementation | Separate /calendar route (unnecessary for a single-screen app) | `active` | Feature Brief |

## Technical Decisions

| Date | Decision | Why | Alternatives Considered | Status | Made By |
|---|---|---|---|---|---|
| 2026-03-26 | Vite + React (not Create React App) | CRA deprecated; Vite is faster and modern | Next.js (overkill for a PWA with no SSR needs) | `active` | Tech Architect |
| 2026-03-26 | localStorage only (no backend) | Zero infra cost; sufficient for v1 single-device use | Supabase, Firebase (adds complexity and cost) | `active` | Tech Architect |
| 2026-03-26 | vite-plugin-pwa for service worker | Best-in-class PWA support for Vite | Manual service worker (error-prone) | `active` | Tech Architect |
| 2026-03-26 | Tailwind CSS for styling | Utility-first; consistent with design system; no CSS overhead | CSS modules, styled-components | `active` | Tech Architect |
| 2026-03-26 | date-fns for date logic | Lightweight, tree-shakeable | Moment.js (too heavy), Luxon (less common) | `active` | Tech Architect |
| 2026-03-27 | lucide-react for icons | Already in standard Vite+React setups; consistent icon style | Heroicons, Phosphor (less common in ecosystem) | `active` | Tech Architect |
| 2026-03-27 | react-router-dom for routing | Already decided in stack; BrowserRouter wraps App | Hash routing (worse for PWA) | `active` | Tech Architect |
| 2026-03-27 | useEvents custom hook for state | Centralises all localStorage reads/writes; keeps pages clean | useState + direct storage calls in components (messy at scale) | `active` | Tech Architect |
| 2026-03-27 | Inline style for accent colour (not Tailwind dynamic) | Tailwind can't generate dynamic colour classes at runtime; inline style={{ color }} is the correct approach | Tailwind dynamic classes (don't work without safelist) | `active` | Tech Architect |
| 2026-03-28 | EventDetailSheet for delete (not swipe) | Tap-to-open detail sheet is more discoverable on mobile than swipe-to-delete; also provides a natural place for future edit functionality | Swipe gesture (less discoverable, conflicts with scroll) | `active` | Tech Architect |
| 2026-03-28 | ConfirmDialog as centered modal (not second sheet) | Appears over the detail sheet for clear visual hierarchy; a second bottom sheet would feel nested and confusing | Second bottom sheet | `active` | Tech Architect |
| 2026-03-28 | Seconds mode state in EventCard (useState) | Session-only preference per card; no persistence needed; keeping state local avoids polluting useEvents | Global state / localStorage | `active` | Tech Architect |
| 2026-03-28 | setInterval in EventCard for seconds ticker | Simple, no extra library; cleaned up on unmount and when seconds mode is toggled off | requestAnimationFrame (overkill for 1s interval) | `active` | Tech Architect |
| 2026-03-28 | differenceInSeconds from date-fns for seconds countdown | Already installed; tree-shakeable; exact same pattern as existing date-fns usage | Custom manual calculation (error-prone) | `active` | Tech Architect |
| 2026-03-28 | Notifications API (not Web Push) for check-on-open | No VAPID server needed; fires when user opens app; sufficient for v1 | Web Push (requires backend) | `active` | Tech Architect |
| 2026-03-28 | 'counting-oz-notified-dates' localStorage key for dedup | Simple object { [eventId]: dateString }; prevents multiple notifications per event per day | In-memory only (resets on close) | `active` | Tech Architect |
| 2026-03-28 | Notification permission requested at Save time (not on load) | iOS best practice: request only after user has shown intent (chose a non-zero notify setting) | Ask on first app open (kills conversion) | `active` | Tech Architect |
| 2026-03-28 | iOS install banner as component (not hook) | Has its own visual state and dismiss logic; cleaner as a self-contained component | Hook with portal (unnecessary complexity) | `active` | Tech Architect |
| 2026-03-28 | useNotifications hook called in Home.jsx | Main screen = main entry point; runs once on mount via useEffect([]) | App.jsx (too early, before events load) | `active` | Tech Architect |
| 2026-03-28 | Calendar state (calendarView, currentMonth, selectedDay) in Home.jsx | Keeps calendar a view mode of Home; CalendarView is a pure presentational component; no extra router state needed | Separate /calendar route (unnecessary) | `active` | Tech Architect |
| 2026-03-28 | CalendarView as presentational component with all state from parent | Cleaner separation; Home owns the data; CalendarView just renders | CalendarView with internal state (harder to integrate with EventDetailSheet) | `active` | Tech Architect |
| 2026-03-28 | date-fns used for calendar grid generation | Already installed; covers all needed functions: startOfMonth, eachDayOfInterval, getDay, isSameDay, format, isToday | react-calendar library (unnecessary dep; less styling control) | `active` | Tech Architect |
| 2026-03-28 | Recurring events on calendar: match month+day, ignore year | Yearly recurring means the event appears on same month/day every year; correct for birthdays and anniversaries | Show only in the event's original year (breaks recurring intent) | `active` | Tech Architect |
| 2026-03-29 | isCountUp flag defaults to false; read everywhere as `event.isCountUp ?? false` | Backwards-compatible — existing events in localStorage have no isCountUp key; null-coalescing ensures they behave as countdown events without a migration | Migrate existing events on load (unnecessary complexity; default false is safe) | `active` | Tech Architect |
| 2026-03-29 | getDayCount returns Day 1 on the start date (differenceInDays + 1) | Day 0 would feel wrong to users; "Day 1" on the start date is natural and celebratory | 0-indexed (Day 0 on start) — confusing, not human-friendly | `active` | Tech Architect |
| 2026-03-29 | Count-up toggle lives in AddEventSheet state (not Home.jsx) | isCountUp is form state; AddEventSheet already owns all form state (name, date, type, color, etc.); no reason to lift it further | Lift to Home.jsx (unnecessary for a field that only matters inside the form) | `active` | Tech Architect |
| 2026-03-29 | Home.jsx splits events into countUpEvents + countdownEvents arrays before rendering | Clean separation for two distinct list sections; avoids conditional logic scattered through JSX; past/upcoming split only applies to countdown events | Single array with conditional rendering (harder to maintain) | `active` | Tech Architect |
| 2026-03-28 | ArchivedEvents page reads getArchivedEvents() directly with local useState | Archive page is read-heavy, unarchive is one-way; no need for full useEvents hook complexity | Add to useEvents hook (adds unnecessary complexity for a secondary screen) | `active` | Tech Architect |
| 2026-03-28 | PremiumModal as standalone component (same pattern as ConfirmDialog) | Reusable; decoupled from AddEventSheet; clear z-index layer | Inline JSX in AddEventSheet (harder to reuse later) | `active` | Tech Architect |
| 2026-03-28 | customEmoji stored as empty string default, not undefined | Consistent field presence in localStorage; avoids undefined checks; `event.customEmoji \|\| TYPE_EMOJI[type]` naturally handles empty string | Undefined/omitted (requires hasOwnProperty checks) | `active` | Tech Architect |

## Design Decisions

| Date | Decision | Why | Alternatives Considered | Status | Made By |
|---|---|---|---|---|---|
| 2026-03-26 | System fonts over custom fonts | Native iOS feel; zero loading delay | Inter, DM Sans (add bundle weight) | `active` | Designer |
| 2026-03-26 | Accent colour per event, neutral shell | Visual clarity; each event feels personal without chaos | Brand colour everywhere (too corporate) | `active` | Designer |
| 2026-03-26 | Bottom sheet modals for forms | iOS native pattern; preserves context | Full-page navigation (breaks mental model) | `active` | Designer |
| 2026-03-29 | EventDetailSheet actions changed from 3 stacked full-width buttons to compact 3-column icon row | Stacked buttons dominated the sheet visually — PM feedback that buttons looked more important than the event details. Icon row is present but subordinate; content becomes the hero | Keep stacked buttons (discoverability OK, but visual hierarchy broken); "..." overflow menu (too hidden — Archive/Delete become hard to find) | `active` | Designer |
| 2026-03-29 | Countdown stat added to EventDetailSheet as hero number | The core value of the app (days countdown) was only shown on the home list cards, not on the detail sheet. Surfacing it here reinforces the app's purpose and fills the content area with meaning | Omit countdown from detail sheet (missed opportunity to show value) | `active` | Designer |
| 2026-03-29 | EventDetailSheet title removed; event name takes the heading role | Removes the redundant "Event Details" header string — the event name in large bold text is self-explanatory and puts the user's content front-and-centre | Keep "Event Details" header (wastes the most prominent spot at the top) | `active` | Designer |

---

*Last updated: 2026-03-26*
