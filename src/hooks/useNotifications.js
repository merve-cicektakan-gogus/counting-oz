import { useEffect } from 'react'
import { getAllEvents } from '../utils/storage'
import { daysUntil, getNextOccurrence } from '../utils/dates'
import { getNotifiedDates, markNotified } from '../utils/notifications'

const TYPE_EMOJI = { birthday: '🎂', anniversary: '💍', custom: '⭐' }

export function useNotifications() {
  useEffect(() => {
    try {
      if (typeof Notification === 'undefined') return
      if (Notification.permission !== 'granted') return

      const today = new Date().toISOString().split('T')[0]
      const notifiedDates = getNotifiedDates()

      for (const event of getAllEvents()) {
        if (event.isArchived) continue
        if (!event.notifyDaysBefore) continue

        const days = event.isRecurring
          ? daysUntil(getNextOccurrence(event.date))
          : daysUntil(event.date)

        if (days < 0 || days > event.notifyDaysBefore) continue
        if (notifiedDates[event.id] === today) continue

        const emoji = TYPE_EMOJI[event.type] ?? '⭐'
        const title = `${emoji} ${event.name}`
        const body =
          days === 0
            ? "Today's the day! 🎉"
            : days === 1
            ? "Tomorrow! Don't forget 🎉"
            : `${days} days to go 🎉`

        new Notification(title, { body })
        markNotified(event.id)
      }
    } catch {
      // Never let notification errors crash the app
    }
  }, [])
}
