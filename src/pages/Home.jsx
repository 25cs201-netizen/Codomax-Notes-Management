
import { useEffect, useMemo, useState } from 'react'
import { Search, Plus, NotebookText, X } from 'lucide-react'
import NoteCard from '../components/NoteCard'
import NoteModal from '../components/NoteModal'

export default function Home({
  notes,
  addNote,
  updateNote,
  deleteNote,
  openCreate,
}) {
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    if (openCreate) {
      setEditing(null)
      setShowModal(true)
    }
  }, [openCreate])

  const filteredNotes = useMemo(() => {
    const term = search.trim().toLowerCase()

    if (!term) return notes

    return notes.filter((note) =>
      `${note.title} ${note.content}`
        .toLowerCase()
        .includes(term)
    )
  }, [notes, search])

  function startCreate() {
    setEditing(null)
    setShowModal(true)
  }

  function startEdit(note) {
    setEditing(note)
    setShowModal(true)
  }

  function saveNote(values) {
    if (editing) {
      updateNote(editing.id, values)
    } else {
      addNote(values)
    }

    setShowModal(false)
    setEditing(null)
  }

  function removeNote(id) {
    if (window.confirm('Delete this note?')) {
      deleteNote(id)
    }
  }

  return (
    <main className="main-content">
      <header className="page-header">
        <div>
          <span className="eyebrow">
            YOUR PERSONAL WORKSPACE
          </span>

          <h1>
            All notes<span className="heading-period">.</span>
          </h1>

          <p className="page-subtitle">
            A clear space for everything on your mind.
          </p>
        </div>

        <button
          className="button-primary header-create"
          onClick={startCreate}
        >
          <Plus size={18} /> New note
        </button>
      </header>

      <section className="toolbar">
        <div className="search-box">
          <Search size={18} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your notes..."
            aria-label="Search notes"
          />

          {search && (
            <button
              onClick={() => setSearch('')}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <span className="results-count">
          {filteredNotes.length}{' '}
          {filteredNotes.length === 1 ? 'note' : 'notes'}
        </span>
      </section>

      {filteredNotes.length > 0 ? (
        <section className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={startEdit}
              onDelete={removeNote}
            />
          ))}

          <button
            className="add-card"
            onClick={startCreate}
          >
            <span className="add-card-icon">
              <Plus size={22} />
            </span>

            <strong>Create a new note</strong>

            <span>
              Capture an idea before it disappears.
            </span>
          </button>
        </section>
      ) : (
        <div className="empty-state">
          <span className="empty-icon">
            <NotebookText size={28} />
          </span>

          <h2>
            {search ? 'No matching notes' : 'Your notebook is ready'}
          </h2>

          <p>
            {search
              ? 'Try another search term.'
              : 'Create your first note and start collecting your ideas.'}
          </p>

          {search ? (
            <button
              className="button-secondary"
              onClick={() => setSearch('')}
            >
              Clear search
            </button>
          ) : (
            <button
              className="button-primary"
              onClick={startCreate}
            >
              <Plus size={17} /> Create a note
            </button>
          )}
        </div>
      )}

      {showModal && (
        <NoteModal
          note={editing}
          onClose={() => {
            setShowModal(false)
            setEditing(null)
          }}
          onSave={saveNote}
        />
      )}
    </main>
  )
}
