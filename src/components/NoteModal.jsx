
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const colors = ['lavender', 'mint', 'peach', 'blue']

export default function NoteModal({ note, onClose, onSave }) {
  const [title, setTitle] = useState(note?.title || '')
  const [content, setContent] = useState(note?.content || '')
  const [color, setColor] = useState(note?.color || 'lavender')

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKey)

    return () => {
      window.removeEventListener('keydown', handleKey)
    }
  }, [onClose])

  function handleSubmit(event) {
    event.preventDefault()

    if (!title.trim() && !content.trim()) return

    onSave({
      title: title.trim() || 'Untitled note',
      content: content.trim(),
      color,
    })
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="note-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-heading">
          <div>
            <span className="eyebrow">
              {note ? 'EDIT NOTE' : 'NEW NOTE'}
            </span>
            <h2 id="modal-title">
              {note ? 'Update your note' : 'Create a note'}
            </h2>
          </div>

          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="note-title">Title</label>
          <input
            id="note-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give your note a title"
            autoFocus
          />

          <label htmlFor="note-content">Your note</label>
          <textarea
            id="note-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write down your thoughts..."
            rows="7"
          />

          <label>Note colour</label>

          <div className="color-options">
            {colors.map((item) => (
              <button
                type="button"
                key={item}
                aria-label={`${item} colour`}
                aria-pressed={color === item}
                className={`color-choice ${item} ${
                  color === item ? 'selected' : ''
                }`}
                onClick={() => setColor(item)}
              />
            ))}
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="button-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="button-primary">
              {note ? 'Save changes' : 'Create note'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
