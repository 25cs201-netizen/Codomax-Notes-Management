
import { CalendarDays, Pencil, Trash2 } from 'lucide-react'

export default function NoteCard({ note, onEdit, onDelete }) {
  const date = new Date(note.updatedAt).toLocaleDateString(
    undefined,
    {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }
  )

  return (
    <article className={`note-card ${note.color || 'lavender'}`}>
      <div className="note-card-top">
        <span className="note-dot" />

        <div className="card-actions">
          <button
            aria-label="Edit note"
            title="Edit note"
            onClick={() => onEdit(note)}
          >
            <Pencil size={16} />
          </button>

          <button
            aria-label="Delete note"
            title="Delete note"
            onClick={() => onDelete(note.id)}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <button
        className="note-open"
        onClick={() => onEdit(note)}
      >
        <h2>{note.title || 'Untitled note'}</h2>
        <p>{note.content || 'No additional text'}</p>
      </button>

      <div className="note-date">
        <CalendarDays size={14} />
        Updated {date}
      </div>
    </article>
  )
}
