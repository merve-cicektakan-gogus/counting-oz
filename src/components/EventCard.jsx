import { useState, useEffect } from 'react'
import { Clock } from 'lucide-react'
import { parseISO, differenceInSeconds } from 'date-fns'
import { daysUntil, getNextOccurrence, formatEventDate, getDayCount } from '../utils/dates'
import { getBackgroundSrc } from '../utils/backgrounds'

const TYPE_EMOJI = {
  birthday: '🎂',
  anniversary: '💍',
  custom: '⭐',
}

function getCountdownDays(event) {
  if (event.isRecurring) {
    return daysUntil(getNextOccurrence(event.date))
  }
  return daysUntil(event.date)
}

function CountdownDisplay({ days, color }) {
  if (days < 0) {
    return (
      <div className="text-right">
        <p className="text-xl font-bold text-gray-400">{Math.abs(days)}</p>
        <p className="text-xs text-gray-400">days since</p>
      </div>
    )
  }
  if (days === 0) {
    return (
      <div className="text-right">
        <p className="text-lg font-bold" style={{ color }}>Today! 🎉</p>
      </div>
    )
  }
  if (days === 1) {
    return (
      <div className="text-right">
        <p className="text-base font-semibold" style={{ color }}>Tomorrow</p>
      </div>
    )
  }
  return (
    <div className="text-right">
      <p className="text-2xl font-bold" style={{ color }}>{days}</p>
      <p className="text-xs text-gray-400">days</p>
    </div>
  )
}

export function EventCard({ event, onPress }) {
  const color = event.color || '#F43F5E'
  const isCountUp = event.isCountUp ?? false
  const dayCount = isCountUp ? Math.max(1, getDayCount(event.date)) : null
  const days = isCountUp ? 0 : getCountdownDays(event)
  const isPast = !isCountUp && days < 0 && !event.isRecurring
  const displayDate = event.isRecurring
    ? formatEventDate(getNextOccurrence(event.date))
    : formatEventDate(event.date)
  const bgSrc = getBackgroundSrc(event.cardBackground ?? null)
  const hasBg = !!bgSrc

  const [secondsMode, setSecondsMode] = useState(false)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (!secondsMode) return
    const id = setInterval(() => setTick((t) => t + 1), 1000)
    return () => clearInterval(id)
  }, [secondsMode])

  let liveDays = 0, liveHrs = 0, liveMins = 0, liveSecs = 0
  if (secondsMode && !isPast) {
    const targetDate = event.isRecurring
      ? parseISO(getNextOccurrence(event.date))
      : parseISO(event.date)
    const totalSeconds = Math.max(0, differenceInSeconds(targetDate, new Date()))
    liveDays = Math.floor(totalSeconds / 86400)
    liveHrs = Math.floor((totalSeconds % 86400) / 3600)
    liveMins = Math.floor((totalSeconds % 3600) / 60)
    liveSecs = totalSeconds % 60
  }

  if (hasBg) {
    return (
      <div
        className="relative h-24 rounded-xl shadow-sm cursor-pointer overflow-hidden active:opacity-90"
        style={{
          background: bgSrc,
          backgroundSize: bgSrc?.startsWith('url(') ? 'cover' : undefined,
          backgroundPosition: bgSrc?.startsWith('url(') ? 'center' : undefined,
        }}
        onClick={onPress}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onPress?.() }}
      >
        {/* Gradient scrim — absolutely positioned so it sits above the bg */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/50" />

        {/* Content — sits above the scrim */}
        <div className="relative h-full p-4 flex items-center gap-3">
          {/* Emoji circle */}
          <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-white/20">
            <span className="text-xl">{event.customEmoji || TYPE_EMOJI[event.type] || '⭐'}</span>
          </div>

          {/* Name + date */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <p className="text-base font-semibold truncate text-white">{event.name}</p>
              {event.isRecurring && (
                <span className="text-xs text-white/70 flex-shrink-0">↺</span>
              )}
            </div>
            <p className="text-sm text-white/70">
              {isCountUp ? `Since ${formatEventDate(event.date)}` : displayDate}
            </p>
          </div>

          {/* Countdown — no clock toggle on background cards */}
          <div className="flex-shrink-0">
            {isCountUp ? (
              <div className="text-right">
                <p className="text-xs font-semibold mb-0.5 text-white/80">Day</p>
                <p className="text-xl font-bold text-white">{dayCount}</p>
              </div>
            ) : days < 0 ? (
              <div className="text-right">
                <p className="text-xl font-bold text-white/60">{Math.abs(days)}</p>
                <p className="text-xs text-white/60">days since</p>
              </div>
            ) : days === 0 ? (
              <div className="text-right">
                <p className="text-lg font-bold text-white">Today! 🎉</p>
              </div>
            ) : days === 1 ? (
              <div className="text-right">
                <p className="text-base font-semibold text-white">Tomorrow</p>
              </div>
            ) : (
              <div className="text-right">
                <p className="text-2xl font-bold text-white">{days}</p>
                <p className="text-xs text-white/70">days</p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`rounded-xl p-4 shadow-sm cursor-pointer transition-opacity ${
        isPast ? 'opacity-80 active:opacity-70' : 'active:opacity-90'
      }`}
      style={{
        minHeight: 72,
        backgroundColor: isCountUp ? `${color}0d` : 'white',
        border: isCountUp ? `1.5px solid ${color}40` : '1px solid #E5E7EB',
      }}
      onClick={onPress}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onPress?.() }}
    >
      {/* Main row */}
      <div className="flex items-center gap-3">
        {/* Emoji circle */}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
          style={{
            backgroundColor: `${color}26`,
            opacity: isPast && !isCountUp ? 0.4 : 1,
          }}
        >
          <span className="text-xl">{event.customEmoji || TYPE_EMOJI[event.type] || '⭐'}</span>
        </div>

        {/* Name + date */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <p className={`text-base font-semibold truncate ${isPast ? 'text-gray-500' : 'text-gray-900'}`}>
              {event.name}
            </p>
            {event.isRecurring && (
              <span className="text-xs text-gray-400 flex-shrink-0">↺</span>
            )}
          </div>
          <p className="text-sm" style={{ color: isCountUp ? color : '#6B7280' }}>
            {isCountUp ? `Since ${formatEventDate(event.date)}` : displayDate}
          </p>
        </div>

        {/* Clock toggle + countdown */}
        <div className="flex items-center gap-1 flex-shrink-0">
          {isCountUp ? (
            <div className="text-right">
              <p className="text-xs font-semibold mb-0.5" style={{ color }}>Day</p>
              <p className="text-xl font-bold" style={{ color }}>{dayCount}</p>
            </div>
          ) : (
            <>
              {!isPast && (
                <button
                  className="flex items-center justify-center min-h-[48px] min-w-[48px] rounded-lg active:bg-gray-100 transition-colors"
                  onClick={(e) => { e.stopPropagation(); setSecondsMode((m) => !m) }}
                  aria-label="Toggle seconds mode"
                >
                  <Clock
                    size={16}
                    className={secondsMode ? '' : 'text-gray-300'}
                    style={secondsMode ? { color } : {}}
                  />
                </button>
              )}
              <CountdownDisplay days={days} color={color} />
            </>
          )}
        </div>
      </div>

      {/* Seconds ticker row */}
      {secondsMode && !isPast && (
        <div className="border-t border-gray-100 mt-3 pt-3 flex justify-between">
          {[
            { val: liveDays, label: 'days' },
            { val: liveHrs, label: 'hrs' },
            { val: liveMins, label: 'mins' },
            { val: liveSecs, label: 'secs' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-xl font-bold" style={{ color }}>{item.val}</p>
              <p className="text-xs text-gray-400">{item.label}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
