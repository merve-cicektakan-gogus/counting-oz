# Counting Oz — Sprint Tracker

> Living document. Updated at the start and end of each sprint. Reflects what's actively being built right now.

---

## Current Sprint: Sprint 7 — Card Backgrounds

**Goal:** Let users set a background on any event card — choosing from 12 preset gradient themes or uploading their own photo — to make each event feel personal and visually distinct.

**Sprint started:** 2026-03-29
**Sprint target:** Background picker in AddEventSheet, gradient/image card rendering, EventDetailSheet hero background

### Tasks

| Task | Status | Owner | Notes |
|---|---|---|---|
| Card backgrounds | 🧪 Testing | Claude Code | Build prompt ready. QA checklist (20 tests) + self-review prompt generated. Awaiting Claude Code build → self-review → manual QA. |

---

## Completed Sprints

### ✅ Sprint 6 — Count-Up Mode (completed 2026-03-29)

| Task | Status | Notes |
|---|---|---|
| Count-up mode | ✅ Done | isCountUp flag in data model. getDayCount() in dates.js. Toggle in AddEventSheet. "Day N" card display. Milestones section on home list. |

---

### ✅ Sprint 5 — Edit Event (completed 2026-03-29)

| Task | Status | Notes |
|---|---|---|
| Edit event | ✅ Done | AddEventSheet reused with initialEvent prop. editEvent() in useEvents. clearNotifiedDate() on save. |
| EventDetailSheet redesign | ✅ Done | Compact icon-row actions. Countdown stat as hero. Event name replaces sheet title. |

---

### ✅ Sprint 4 — Polish (completed 2026-03-29)

| Task | Status | Notes |
|---|---|---|
| Archive event | ✅ Done | In-page archive view with restore. 1 bug found + fixed (data flow). Navigation refactored to consistent back-button pattern across all views. |
| Calendar view | ✅ Done | Monthly grid, coloured dots, day tap panel. In-page toggle matching archive pattern. |
| Customise style (Premium) | ✅ Done | Locked field + PremiumModal. customEmoji in data model. Emoji fallback chain on all cards. |

### ✅ Sprint 3 — Notifications (completed 2026-03-28)

| Task | Status | Notes |
|---|---|---|
| Push notifications (check-on-open) | ✅ Done | useNotifications hook, notifications.js dedup util. markNotified hardened with try/catch. |
| Per-event notification settings | ✅ Done | Remind me chips (Off/1d/3d/7d) in AddEventSheet. Async permission request on Save. |
| iOS "Add to Home Screen" banner | ✅ Done | InstallBanner.jsx — 1.5s delay, iOS Safari detection, permanent dismiss. |

### ✅ Sprint 2 — Personality (completed 2026-03-28)

| Task | Status | Notes |
|---|---|---|
| Delete event | ✅ Done | EventDetailSheet + ConfirmDialog. Two-step flow: sheet → centered dialog → instant removal. |
| Count-up mode (days since) | ✅ Done | Past non-recurring events split into "IN THE PAST" section, muted styling. |
| Time view in seconds | ✅ Done | Per-card clock toggle, live setInterval ticker, session-only state. |

### ✅ Sprint 1 — Core Loop (completed 2026-03-27)

| Task | Status | Notes |
|---|---|---|
| Create Event screen | ✅ Done | AddEventSheet.jsx — bottom sheet form |
| Countdown list view (Home screen) | ✅ Done | Home.jsx + EventCard.jsx |
| Date settings (recurring toggle) | ✅ Done | Toggle in form, logic in dates.js |
| useEvents hook | ✅ Done | Centralised localStorage state |
| Toast notification | ✅ Done | Success feedback on save |

### ✅ Sprint 0 — Foundation (completed 2026-03-27)

| Task | Status | Notes |
|---|---|---|
| Create Vite + React project | ✅ Done | ~/Desktop/counting-oz |
| Install Tailwind CSS | ✅ Done | |
| Configure vite-plugin-pwa | ✅ Done | v1.2.0 installed with --legacy-peer-deps (Vite 8 not yet officially supported) |
| Create CLAUDE.md | ✅ Done | |
| Set up folder structure | ✅ Done | /components /pages /hooks /utils |
| Create storage.js | ✅ Done | All localStorage helpers |
| Create dates.js | ✅ Done | date-fns installed |
| Clean up Vite boilerplate | ✅ Done | App renders "Counting Oz — ready" |

---

*Last updated: 2026-03-27*
