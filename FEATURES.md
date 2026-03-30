# Counting Oz — Feature Registry

> Living document. Updated by Feature Brief, Tech Architect, and QA skills after each sprint.
> Statuses: `idea` → `briefed` → `designing` → `building` → `testing` → `done` | `archived`

---

## Must-Have (Core Loop)

| Feature | Tier | Status | Notes |
|---|---|---|---|
| Create event | Free | `testing` | Name, date, type, colour, recurring toggle. Bottom sheet form. |
| Countdown display | Free | `testing` | Sorted by soonest. Today/Tomorrow labels. Count-up for past events. |
| Date settings (recurring) | Free | `testing` | Yearly recurrence. Leap year edge case noted. Loop icon indicator. |
| Delete event | Free | `testing` | Permanent delete via detail sheet. Confirmation prompt. |
| Edit event | Free | `testing` | Edit any field on an existing event. Reuses Add Event sheet pre-filled. Preserves id and createdAt. |
| Time view (in seconds) | Free | `testing` | Per-card toggle. Live ticking. Session-only preference. |
| Archive event | Free | `done` | Soft-hide via detail sheet. In-page archive view with restore. Navigation refactored to consistent back-button pattern. |

## Performance (Core Experience)

| Feature | Tier | Status | Notes |
|---|---|---|---|
| Push notifications | Free | `done` | Check-on-open via Notifications API. No backend needed. Once-per-day per event. |
| Notification settings | Free | `done` | Per-event: Off / 1d / 3d / 7d. UI chip selector in AddEventSheet. Triggers permission prompt on non-zero selection. |
| iOS "Add to Home Screen" prompt | Free | `done` | Bottom banner for first-time iOS Safari users. Required for notifications on iOS. |
| Calendar view | Free | `done` | Monthly grid toggle on home screen. Coloured dots per event. Tap day to see events. |
| Customise style | Premium | `done` | Premium gate UI (locked field + modal). customEmoji field in data model. Emoji fallback chain on all cards. |
| Count-up mode (milestone tracker) | Free | `done` | Intentional count-up from a start date. "Day X" display on main list. isCountUp flag in data model. Milestones section on home list. |

## Delighters (Differentiation)

| Feature | Tier | Status | Notes |
|---|---|---|---|
| Card backgrounds | Premium | `testing` | Preset library (12+ themes, CSS gradients) + photo upload (Canvas compress). cardBackground field in data model. hasBg branch in EventCard. Background hero in EventDetailSheet. QA: 20 tests, self-review prompt generated. |
| Calendar sync | Premium | `idea` | Pull birthdays from phone calendar |
| Customised widget | Premium | `idea` | Requires native app — deferred post-PWA |

## Explicitly Out of Scope (v1)

- Login / signup (using localStorage)
- Home screen widgets (requires native iOS app)
- Social / sharing features
- Backend / cloud sync

---

## Status Change Log

| Date | Feature | Old Status | New Status | Changed By |
|---|---|---|---|---|
| 2026-03-26 | All features | — | `idea` | Initial setup |
| 2026-03-27 | Create event | `idea` | `briefed` | Feature Brief skill |
| 2026-03-27 | Countdown display | `idea` | `briefed` | Feature Brief skill |
| 2026-03-27 | Date settings (recurring) | `idea` | `briefed` | Feature Brief skill |
| 2026-03-27 | Create event | `briefed` | `designing` | Designer skill |
| 2026-03-27 | Countdown display | `briefed` | `designing` | Designer skill |
| 2026-03-27 | Date settings (recurring) | `briefed` | `designing` | Designer skill |
| 2026-03-28 | Delete event | `idea` | `briefed` | Feature Brief skill |
| 2026-03-28 | Count-up (days since) | `idea` | `briefed` | Feature Brief skill |
| 2026-03-28 | Time view (in seconds) | `idea` | `briefed` | Feature Brief skill |
| 2026-03-28 | Delete event | `briefed` | `designing` | Designer skill |
| 2026-03-28 | Count-up (days since) | `briefed` | `designing` | Designer skill |
| 2026-03-28 | Time view (in seconds) | `briefed` | `designing` | Designer skill |
| 2026-03-28 | Delete event | `designing` | `building` | Tech Architect skill |
| 2026-03-28 | Count-up (days since) | `designing` | `building` | Tech Architect skill |
| 2026-03-28 | Time view (in seconds) | `designing` | `building` | Tech Architect skill |
| 2026-03-28 | Delete event | `building` | `testing` | QA Tester skill |
| 2026-03-28 | Count-up (days since) | `building` | `testing` | QA Tester skill |
| 2026-03-28 | Time view (in seconds) | `building` | `testing` | QA Tester skill |
| 2026-03-28 | Push notifications | `idea` | `briefed` | Feature Brief skill |
| 2026-03-28 | Notification settings | `idea` | `briefed` | Feature Brief skill |
| 2026-03-28 | iOS "Add to Home Screen" prompt | `idea` | `briefed` | Feature Brief skill |
| 2026-03-28 | Push notifications | `briefed` | `designing` | Designer skill |
| 2026-03-28 | Notification settings | `briefed` | `designing` | Designer skill |
| 2026-03-28 | iOS "Add to Home Screen" prompt | `briefed` | `designing` | Designer skill |
| 2026-03-28 | Push notifications | `designing` | `building` | Tech Architect skill |
| 2026-03-28 | Notification settings | `designing` | `building` | Tech Architect skill |
| 2026-03-28 | iOS "Add to Home Screen" prompt | `designing` | `building` | Tech Architect skill |
| 2026-03-28 | Push notifications | `building` | `testing` | QA Tester skill |
| 2026-03-28 | Notification settings | `building` | `testing` | QA Tester skill |
| 2026-03-28 | iOS "Add to Home Screen" prompt | `building` | `testing` | QA Tester skill |
| 2026-03-28 | Push notifications | `testing` | `done` | QA passed — 2 warnings, 0 bugs. markNotified hardened with try/catch. |
| 2026-03-28 | Notification settings | `testing` | `done` | QA passed |
| 2026-03-28 | iOS "Add to Home Screen" prompt | `testing` | `done` | QA passed |
| 2026-03-28 | Archive event | `idea` | `briefed` | Feature Brief skill |
| 2026-03-28 | Calendar view | `idea` | `briefed` | Feature Brief skill |
| 2026-03-28 | Customise style | `idea` | `briefed` | Feature Brief skill |
| 2026-03-28 | Archive event | `briefed` | `designing` | Tech Architect skill |
| 2026-03-28 | Calendar view | `briefed` | `designing` | Tech Architect skill |
| 2026-03-28 | Customise style | `briefed` | `designing` | Tech Architect skill |
| 2026-03-29 | Edit event | `idea` | `briefed` | Feature Brief skill |
| 2026-03-29 | Edit event | `briefed` | `designing` | Designer skill |
| 2026-03-29 | Edit event | `designing` | `building` | Tech Architect skill |
| 2026-03-29 | Edit event | `building` | `testing` | QA Tester skill — 24 manual tests, self-review prompt generated |
| 2026-03-28 | Archive event | `designing` | `testing` | QA Tester skill — ❌ ArchivedEvents.jsx bug found and fixed: now uses getArchivedEvents() directly. Self-review: 1 fix, 9 ✅. Ready for manual test. |
| 2026-03-28 | Calendar view | `designing` | `testing` | QA Tester skill |
| 2026-03-28 | Customise style | `designing` | `testing` | QA Tester skill |
| 2026-03-29 | Count-up mode (milestone tracker) | `idea` | `briefed` | Feature Brief skill |
| 2026-03-29 | Count-up mode (milestone tracker) | `briefed` | `designing` | Designer skill |
| 2026-03-29 | Count-up mode (milestone tracker) | `designing` | `building` | Tech Architect skill |
| 2026-03-29 | Count-up mode (milestone tracker) | `building` | `testing` | QA Tester skill — 22 manual tests, self-review prompt generated |
| 2026-03-29 | Count-up mode (milestone tracker) | `testing` | `done` | QA passed |
| 2026-03-29 | Card backgrounds | `idea` | `briefed` | Feature Brief skill |
| 2026-03-29 | Card backgrounds | `briefed` | `designing` | Designer skill |
| 2026-03-29 | Card backgrounds | `designing` | `building` | Tech Architect skill |
| 2026-03-29 | Card backgrounds | `building` | `testing` | QA Tester skill — 20 manual tests, self-review prompt generated |

---

*Last updated: 2026-03-26*
