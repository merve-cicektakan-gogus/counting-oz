import { X, Archive, Pencil, Trash2 } from 'lucide-react'
import { formatEventDate, getNextOccurrence, daysUntil, getDayCount } from '../utils/dates'
import { getBackgroundSrc } from '../utils/backgrounds'

const TYPE_EMOJI = { birthday: '🎂', anniversary: '💍', custom: '⭐' }
const TYPE_LABELS = { birthday: 'Birthday', anniversary: 'Anniversary', custom: 'Custom' }

export function EventDetailSheet({ event, isOpen, onClose, onDelete, onArchive, onEdit }) {
  if (!isOpen || !event) return null

  const color = event.color || '#F43F5E'
  const displayDate = event.isRecurring
    ? formatEventDate(getNextOccurrence(event.date))
    : formatEventDate(event.date)
  const isCountUp = event.isCountUp ?? false
  const dayCount = isCountUp ? Math.max(1, getDayCount(event.date)) : null
  const days = isCountUp ? 0 : event.isRecurring
    ? daysUntil(getNextOccurrence(event.date))
    : daysUntil(event.date)
  const bgSrc = getBackgroundSrc(event.cardBackground ?? null)
  const hasBg = !!bgSrc

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Sheet */}
      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-50 shadow-lg overflow-hidden">
        {hasBg ? (
          /* Background hero */
          <div
            className="relative rounded-t-2xl overflow-hidden"
            style={{
              background: bgSrc,
              backgroundSize: bgSrc?.startsWith('url(') ? 'cover' : undefined,
              backgroundPosition: bgSrc?.startsWith('url(') ? 'center' : undefined,
            }}
          >
            <div className="bg-black/40 px-6 pt-3 pb-6">
              {/* Handle */}
              <div className="w-10 h-1 bg-white/40 rounded-full mx-auto" />

              {/* Close button */}
              <div className="flex justify-end pt-1">
                <button
                  className="w-12 h-12 flex items-center justify-center text-white/80 active:bg-white/10 rounded-lg"
                  onClick={onClose}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Hero content */}
              <div className="text-center flex flex-col items-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mb-3 bg-white/20">
                  <span className="text-4xl">{event.customEmoji || TYPE_EMOJI[event.type] || '⭐'}</span>
                </div>
                <p className="text-2xl font-bold text-white mb-1">{event.name}</p>
                <p className="text-sm text-white/70">{displayDate}</p>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <span className="text-xs text-white/60">{TYPE_LABELS[event.type] ?? 'Custom'}</span>
                  {event.isRecurring && (
                    <span className="text-xs text-white/60">↺ Repeats every year</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Default hero */
          <>
            {/* Handle */}
            <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mt-3" />

            {/* Close button row */}
            <div className="flex justify-end px-4 pt-1">
              <button
                className="w-12 h-12 flex items-center justify-center text-gray-400 active:bg-gray-100 rounded-lg"
                onClick={onClose}
              >
                <X size={20} />
              </button>
            </div>

            {/* Hero content */}
            <div className="px-6 pb-5 text-center flex flex-col items-center">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-3"
                style={{ backgroundColor: `${color}20` }}
              >
                <span className="text-4xl">{event.customEmoji || TYPE_EMOJI[event.type] || '⭐'}</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">{event.name}</p>
              <p className="text-sm text-gray-500">{displayDate}</p>
              <div className="flex items-center justify-center gap-2 mt-1">
                <span className="text-xs text-gray-400">{TYPE_LABELS[event.type] ?? 'Custom'}</span>
                {event.isRecurring && (
                  <span className="text-xs text-gray-400">↺ Repeats every year</span>
                )}
              </div>
            </div>
          </>
        )}

        {/* Stat block */}
        {isCountUp ? (
          <div className="border-t border-gray-100 mx-6 pt-5 pb-4 text-center">
            <p className="text-xs font-semibold mb-1" style={{ color }}>Day</p>
            <p className="text-5xl font-bold" style={{ color }}>{dayCount}</p>
            <p className="text-sm text-gray-400 mt-1">and counting 🎯</p>
          </div>
        ) : (
          <div className="border-t border-gray-100 mx-6 pt-5 pb-4 text-center">
            <p className="text-5xl font-bold" style={{ color }}>{Math.abs(days)}</p>
            <p className="text-sm text-gray-400 mt-1">
              {days === 0 ? 'today! 🎉' : days === 1 ? 'day to go' : days > 1 ? 'days to go' : 'days since'}
            </p>
          </div>
        )}

        {/* Action row */}
        <div
          className="px-6 border-t border-gray-100"
          style={{ paddingBottom: 'max(24px, env(safe-area-inset-bottom))' }}
        >
          <div className="flex justify-around pt-4 pb-2">
            {/* Edit */}
            <button
              className="flex flex-col items-center gap-1.5 min-w-[64px] active:opacity-70 transition-opacity"
              onClick={onEdit}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${color}20` }}
              >
                <Pencil size={20} style={{ color }} />
              </div>
              <span className="text-xs font-semibold" style={{ color }}>Edit</span>
            </button>

            {/* Archive */}
            <button
              className="flex flex-col items-center gap-1.5 min-w-[64px] active:opacity-70 transition-opacity"
              onClick={onArchive}
            >
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                <Archive size={20} className="text-gray-500" />
              </div>
              <span className="text-xs font-semibold text-gray-500">Archive</span>
            </button>

            {/* Delete */}
            <button
              className="flex flex-col items-center gap-1.5 min-w-[64px] active:opacity-70 transition-opacity"
              onClick={onDelete}
            >
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
                <Trash2 size={20} className="text-red-400" />
              </div>
              <span className="text-xs font-semibold text-red-400">Delete</span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
