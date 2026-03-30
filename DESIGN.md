# Counting Oz — Design System

> Living document. Updated by the Designer skill whenever a new pattern is established or an existing one evolves. Claude Code reads this for all styling decisions.

---

## Aesthetic Direction

**iOS-native, warm, minimal.** Feels like it shipped with the phone. Soft shadows, rounded cards, generous white space. Each event's accent colour is the hero — the app shell stays neutral.

---

## Colour Palette

### Neutral Shell
| Token | Tailwind | Hex | Usage |
|---|---|---|---|
| Background | `bg-white` | #FFFFFF | Primary screen background |
| Surface | `bg-gray-50` | #F9FAFB | Section backgrounds, input defaults |
| Subtle | `bg-gray-100` | #F3F4F6 | Cards, chips, disabled states |
| Border | `border-gray-200` | #E5E7EB | Dividers, input borders |
| Text Primary | `text-gray-900` | #111827 | Headings, primary content |
| Text Secondary | `text-gray-600` | #4B5563 | Supporting text, labels |
| Text Muted | `text-gray-400` | #9CA3AF | Placeholders, metadata |

### User Accent Colours (per event)
| Name | Tailwind | Hex |
|---|---|---|
| Rose | `rose-500` | #F43F5E |
| Sky | `sky-500` | #0EA5E9 |
| Amber | `amber-500` | #F59E0B |
| Emerald | `emerald-500` | #10B981 |
| Violet | `violet-400` | #A78BFA |
| Cyan | `cyan-500` | #06B6D4 |
| Orange | `orange-400` | #FB923C |
| Pink | `pink-500` | #EC4899 |

### System Feedback
| State | Background | Text |
|---|---|---|
| Success | `bg-emerald-100` | `text-emerald-700` |
| Error/Destructive | `bg-red-100` | `text-red-700` |
| Disabled | `bg-gray-100` | `text-gray-400` |

---

## Typography

**Font:** System fonts (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`)

| Role | Tailwind | Size | Weight |
|---|---|---|---|
| Page title | `text-3xl font-bold` | 30px | 700 |
| Section heading | `text-xl font-semibold` | 20px | 600 |
| Card title | `text-base font-semibold` | 16px | 600 |
| Body | `text-base` | 16px | 400 |
| Supporting | `text-sm` | 14px | 400 |
| Label/meta | `text-xs` | 12px | 400 |

---

## Spacing

All spacing follows Tailwind's 4px grid.

| Use | Tailwind | px |
|---|---|---|
| Screen edge padding | `px-4` | 16px |
| Card padding | `p-4` | 16px |
| Section padding | `px-4 py-6` | 16/24px |
| Between cards | `gap-3` | 12px |
| Between sections | `gap-6` | 24px |
| Bottom safe area | `pb-6` | 24px min |

---

## Border Radius

| Use | Tailwind |
|---|---|
| Small elements (badges, inputs) | `rounded-lg` (8px) |
| Cards | `rounded-xl` (12px) |
| Large containers, sheets | `rounded-2xl` (16px) |
| Circles (avatars, colour swatches) | `rounded-full` |

---

## Shadows

| Use | Tailwind |
|---|---|
| Cards, list items | `shadow-sm` |
| Modals, sheets | `shadow-lg` |
| Floating buttons | `shadow-md` |

---

## Component Patterns

### Event Card
```jsx
<div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
  <div className="flex items-center gap-3">
    <div className="w-12 h-12 rounded-full flex items-center justify-center"
         style={{ backgroundColor: `${color}20` }}>
      <span className="text-xl">{emoji}</span>
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-base font-semibold text-gray-900 truncate">{name}</p>
      <p className="text-sm text-gray-500">{formattedDate}</p>
    </div>
    <div className="text-right">
      <p className="text-xl font-bold" style={{ color }}>{days}</p>
      <p className="text-xs text-gray-400">days</p>
    </div>
  </div>
</div>
```

### Primary Button
```jsx
<button className="w-full px-4 py-3 rounded-xl font-semibold text-base text-white
  active:opacity-90 transition-opacity"
  style={{ backgroundColor: accentColor }}>
  {label}
</button>
```

### Secondary Button
```jsx
<button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-xl
  font-semibold text-base active:bg-gray-200 transition-colors">
  {label}
</button>
```

### Text Input
```jsx
<input className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl
  text-base placeholder-gray-400 focus:bg-white focus:outline-none
  focus:border-[accentColor] transition-colors" />
```

### Bottom Sheet Modal
```jsx
<div className="fixed inset-0 bg-black/30 flex items-end z-50">
  <div className="bg-white rounded-t-2xl w-full shadow-lg pb-safe">
    <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      <button className="p-2 text-gray-400 active:bg-gray-100 rounded-lg">✕</button>
    </div>
    <div className="p-6 space-y-4 overflow-y-auto max-h-[80vh]">
      {/* content */}
    </div>
  </div>
</div>
```

### Empty State
```jsx
<div className="flex flex-col items-center justify-center py-20 px-6 text-center">
  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
    <span className="text-3xl">📅</span>
  </div>
  <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
  <p className="text-sm text-gray-500 mb-6">{subtitle}</p>
</div>
```

---

## iOS Constraints

- **Tap targets:** Minimum 48px height on all interactive elements
- **Safe areas:** Use `padding-bottom: env(safe-area-inset-bottom)` for bottom actions
- **Scroll:** `-webkit-overflow-scrolling: touch` on scrollable containers
- **Keyboard:** Inputs should not sit at the very bottom — leave margin for keyboard rise
- **Font size:** Never below 16px on inputs (prevents iOS auto-zoom)

---

### Type Chip Selector
Used for Birthday / Anniversary / Custom selection.
```jsx
<div className="flex gap-2">
  {types.map(type => (
    <button key={type}
      className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
        selected === type
          ? 'text-white'
          : 'bg-gray-100 text-gray-700'
      }`}
      style={selected === type ? { backgroundColor: accentColor } : {}}>
      {type}
    </button>
  ))}
</div>
```

### Sheet Handle Bar
Used at the top of all bottom sheets for iOS native feel.
```jsx
<div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mt-3 mb-1" />
```

### Toast Notification
Success feedback after saving an event.
```jsx
<div className="fixed top-4 left-4 right-4 bg-emerald-100 text-emerald-700
  px-4 py-3 rounded-xl text-sm font-semibold shadow-md z-50 text-center">
  🎉 Event added!
</div>
```

### Recurring Indicator
Small loop icon next to event name on cards.
```jsx
<span className="text-xs text-gray-400 ml-1">↺</span>
```

### Destructive Action Button (Soft Style)
Used for Delete — signals danger without full red fill.
```jsx
<button className="w-full py-3 bg-red-50 text-red-500 border border-red-100
  rounded-xl font-semibold text-base active:bg-red-100 transition-colors">
  Delete Event
</button>
```

### Confirmation Dialog
Centered alert for irreversible actions. Appears over existing sheets.
```jsx
<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-60 px-6">
  <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm">
    <h3 className="text-base font-semibold text-gray-900 mb-1">Delete [Event Name]?</h3>
    <p className="text-sm text-gray-500 mb-5">This can't be undone.</p>
    <div className="space-y-2">
      <button className="w-full py-3 bg-red-500 text-white rounded-xl font-semibold">Delete</button>
      <button className="w-full py-3 bg-gray-100 text-gray-900 rounded-xl font-semibold">Cancel</button>
    </div>
  </div>
</div>
```

### Count-Up Card (Past Non-Recurring Events)
Muted variant of EventCard for past events.
```jsx
// Card wrapper gets opacity-80
// Name text: text-gray-500 (not gray-900)
// Circle: opacity-40 (not full)
// Right side number: text-gray-400 font-bold, "days since" label below
```

### Section Divider Label
Used between upcoming and past events.
```jsx
<p className="text-xs text-gray-400 px-4 pt-5 pb-1 uppercase tracking-wide">In the past</p>
```

### Seconds Mode Ticker Row
Expanded state inside EventCard when clock toggle is on.
```jsx
<div className="border-t border-gray-100 mt-3 pt-3 flex justify-between">
  {[{val: days, label: 'days'}, {val: hrs, label: 'hrs'}, {val: mins, label: 'mins'}, {val: secs, label: 'secs'}].map(item => (
    <div key={item.label} className="text-center">
      <p className="text-xl font-bold" style={{ color: accentColor }}>{item.val}</p>
      <p className="text-xs text-gray-400">{item.label}</p>
    </div>
  ))}
</div>
```

### Clock Toggle Icon
Small icon button on EventCard to enter seconds mode.
```jsx
<button className="p-2 rounded-lg active:bg-gray-100 transition-colors">
  <Clock size={16} className={secondsMode ? '' : 'text-gray-300'}
    style={secondsMode ? { color: accentColor } : {}} />
</button>
```

### Notify Chip Selector
Compact pill chips for choosing notification timing. Same pattern as type chips. Default "Off" chip is always present.
```jsx
<div className="flex gap-2">
  {[{ label: 'Off', value: 0 }, { label: '1 day', value: 1 }, { label: '3 days', value: 3 }, { label: '7 days', value: 7 }].map(({ label, value }) => (
    <button key={value}
      className={`min-h-[48px] px-3 flex items-center rounded-full text-sm font-semibold transition-colors flex-1 justify-center ${
        selected === value ? 'text-white' : 'bg-gray-100 text-gray-700'
      }`}
      style={selected === value ? { backgroundColor: accentColor } : {}}>
      {label}
    </button>
  ))}
</div>
```

### Notifications Blocked Warning
Inline amber warning shown below the notify chip selector when browser notifications are denied.
```jsx
<p className="text-xs text-amber-600 mt-1">🔕 Notifications are blocked — enable in your device settings.</p>
```
Only shown when: `notifyDaysBefore > 0 && Notification.permission === 'denied'`

### iOS Install Banner
Slim fixed-bottom banner for iOS Safari users who haven't installed the app. Slides up with animation. Never blocks app content.
```jsx
<div className="fixed left-0 right-0 z-30 bg-white border-t border-gray-100"
  style={{ bottom: 0, boxShadow: '0 -2px 12px rgba(0,0,0,0.06)', paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}>
  <div className="flex items-center gap-3 px-4 pt-3 pb-2">
    <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center flex-shrink-0">
      <span className="text-lg">🔔</span>
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-semibold text-gray-900">Get birthday reminders</p>
      <p className="text-xs text-gray-500 mt-0.5">Tap ⬆ → "Add to Home Screen" in Safari</p>
    </div>
    <button className="flex items-center justify-center min-h-[48px] min-w-[48px] text-sm font-semibold text-rose-500 active:opacity-70 transition-opacity flex-shrink-0"
      onClick={handleDismiss}>Got it</button>
  </div>
</div>
```
Requires `@keyframes slideUp` in index.css:
```css
@keyframes slideUp {
  from { transform: translateY(100%); opacity: 0; }
  to   { transform: translateY(0);    opacity: 1; }
}
```

### System Notification Copy
Warm, emoji-forward copy for browser push notifications. Never use plain text.
- Title: `"🎂 Mum's Birthday"` (emoji from event type + event name)
- Body (>1 day): `"3 days to go 🎉"`
- Body (tomorrow): `"Tomorrow! Don't forget 🎉"`
- Body (today): `"Today's the day! 🎉"`

### Edit Event Button (in EventDetailSheet)
Primary action in the detail sheet footer. Uses the event's accent colour — signals ownership of the event. Sits above Archive and Delete.
```jsx
<button className="w-full py-3 rounded-xl font-semibold text-base text-white active:opacity-90 transition-opacity flex items-center justify-center gap-2"
  style={{ backgroundColor: color }}>
  <Pencil size={18} />
  Edit Event
</button>
```

### EventDetailSheet Footer Stack (Sprint 5 — with Edit)
⚠️ Superseded by Sprint 5 redesign — see "EventDetailSheet Action Row (Redesigned)" below.

Three stacked buttons in priority order: Edit (accent) → Archive (gray) → Delete (red).
```jsx
<div className="px-6 pt-2 pb-6 flex flex-col gap-3"
  style={{ paddingBottom: 'max(24px, env(safe-area-inset-bottom))' }}>
  <button className="w-full py-3 rounded-xl font-semibold text-base text-white active:opacity-90 transition-opacity flex items-center justify-center gap-2"
    style={{ backgroundColor: color }} onClick={onEdit}>
    <Pencil size={18} />Edit Event
  </button>
  <button className="w-full py-3 bg-gray-50 text-gray-600 border border-gray-200 rounded-xl font-semibold text-base active:bg-gray-100 transition-colors flex items-center justify-center gap-2"
    onClick={onArchive}>
    <Archive size={18} />Archive Event
  </button>
  <button className="w-full py-3 bg-red-50 text-red-500 border border-red-100 rounded-xl font-semibold text-base active:bg-red-100 transition-colors"
    onClick={onDelete}>
    Delete Event
  </button>
</div>
```

### EventDetailSheet Action Row (Redesigned — supersedes stacked buttons above)
Three compact icon-button columns. Event details (emoji, name, date, countdown stat) are the visual hero. Actions are subordinate — present but not dominant.
```jsx
{/* Countdown stat block */}
<div className="border-t border-gray-100 mx-6 pt-5 pb-4 text-center">
  <p className="text-5xl font-bold" style={{ color }}>{Math.abs(days)}</p>
  <p className="text-sm text-gray-400 mt-1">
    {days === 0 ? "today! 🎉" : days === 1 ? "day to go" : days > 1 ? "days to go" : "days since"}
  </p>
</div>

{/* Action row */}
<div className="flex justify-around px-6 pt-4 border-t border-gray-100"
  style={{ paddingBottom: 'max(24px, env(safe-area-inset-bottom))' }}>

  <button className="flex flex-col items-center gap-1.5 min-w-[64px] active:opacity-70 transition-opacity"
    onClick={onEdit}>
    <div className="w-12 h-12 rounded-full flex items-center justify-center"
      style={{ backgroundColor: `${color}20` }}>
      <Pencil size={20} style={{ color }} />
    </div>
    <span className="text-xs font-semibold" style={{ color }}>Edit</span>
  </button>

  <button className="flex flex-col items-center gap-1.5 min-w-[64px] active:opacity-70 transition-opacity"
    onClick={onArchive}>
    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
      <Archive size={20} className="text-gray-500" />
    </div>
    <span className="text-xs font-semibold text-gray-500">Archive</span>
  </button>

  <button className="flex flex-col items-center gap-1.5 min-w-[64px] active:opacity-70 transition-opacity"
    onClick={onDelete}>
    <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
      <Trash2 size={20} className="text-red-400" />
    </div>
    <span className="text-xs font-semibold text-red-400">Delete</span>
  </button>
</div>
```

### EventDetailSheet Hero Block (Redesigned)
Centred layout. Emoji, name, date, type — the content the user cares about most.
```jsx
<div className="px-6 pb-5 text-center flex flex-col items-center">
  <div className="w-20 h-20 rounded-full flex items-center justify-center mb-3"
    style={{ backgroundColor: `${color}20` }}>
    <span className="text-4xl">{emoji}</span>
  </div>
  <p className="text-2xl font-bold text-gray-900 mb-1">{event.name}</p>
  <p className="text-sm text-gray-500">{displayDate}</p>
  <div className="flex items-center justify-center gap-2 mt-1">
    <p className="text-xs text-gray-400">{TYPE_LABELS[event.type] ?? 'Custom'}</p>
    {event.isRecurring && <p className="text-xs text-gray-400">↺ Repeats every year</p>}
  </div>
</div>
```

### Archive Button (in EventDetailSheet)
Neutral gray style — clearly safe, not destructive. Sits above the soft-red Delete button.
```jsx
<button className="w-full py-3 bg-gray-100 text-gray-700 border border-gray-200 rounded-xl font-semibold text-base active:bg-gray-200 transition-colors flex items-center justify-center gap-2">
  <Archive size={18} />
  Archive
</button>
```

### Archived Event Card
Full-width card at opacity-60 with an inline "Unarchive" text button below the main row.
```jsx
<div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm opacity-60">
  {/* ...card content... */}
  <div className="flex justify-end mt-2 pt-2 border-t border-gray-100">
    <button className="min-h-[48px] px-3 flex items-center text-sm font-semibold text-gray-500 active:text-gray-900 transition-colors">
      Unarchive
    </button>
  </div>
</div>
```

### Calendar Day Cell
7-column grid. Each cell ~48px tall. Date number + event dots below.
```jsx
<div className="text-center flex flex-col items-center gap-0.5 min-h-[48px] justify-start pt-1">
  <div className="w-7 h-7 flex items-center justify-center rounded-full">
    <span className="text-sm font-medium">{day}</span>
  </div>
  {/* isToday: bg-gray-900 text-white | isSelected: bg-rose-50 | isOtherMonth: text-gray-300 */}
  <div className="flex gap-0.5 justify-center">
    {dots.map((color, i) => (
      <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
    ))}
  </div>
</div>
```

### Premium Badge
Amber label used to mark gated features. Sits inline next to field label.
```jsx
<span className="text-xs font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full">✦ Premium</span>
```

### Premium Modal
Lightweight centered dialog for locked features. Same z-index/structure as ConfirmDialog.
```jsx
<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[60] px-6">
  <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm text-center">
    <p className="text-2xl mb-3">✦</p>
    <h3 className="text-base font-semibold text-gray-900 mb-2">Custom icons are a Premium feature</h3>
    <p className="text-sm text-gray-500 mb-5">Upgrade to Premium to personalise each event with your own emoji.</p>
    <button className="w-full py-3 bg-gray-100 text-gray-900 rounded-xl font-semibold text-base active:bg-gray-200 transition-colors">Got it</button>
  </div>
</div>
```

### Locked Input Field
Grayed-out, read-only field with lock icon adornment. Tapping opens PremiumModal instead of keyboard.
```jsx
<div className="relative opacity-60">
  <input className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-base placeholder-gray-400 cursor-not-allowed pr-12"
    placeholder="e.g. 🎉" readOnly />
  <div className="absolute right-4 top-1/2 -translate-y-1/2">
    <Lock size={16} className="text-gray-300" />
  </div>
</div>
```

### Count-Up EventCard
Same shell as EventCard. Right column shows "Day / N" instead of countdown number. Date line reads "Since [date]". Full opacity and full accent colour (not muted). Appears in a "Milestones" section above upcoming events.
```jsx
<div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
  <div className="flex items-center gap-3">
    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
      style={{ backgroundColor: `${color}20` }}>
      <span className="text-xl">{emoji}</span>
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-base font-semibold text-gray-900 truncate">{event.name}</p>
      <p className="text-sm text-gray-500">Since {formattedStartDate}</p>
    </div>
    <div className="text-right">
      <p className="text-xs font-semibold mb-0.5" style={{ color }}>Day</p>
      <p className="text-xl font-bold" style={{ color }}>{dayCount}</p>
    </div>
  </div>
</div>
```

### Count-Up Toggle Row (in AddEventSheet)
Toggle between Date and Type selector. iOS-style pill switch.
```jsx
<div className="flex items-center justify-between py-3 border-t border-gray-100 gap-4">
  <div className="flex-1">
    <p className="text-sm font-semibold text-gray-900">Count up from this date</p>
    <p className="text-xs text-gray-400 mt-0.5">Celebrate days since, not days until</p>
  </div>
  <button type="button" onClick={() => setIsCountUp(v => !v)}
    className="w-12 h-7 rounded-full transition-colors relative flex-shrink-0"
    style={{ backgroundColor: isCountUp ? color : '#E5E7EB' }}>
    <div className={`w-5 h-5 bg-white rounded-full shadow-sm absolute top-1 transition-transform ${
      isCountUp ? 'translate-x-6' : 'translate-x-1'
    }`} />
  </button>
</div>
```

### Count-Up Stat Block (in EventDetailSheet)
Replaces the days-to-go block when event.isCountUp is true.
```jsx
<div className="border-t border-gray-100 mx-6 pt-5 pb-4 text-center">
  <p className="text-xs font-semibold mb-1" style={{ color }}>Day</p>
  <p className="text-5xl font-bold" style={{ color }}>{dayCount}</p>
  <p className="text-sm text-gray-400 mt-1">and counting 🎯</p>
</div>
```

### Milestones Section Header
Used above count-up EventCards on the home list.
```jsx
<p className="text-xs text-gray-400 px-4 pt-5 pb-1 uppercase tracking-wide">Milestones</p>
```

### EventCard with Background Image
Full-bleed image card. Same flex layout as standard card but with white text and gradient scrim. Height is fixed at h-24. Clock/seconds toggle is hidden on background cards.
```jsx
<div className="relative rounded-xl overflow-hidden shadow-sm h-24 active:opacity-90 transition-opacity cursor-pointer">
  <img src={bgSrc} alt="" className="absolute inset-0 w-full h-full object-cover" />
  {/* Scrim: darkens left (text) and right (number) edges */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/50" />
  <div className="relative z-10 flex items-center gap-3 h-full px-4">
    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-white/20">
      <span className="text-xl">{emoji}</span>
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-base font-semibold text-white truncate">{name}</p>
      <p className="text-sm text-white/75">{formattedDate}</p>
    </div>
    <div className="text-right flex-shrink-0">
      <p className="text-xl font-bold text-white">{days}</p>
      <p className="text-xs text-white/75">days</p>
    </div>
  </div>
</div>
```

### Background Picker (in AddEventSheet)
Horizontally scrollable row of 72×72px square tiles. "None" tile is always free. All other tiles trigger PremiumModal. Selected tile gets ring-2 ring-offset-2 ring-gray-900.
```jsx
<div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1">
  {/* None tile */}
  <button className={`flex-shrink-0 w-[72px] h-[72px] rounded-xl border-2 flex items-center justify-center ${
    !cardBackground ? 'border-gray-900 ring-2 ring-offset-2 ring-gray-900' : 'border-dashed border-gray-300 bg-white'
  }`}>
    <span className="text-gray-300 text-lg">✕</span>
  </button>
  {/* Preset tiles — each 72×72, rounded-xl, overflow-hidden */}
  {/* Upload tile — bg-gray-100, ImagePlus icon + "Photo" label */}
</div>
```

### EventDetailSheet Hero with Background
Top of sheet shows background image in a 176px tall block. Close button floats top-right on the image. Event name and date appear in white text at the bottom of the image block over a gradient.
```jsx
<div className="relative h-44 rounded-t-2xl overflow-hidden">
  <img src={bgSrc} alt="" className="absolute inset-0 w-full h-full object-cover" />
  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
  <button onClick={onClose} className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/30 flex items-center justify-center">
    <X size={18} className="text-white" />
  </button>
  <div className="absolute bottom-0 left-0 right-0 px-6 pb-4 text-center">
    {/* emoji circle + name + date in white */}
  </div>
</div>
```

## Decisions Log

| Date | Decision | Rationale |
|---|---|---|
| 2026-03-26 | System fonts over custom fonts | Native feel, no font loading delay |
| 2026-03-26 | Accent colour per event, neutral shell | Avoids visual chaos; each event feels personal |
| 2026-03-26 | Bottom sheet modals for forms | iOS native pattern, keeps context of main screen |
| 2026-03-26 | rounded-xl (12px) for cards | Softer than rounded-lg, matches iOS card style |
| 2026-03-29 | Edit button uses event accent colour | Primary action; accent colour signals "this is about your event"; visually distinct from neutral Archive and red Delete |
| 2026-03-29 | Edit → Cancel returns to home list (not back to detail sheet) | Simpler nav stack; reopening the detail sheet after cancel felt confusing in testing |
| 2026-03-29 | Count-up card right column shows "Day / N" stacked, not "N days since" | Stacked "Day" label above number reads as "Day 88" — celebratory, badge-like, clearly different from the countdown pattern without needing a separate card layout |
| 2026-03-29 | Count-up events get a "Milestones" section at the top of the home list | Keeps them visually distinct from countdowns; top placement signals celebration, not relegation to "past events" |
| 2026-03-29 | Count-up toggle uses iOS-style pill switch (same as recurring toggle) | Consistent interaction pattern with existing toggles in the form |
| 2026-03-29 | Background card uses fixed h-24 height (not auto) | Image needs a predictable canvas; auto-height with a background image looks inconsistent across devices |
| 2026-03-29 | Gradient scrim is left-to-right (from-black/60 via-black/30 to-black/50) | Darkens the left edge (emoji + name) and right edge (number) while letting the image show in the centre; works for both dark and light photos |
| 2026-03-29 | Seconds mode (clock toggle) hidden on background cards | The expanded ticker row would obscure the image and create a confusing layout at fixed height |
| 2026-03-29 | Background picker uses 72×72px square tiles in a horizontal scroll row | Squares show enough preview; horizontal scroll keeps form length manageable; consistent with iOS photo picker conventions |
| 2026-03-29 | Uploaded images compressed to max 600px / JPEG 0.7 via Canvas API before storage | Prevents localStorage overflow from high-res iPhone photos; Canvas API is built-in, no library needed |

---

*Last updated: 2026-03-26*
