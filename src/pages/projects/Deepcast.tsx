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
  .project h1 {
    margin: 0 0 1.5rem;
    font-size: 13px;
    font-weight: 500;
  }
  .project .lede {
    margin: 0 auto 3rem;
    color: #6b5840;
    max-width: 30rem;
  }
  .project .preview {
    display: block;
    width: min(56rem, calc(100vw - 3rem));
    max-width: none;
    margin: 0 50% 0;
    transform: translateX(-50%);
    border-radius: 10px;
    background: #ebe2cc;
    box-shadow: 0 1px 0 rgba(42, 31, 15, 0.08), 0 18px 48px rgba(42, 31, 15, 0.08);
  }
`

export default function Deepcast() {
  useEffect(() => {
    const prevTitle = document.title
    document.title = 'deepcast · Harun Abdi'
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

      <h1>deepcast</h1>
      <p className="lede">I built DeepCast because I love learning through audio, but tools like NotebookLM often felt too shallow and analogy-heavy. So I wanted a way to turn any article, PDF, or book into a podcast that actually explains the material in depth.</p>

      <img
        className="preview"
        src="/projects/deepcast-preview.png"
        alt="DeepCast audio player preview"
      />
    </div>
  )
}
