const STORAGE_KEY = 'counting-oz-events'

function readAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

function writeAll(events) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
}

export function getEvents() {
  return readAll().filter((e) => !e.isArchived)
}

export function getAllEvents() {
  return readAll()
}

export function getArchivedEvents() {
  return readAll().filter((e) => e.isArchived)
}

export function saveEvent(event) {
  const events = readAll()
  const newEvent = {
    isCountUp: false,
    ...event,
    id: crypto.randomUUID(),
    isArchived: false,
    createdAt: new Date().toISOString(),
  }
  writeAll([...events, newEvent])
  return newEvent
}

export function updateEvent(id, patch) {
  const events = readAll()
  writeAll(events.map((e) => (e.id === id ? { ...e, ...patch } : e)))
}

export function deleteEvent(id) {
  writeAll(readAll().filter((e) => e.id !== id))
}
