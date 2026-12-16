
import { useState } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import About from './pages/About'
import { useNotes } from './hooks/useNotes'

function App() {
  const { notes, addNote, updateNote, deleteNote } = useNotes()
  const [createSignal, setCreateSignal] = useState(0)
  const location = useLocation()
  const navigate = useNavigate()

  function requestCreate() {
    if (location.pathname !== '/') navigate('/')
    setCreateSignal(value => value + 1)
  }

  return (
    <div className="app-shell">
      <Sidebar noteCount={notes.length} onCreate={requestCreate} />
      <div className="content-area">
        <Routes>
          <Route path="/" element={
            <Home
              notes={notes}
              addNote={addNote}
              updateNote={updateNote}
              deleteNote={deleteNote}
              openCreate={createSignal}
            />
          } />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
