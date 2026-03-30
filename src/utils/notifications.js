const NOTIFIED_KEY = 'counting-oz-notified-dates'

export function getNotifiedDates() {
  try {
    return JSON.parse(localStorage.getItem(NOTIFIED_KEY) || '{}')
  } catch {
    return {}
  }
}

export function markNotified(eventId) {
  try {
    const dates = getNotifiedDates()
    dates[eventId] = new Date().toISOString().split('T')[0]
    localStorage.setItem(NOTIFIED_KEY, JSON.stringify(dates))
  } catch {
    // Silently ignore storage errors
  }
}

export function clearNotifiedDate(eventId) {
  try {
    const notified = getNotifiedDates()
    delete notified[eventId]
    localStorage.setItem(NOTIFIED_KEY, JSON.stringify(notified))
  } catch {}
}
