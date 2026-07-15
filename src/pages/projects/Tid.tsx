import { useEffect } from 'react'
import { Link } from 'react-router'

const styles = `
  html, body {
    background: #f5efe2;
    color: #2a1f0f;
    margin: 0;
    font: 13px/1.65 -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  body.project-page { padding: 4rem 1.5rem 5rem; }
  .project { max-width: 36rem; margin: 0 auto; text-align: center; }
  .project .back {
    display: inline-block;
    margin-bottom: 4rem;
    color: #a89977;
    text-decoration: none;
    border-bottom: 1px solid transparent;
    padding-bottom: 1px;
  }
  .project .back:hover { color: #2a1f0f; border-bottom-color: #c9bea3; }
  .project .logo {
    display: block;
    width: 7rem;
    height: 7rem;
    margin: 0 auto 1.5rem;
    border-radius: 24%;
  }
  .project h1 {
    margin: 0 0 1.5rem;
    font-size: 13px;
    font-weight: 500;
  }
  .project .lede {
    margin: 0 auto 3rem;
    color: #6b5840;
    max-width: 31rem;
  }
  .project .story {
    max-width: 31rem;
    margin: 0 auto;
    text-align: left;
  }
  .project .story h2 {
    margin: 0 0 0.75rem;
    font-size: 13px;
    font-weight: 500;
  }
  .project .story p {
    margin: 0;
    color: #6b5840;
  }
`

export default function Tid() {
  useEffect(() => {
    const prevTitle = document.title
    document.title = 'tid · Harun Abdi'
    document.body.classList.add('project-page')
    const styleEl = document.createElement('style')
    styleEl.textContent = styles
    document.head.appendChild(styleEl)
    return () => {
      document.title = prevTitle
      document.body.classList.remove('project-page')
      styleEl.remove()
    }
  }, [])

  return (
    <div className="project">
      <Link to="/" className="back">← back</Link>

      <img className="logo" src="/projects/tid-logo.svg" alt="Tid logo" />
      <h1>tid</h1>
      <p className="lede">Tid turns a natural language voice request into a calendar event in seconds. Trigger it with the iPhone Action button, say what you need, and it is added with the right date, time, and reminder. No app required.</p>

      <section className="story">
        <h2>why I made it</h2>
        <p>I never used a calendar because keeping appointments in my head worked until I forgot a meeting and felt awful. Adding an event the usual way felt like too much friction: open the app, find the date, type the details, then choose from a limited set of reminders. I built Tid so adding something to my calendar is as quick as saying it.</p>
      </section>
    </div>
  )
}
