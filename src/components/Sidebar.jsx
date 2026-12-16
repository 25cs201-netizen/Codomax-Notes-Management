
import { NavLink } from 'react-router-dom'
import { BookOpen, Home, Info, NotebookPen } from 'lucide-react'

export default function Sidebar({ noteCount, onCreate }) {
  return (
    <aside className="sidebar">
      <NavLink to="/" className="brand">
        <span className="brand-icon">
          <NotebookPen size={21} />
        </span>
        <span>NoteSpace</span>
      </NavLink>

      <div className="sidebar-label">WORKSPACE</div>

      <nav className="side-nav">
        <NavLink to="/" end className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }>
          <Home size={18} />
          <span>All notes</span>
          <span className="nav-count">{noteCount}</span>
        </NavLink>

        <NavLink to="/about" className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }>
          <Info size={18} />
          <span>About</span>
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-tip">
          <BookOpen size={19} />
          <strong>A little note goes a long way.</strong>
          <p>Keep your thoughts in one place.</p>
        </div>

        <button className="sidebar-create" onClick={onCreate}>
          + New note
        </button>
      </div>
    </aside>
  )
}
