import { useState, useEffect } from 'react'
import { getEvents, saveEvent, deleteEvent, updateEvent } from '../utils/storage'

export function useEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setEvents(getEvents())
    setLoading(false)
  }, [])

  function addEvent(eventData) {
    saveEvent(eventData)
    setEvents(getEvents())
  }

  function removeEvent(id) {
    deleteEvent(id)
    setEvents(getEvents())
  }

  function archiveEvent(id) {
    updateEvent(id, { isArchived: true })
    setEvents(getEvents())
  }

  function unarchiveEvent(id) {
    updateEvent(id, { isArchived: false })
    setEvents(getEvents())
  }

  function editEvent(id, updatedFields) {
    updateEvent(id, updatedFields)
    setEvents(getEvents())
  }

  function refreshEvents() {
    setEvents(getEvents())
  }

  return { events, addEvent, removeEvent, archiveEvent, unarchiveEvent, editEvent, refreshEvents, loading }
}
