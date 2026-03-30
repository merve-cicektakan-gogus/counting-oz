import { differenceInCalendarDays, differenceInDays, startOfDay, parseISO, format, setYear } from 'date-fns'

export function daysUntil(dateString) {
  return differenceInCalendarDays(parseISO(dateString), new Date())
}

export function daysSince(dateString) {
  return differenceInCalendarDays(new Date(), parseISO(dateString))
}

export function getNextOccurrence(dateString) {
  const date = parseISO(dateString)
  const today = new Date()
  const thisYear = setYear(date, today.getFullYear())
  if (differenceInCalendarDays(thisYear, today) >= 0) {
    return thisYear.toISOString().split('T')[0]
  }
  return setYear(date, today.getFullYear() + 1).toISOString().split('T')[0]
}

export function formatEventDate(dateString) {
  return format(parseISO(dateString), 'MMMM d, yyyy')
}

export function getDayCount(startDateStr) {
  const start = startOfDay(parseISO(startDateStr))
  const today = startOfDay(new Date())
  return differenceInDays(today, start) + 1
}
