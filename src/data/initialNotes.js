
export const initialNotes = [
  {
    id: 'welcome-note',
    title: 'Welcome to NoteSpace',
    content: 'This is your personal space for ideas, reminders, and plans. Create a note to get started!',
    color: 'lavender',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'project-ideas',
    title: 'Project ideas',
    content: '• Build a portfolio website\n• Practice React components\n• Learn more about responsive design',
    color: 'mint',
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'daily-plan',
    title: 'Daily plan',
    content: 'Review tasks, learn something new, and make steady progress on my goals.',
    color: 'peach',
    updatedAt: new Date(Date.now() - 172800000).toISOString(),
  },
]
