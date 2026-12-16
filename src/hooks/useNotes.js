
import { useEffect, useState } from 'react'
import { initialNotes } from '../data/initialNotes'

const STORAGE_KEY = 'notespace-notes-v1'

function readNotes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialNotes
  } catch {
    return initialNotes
  }
}

export function useNotes() {
  const [notes, setNotes] = useState(readNotes)

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(notes)
    )
  }, [notes])

  const addNote = (note) => {
    const newNote = {
      ...note,
      id: crypto.randomUUID
        ? crypto.randomUUID()
        : String(Date.now()),
      updatedAt: new Date().toISOString(),
    }

    setNotes(current => [newNote, ...current])
  }

  const updateNote = (id, changes) => {
    setNotes(current =>
      current.map(note =>
        note.id === id
          ? {
              ...note,
              ...changes,
              updatedAt: new Date().toISOString(),
            }
          : note
      )
    )
  }

  const deleteNote = (id) => {
    setNotes(current =>
      current.filter(note => note.id !== id)
    )
  }

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
  }
}
