
import {
  CheckCircle2,
  Code2,
  Database,
  Smartphone
} from 'lucide-react'

const features = [
  {
    icon: CheckCircle2,
    title: 'Simple note management',
    text: 'Create, read, update, and delete notes easily.'
  },
  {
    icon: Database,
    title: 'Local Storage',
    text: 'Your notes are saved in your browser.'
  },
  {
    icon: Code2,
    title: 'Built with React',
    text: 'Reusable components, React Hooks, and routing.'
  },
  {
    icon: Smartphone,
    title: 'Responsive design',
    text: 'Works on desktop, tablet, and mobile screens.'
  }
]

export default function About() {
  return (
    <main className="main-content">
      <header className="page-header">
        <div>
          <span className="eyebrow">
            ABOUT THIS PROJECT
          </span>

          <h1>
            Made for your ideas
            <span className="heading-period">.</span>
          </h1>

          <p className="page-subtitle">
            A simple place to capture thoughts and keep them organized.
          </p>
        </div>
      </header>

      <section className="about-panel">
        <div className="about-intro">
          <span className="about-logo">
            <Code2 size={25} />
          </span>

          <div>
            <h2>NoteSpace</h2>
            <p>A Notes Management Application</p>
          </div>
        </div>

        <p className="about-description">
          NoteSpace is a learning project built with React.
          It helps users create, manage, and organize their
          everyday notes in a simple interface.
        </p>

        <div className="feature-grid">
          {features.map(({ icon: Icon, title, text }) => (
            <article className="feature-item" key={title}>
              <span>
                <Icon size={19} />
              </span>

              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="tech-stack">
          <span className="eyebrow">TECHNOLOGIES</span>

          <div>
            {[
              'React.js',
              'Vite',
              'JavaScript',
              'React Router',
              'CSS',
              'Local Storage'
            ].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
