import { useState, useRef, useEffect } from 'react'
import { Plus, CalendarDays, Archive, ChevronLeft } from 'lucide-react'
import { addMonths, subMonths, isSameDay, parseISO, getMonth, getDate } from 'date-fns'
import { useEvents } from '../hooks/useEvents'
import { useNotifications } from '../hooks/useNotifications'
import { EventCard } from '../components/EventCard'
import { AddEventSheet } from '../components/AddEventSheet'
import { EventDetailSheet } from '../components/EventDetailSheet'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { InstallBanner } from '../components/InstallBanner'
import { Toast } from '../components/Toast'
import { CalendarView } from '../components/CalendarView'
import { getArchivedEvents, updateEvent } from '../utils/storage'
import { daysUntil, getNextOccurrence, formatEventDate } from '../utils/dates'
import { clearNotifiedDate } from '../utils/notifications'

const TYPE_EMOJI = { birthday: '🎂', anniversary: '💍', custom: '⭐' }

function sortKey(event) {
  const days = event.isRecurring
    ? daysUntil(getNextOccurrence(event.date))
    : daysUntil(event.date)
  if (days < 0 && !event.isRecurring) return 1000000 + Math.abs(days)
  return days
}

function getEventsForDay(events, day) {
  return events.filter((event) => {
    const eventDate = parseISO(event.date)
    if (event.isRecurring) {
      return getMonth(eventDate) === getMonth(day) && getDate(eventDate) === getDate(day)
    }
    return isSameDay(eventDate, day)
  })
}

function ArchiveContent({ archived, onRestore }) {
  if (archived.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-3xl">📦</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No archived events</h3>
        <p className="text-sm text-gray-500">Events you archive will appear here</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {archived.map((event) => {
        const color = event.color || '#F43F5E'
        const emoji = event.customEmoji || TYPE_EMOJI[event.type] || '⭐'
        const displayDate = event.isRecurring
          ? formatEventDate(getNextOccurrence(event.date))
          : formatEventDate(event.date)

        return (
          <div
            key={event.id}
            className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3"
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 opacity-60"
              style={{ backgroundColor: `${color}26` }}
            >
              <span className="text-xl">{emoji}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-base font-semibold text-gray-500 truncate">{event.name}</p>
              <p className="text-sm text-gray-400">{displayDate}</p>
            </div>
            <button
              className="flex items-center justify-center min-h-[48px] px-4 rounded-xl text-sm font-semibold active:opacity-70 transition-opacity flex-shrink-0"
              style={{ color }}
              onClick={() => onRestore(event.id)}
            >
              Restore
            </button>
          </div>
        )
      })}
    </div>
  )
}

export function Home() {
  useNotifications()
  const { events, addEvent, removeEvent, archiveEvent, editEvent, refreshEvents, loading } = useEvents()
  const [isAddSheetOpen, setIsAddSheetOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [confirmEvent, setConfirmEvent] = useState(null)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('🎉 Event added!')
  const toastTimer = useRef(null)
  const [editingEvent, setEditingEvent] = useState(null)

  // View state
  const [calendarView, setCalendarView] = useState(false)
  const [archiveView, setArchiveView] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDay, setSelectedDay] = useState(null)

  // Archive list state
  const [archived, setArchived] = useState([])

  useEffect(() => {
    return () => clearTimeout(toastTimer.current)
  }, [])

  useEffect(() => {
    if (archiveView) {
      setArchived(getArchivedEvents())
    }
  }, [archiveView])

  const nonArchived = events.filter((e) => !e.isArchived)

  const countUpEvents = nonArchived.filter((e) => e.isCountUp)
  const countdownEvents = nonArchived.filter((e) => !e.isCountUp)

  const upcomingEvents = countdownEvents
    .filter((e) => e.isRecurring || daysUntil(e.date) >= 0)
    .sort((a, b) => sortKey(a) - sortKey(b))

  const pastEvents = countdownEvents
    .filter((e) => !e.isRecurring && daysUntil(e.date) < 0)
    .sort((a, b) => sortKey(a) - sortKey(b))

  const hasNoEvents = countUpEvents.length === 0 && upcomingEvents.length === 0 && pastEvents.length === 0

  function handleSave(eventData) {
    addEvent(eventData)
    setIsAddSheetOpen(false)
    clearTimeout(toastTimer.current)
    setToastMessage('🎉 Event added!')
    setShowToast(true)
    toastTimer.current = setTimeout(() => setShowToast(false), 2000)
  }

  function handleEditRequest() {
    setEditingEvent(selectedEvent)
    setSelectedEvent(null)
  }

  function handleEditSave(updatedData) {
    editEvent(editingEvent.id, {
      name: updatedData.name,
      date: updatedData.date,
      type: updatedData.type,
      color: updatedData.color,
      isRecurring: updatedData.isRecurring,
      notifyDaysBefore: updatedData.notifyDaysBefore,
      customEmoji: updatedData.customEmoji,
      isCountUp: updatedData.isCountUp,
      cardBackground: updatedData.cardBackground ?? null,
    })
    clearNotifiedDate(editingEvent.id)
    setEditingEvent(null)
    clearTimeout(toastTimer.current)
    setToastMessage('✏️ Event updated!')
    setShowToast(true)
    toastTimer.current = setTimeout(() => setShowToast(false), 2000)
  }

  function handleArchive() {
    archiveEvent(selectedEvent.id)
    setSelectedEvent(null)
  }

  function handleDeleteRequest() {
    setConfirmEvent(selectedEvent)
    setSelectedEvent(null)
  }

  function handleConfirmDelete() {
    removeEvent(confirmEvent.id)
    setConfirmEvent(null)
  }

  function handleCancelDelete() {
    setConfirmEvent(null)
  }

  function handleRestoreFromArchive(id) {
    updateEvent(id, { isArchived: false })
    setArchived(getArchivedEvents())
    refreshEvents()
  }

  const selectedDayEvents = selectedDay ? getEventsForDay(nonArchived, selectedDay) : []

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header — Archive view */}
      {archiveView && (
        <div className="bg-white border-b border-gray-100 px-4 py-4 flex items-center gap-3 sticky top-0 z-10">
          <button
            className="flex items-center justify-center w-12 h-12 text-gray-600 active:bg-gray-100 rounded-xl transition-colors"
            onClick={() => setArchiveView(false)}
            aria-label="Back"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Archived</h1>
        </div>
      )}

      {/* Header — Calendar view */}
      {calendarView && !archiveView && (
        <div className="bg-white border-b border-gray-100 px-4 py-4 flex items-center gap-3 sticky top-0 z-10">
          <button
            className="flex items-center justify-center w-12 h-12 text-gray-600 active:bg-gray-100 rounded-xl transition-colors"
            onClick={() => { setCalendarView(false); setSelectedDay(null) }}
            aria-label="Back"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Calendar</h1>
        </div>
      )}

      {/* Header — Default home view */}
      {!calendarView && !archiveView && (
        <div className="bg-white border-b border-gray-100 px-4 py-4 flex items-center justify-between sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-gray-900">Counting Oz</h1>
          <div className="flex items-center gap-1">
            <button
              className="flex items-center justify-center w-12 h-12 text-gray-600 active:bg-gray-100 rounded-xl transition-colors"
              onClick={() => setArchiveView(true)}
              aria-label="Archived events"
            >
              <Archive size={22} />
            </button>
            <button
              className="flex items-center justify-center w-12 h-12 text-gray-600 active:bg-gray-100 rounded-xl transition-colors"
              onClick={() => { setCalendarView(true); setSelectedDay(null) }}
              aria-label="Calendar view"
            >
              <CalendarDays size={22} />
            </button>
            <button
              className="flex items-center justify-center w-12 h-12 text-gray-600 active:bg-gray-100 rounded-xl transition-colors"
              onClick={() => setIsAddSheetOpen(true)}
              aria-label="Add event"
            >
              <Plus size={24} />
            </button>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="px-4 py-4">
        {archiveView && (
          <ArchiveContent archived={archived} onRestore={handleRestoreFromArchive} />
        )}

        {calendarView && !archiveView && (
          <>
            <CalendarView
              events={nonArchived}
              currentMonth={currentMonth}
              onPrevMonth={() => setCurrentMonth((m) => subMonths(m, 1))}
              onNextMonth={() => setCurrentMonth((m) => addMonths(m, 1))}
              selectedDay={selectedDay}
              onSelectDay={setSelectedDay}
            />

            {selectedDay && (
              <div className="mt-4">
                {selectedDayEvents.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-4">No events on this day</p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {selectedDayEvents.map((event) => (
                      <EventCard
                        key={event.id}
                        event={event}
                        onPress={() => setSelectedEvent(event)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {!calendarView && !archiveView && !loading && hasNoEvents && (
          <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl">📅</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No events yet</h3>
            <p className="text-sm text-gray-500 mb-6">
              Add your first birthday or anniversary
            </p>
            <button
              className="px-6 py-3 rounded-xl font-semibold text-base text-white active:opacity-90 transition-opacity"
              style={{ backgroundColor: '#F43F5E' }}
              onClick={() => setIsAddSheetOpen(true)}
            >
              + Add Event
            </button>
          </div>
        )}

        {!calendarView && !archiveView && !loading && !hasNoEvents && (
          <>
            {countUpEvents.length > 0 && (
              <>
                <p className="text-xs text-gray-400 px-4 pt-5 pb-1 uppercase tracking-wide">
                  Milestones
                </p>
                <div className="flex flex-col gap-3">
                  {countUpEvents.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      onPress={() => setSelectedEvent(event)}
                    />
                  ))}
                </div>
              </>
            )}

            {upcomingEvents.length > 0 && (
              <div className={`flex flex-col gap-3 ${countUpEvents.length > 0 ? 'mt-4' : ''}`}>
                {upcomingEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onPress={() => setSelectedEvent(event)}
                  />
                ))}
              </div>
            )}

            {pastEvents.length > 0 && (
              <>
                <p className="text-xs text-gray-400 px-4 pt-5 pb-1 uppercase tracking-wide">
                  In the past
                </p>
                <div className="flex flex-col gap-3">
                  {pastEvents.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      onPress={() => setSelectedEvent(event)}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

      <AddEventSheet
        isOpen={isAddSheetOpen || !!editingEvent}
        initialEvent={editingEvent}
        onClose={() => {
          setIsAddSheetOpen(false)
          setEditingEvent(null)
        }}
        onSave={editingEvent ? handleEditSave : handleSave}
      />

      <EventDetailSheet
        event={selectedEvent}
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onDelete={handleDeleteRequest}
        onArchive={handleArchive}
        onEdit={handleEditRequest}
      />

      <ConfirmDialog
        eventName={confirmEvent?.name}
        isOpen={!!confirmEvent}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      <Toast message={toastMessage} visible={showToast} />
      <InstallBanner />
    </div>
  )
}
