import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  addMonths,
  subMonths,
  isSameDay,
  isToday,
  format,
  parseISO,
  getMonth,
  getDate,
} from 'date-fns'

function getEventsForDay(events, day) {
  return events.filter((event) => {
    const eventDate = parseISO(event.date)
    if (event.isRecurring) {
      return getMonth(eventDate) === getMonth(day) && getDate(eventDate) === getDate(day)
    }
    return isSameDay(eventDate, day)
  })
}

export function CalendarView({ events, currentMonth, onPrevMonth, onNextMonth, selectedDay, onSelectDay }) {
  const start = startOfMonth(currentMonth)
  const end = endOfMonth(currentMonth)
  const days = eachDayOfInterval({ start, end })
  const startPad = getDay(start)
  const emptyCells = Array(startPad).fill(null)

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
      {/* Month header */}
      <div className="flex items-center justify-between mb-4">
        <button
          className="flex items-center justify-center w-10 h-10 rounded-lg active:bg-gray-100 transition-colors"
          onClick={onPrevMonth}
          aria-label="Previous month"
        >
          <ChevronLeft size={20} className="text-gray-600" />
        </button>
        <p className="text-base font-semibold text-gray-900">
          {format(currentMonth, 'MMMM yyyy')}
        </p>
        <button
          className="flex items-center justify-center w-10 h-10 rounded-lg active:bg-gray-100 transition-colors"
          onClick={onNextMonth}
          aria-label="Next month"
        >
          <ChevronRight size={20} className="text-gray-600" />
        </button>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 mb-1">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
          <div key={d} className="text-center text-xs font-semibold text-gray-400 py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-y-1">
        {emptyCells.map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {days.map((day) => {
          const dayEvents = getEventsForDay(events, day)
          const isSelected = selectedDay && isSameDay(day, selectedDay)
          const isCurrentDay = isToday(day)

          return (
            <button
              key={day.toISOString()}
              className="flex flex-col items-center py-1 rounded-lg active:bg-gray-50 transition-colors"
              onClick={() => onSelectDay(selectedDay && isSameDay(day, selectedDay) ? null : day)}
            >
              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full text-sm transition-colors ${
                  isSelected
                    ? 'bg-rose-500 text-white font-semibold'
                    : isCurrentDay
                    ? 'border-2 border-rose-400 text-rose-500 font-semibold'
                    : 'text-gray-700'
                }`}
              >
                {format(day, 'd')}
              </div>
              <div className="flex gap-0.5 mt-0.5 min-h-[6px]">
                {dayEvents.slice(0, 3).map((event, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: event.color || '#F43F5E' }}
                  />
                ))}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
