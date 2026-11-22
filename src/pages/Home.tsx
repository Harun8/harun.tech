import { useEffect, useState } from 'react'
import { Link } from 'react-router'

type Shot = { src: string; alt: string; phone?: boolean }

type Project = {
  slug: string
  label: string
  kind: string
  stage: string
  pitch: string
  body: string
  proof: string
  proofLabel: string
  shots: Shot[]
  to?: string
  href?: string
}

const work: Project[] = [
  {
    slug: 'promte',
    label: 'promte',
    kind: 'full time',
    stage: '#dfe7e4',
    pitch: 'AI that Danish municipalities trust with citizen data.',
    body: 'One in five Danish kommuner use Promte. I build Guardrails, which stops CPR numbers before they reach ChatGPT, the live interpreter Tolk, meeting notes and self-hosted setups.',
    proof: '1,345',
    proofLabel: 'commits since July',
    shots: [{ src: '/projects/promte-guardrails.jpg', alt: 'Promte Guardrails blocks a message with a CPR number in ChatGPT' }],
    href: 'https://promte.com',
  },
  {
    slug: 'secondshopper',
    label: 'secondshopper',
    kind: 'part time',
    stage: '#e9e1d4',
    pitch: 'Every second-hand shop in Denmark, on one map.',
    body: 'I own the backend and the data: Laravel to Node 24 in production without breaking the app, and a pipeline that screened 82,444 places to find the shops worth adding.',
    proof: '3,441',
    proofLabel: 'shops found to review',
    shots: [
      { src: '/projects/secondshopper-photo.jpg', alt: 'Shop photo in the SecondShopper app', phone: true },
      { src: '/projects/secondshopper-map.jpg', alt: 'SecondShopper map of second-hand shops in Copenhagen', phone: true },
      { src: '/projects/secondshopper-shop.jpg', alt: 'SecondShopper shop page with opening hours and gallery', phone: true },
    ],
    href: 'https://secondshopper.dk',
  },
  {
    slug: 'abion',
    label: 'abion it',
    kind: 'client',
    stage: '#e2e5ec',
    pitch: 'Legal complaints drafted in minutes, not hours.',
    body: 'A Teams agent that interviews the lawyer, looks up WHOIS data, finds precedent and returns a validated DOCX ready for review.',
    proof: '4–6 h → min',
    proofLabel: 'per UDRP complaint',
    shots: [{ src: '/projects/abion-poster.jpg', alt: 'Abion UDRP agent in Microsoft Teams' }],
    to: '/projects/abion',
  },
  {
    slug: 'clevercost',
    label: 'clevercost',
    kind: 'client',
    stage: '#ebe2cf',
    pitch: 'Invoices read right, even at 1,000+ lines.',
    body: 'A prototype that marked wrong data as done became a system that is accurate, fast on 45-page invoices, and fails loudly when it should.',
    proof: '95%',
    proofLabel: 'accuracy, up from ~60%',
    shots: [],
    to: '/projects/clevercost',
  },
]

const personal: Project[] = [
  {
    slug: 'askpdfs',
    label: 'askpdfs.io',
    kind: 'web app',
    stage: '#e5e3dd',
    pitch: 'Ask questions about PDFs too big for any chatbot.',
    body: 'Hybrid retrieval, tiered parsing and routing across several LLMs, so long documents still give precise answers.',
    proof: 'Live',
    proofLabel: 'askpdfs.io',
    shots: [{ src: '/projects/askpdfs-landing.png', alt: 'askpdfs.io landing page' }],
    to: '/projects/askpdfs',
  },
  {
    slug: 'billigbid',
    label: 'billigbid',
    kind: 'ios',
    stage: '#e5eadc',
    pitch: 'Cheaper groceries. Less food in the bin.',
    body: 'An iOS app that shows discounted food near you before stores throw it out. Made for people who need to make every krone count.',
    proof: 'iOS',
    proofLabel: 'Denmark',
    shots: [
      { src: '/projects/billigbid-1.jpg', alt: 'Billigbid store selection', phone: true },
      { src: '/projects/billigbid-2.jpg', alt: 'Billigbid discounted offers', phone: true },
    ],
    to: '/projects/billigbid',
  },
  {
    slug: 'veya',
    label: 'veya',
    kind: 'ios',
    stage: '#e0e5ea',
    pitch: 'A fitness coach that actually reads your data.',
    body: 'HealthKit, Strava and Hevy in one Swift app, with an on-device Gemma model that turns it into concrete feedback.',
    proof: 'Soon',
    proofLabel: 'on TestFlight',
    shots: [
      { src: '/projects/veya-dashboard.jpg', alt: 'Veya dashboard', phone: true },
      { src: '/projects/veya-recovery.jpg', alt: 'Veya recovery view', phone: true },
    ],
    to: '/projects/veya',
  },
  {
    slug: 'dagensland',
    label: 'dagensland.dk',
    kind: 'web game',
    stage: '#dfe8e2',
    pitch: 'A daily geography game, Wordle-style.',
    body: 'A Danish, Wordle-inspired geography game. Free on the web.',
    proof: '3,500+',
    proofLabel: 'unique visitors',
    shots: [{ src: '/projects/dagensland-story.png', alt: 'dagensland.dk game', phone: true }],
    to: '/projects/dagensland',
  },
  {
    slug: 'tid',
    label: 'tid',
    kind: 'ios shortcut',
    stage: '#ebe2cf',
    pitch: 'Your calendar, one sentence away.',
    body: 'Press the iPhone Action button, say what you need, and the event exists with the right date, time and reminder. No app.',
    proof: '1 sentence',
    proofLabel: 'from thought to event',
    shots: [],
    to: '/projects/tid',
  },
  {
    slug: 'deepcast',
    label: 'deepcast',
    kind: 'web app',
    stage: '#e3e1e9',
    pitch: 'Any book or article, as a podcast that goes deep.',
    body: 'I wanted audio that explains, not summarises. DeepCast turns articles, PDFs and books into long-form episodes.',
    proof: 'Audio',
    proofLabel: 'from any text',
    shots: [{ src: '/projects/deepcast-preview.png', alt: 'DeepCast preview' }],
    to: '/projects/deepcast',
  },
  {
    slug: 'exifm',
    label: 'exifm',
    kind: 'npm',
    stage: '#ebe2cf',
    pitch: 'Strip GPS from photos before you share them.',
    body: 'A tiny npm package that fixes JPEG orientation and removes location data safely.',
    proof: 'npx exifm',
    proofLabel: 'Node.js utility',
    shots: [],
    to: '/projects/exifm',
  },
]

const all = [...work, ...personal]
const groups = [
  { name: 'work', items: work },
  { name: 'personal', items: personal },
]

const styles = `
  html, body {
    background: #f5efe2;
    color: #2a1f0f;
    margin: 0;
    font: 13px/1.65 -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .hs { display: flex; min-height: 100vh; }
  .hs a { color: #2a1f0f; }
  .hs-side {
    flex: 0 0 420px;
    box-sizing: border-box;
    padding: 56px 40px;
    display: flex;
    flex-direction: column;
    gap: 28px;
  }
  .hs-side h1 { margin: 0; font-size: 13px; font-weight: 500; }
  .hs-muted { color: #6b5840; }
  .hs-faint { color: #8a7a5c; }
  .hs-intro p { margin: 0; }
  .hs-now { display: flex; flex-direction: column; gap: 4px; }
  .hs-now span { display: inline-flex; gap: 8px; align-items: center; }
  .hs-dot { width: 6px; height: 6px; border-radius: 999px; background: #3f7a4f; flex: none; }
  .hs-group-name {
    display: block;
    padding: 6px 0;
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #8a7a5c;
  }
  .hs-group { padding-bottom: 16px; }
  .hs-group ul { list-style: none; margin: 0; padding: 0; }
  .hs-item { border-top: 1px solid #e3d9c3; }
  .hs-item button {
    appearance: none;
    width: 100%;
    background: transparent;
    border: 0;
    padding: 9px 0;
    font: inherit;
    color: inherit;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    gap: 12px;
    text-align: left;
  }
  .hs-item button:focus-visible { outline: 2px solid #2a1f0f; outline-offset: 2px; border-radius: 4px; }
  .hs-item.on .hs-item-label { font-weight: 600; }
  .hs-item-pitch { margin: 0 0 12px; color: #4d3d26; font-size: 14px; line-height: 1.55; }
  .hs-contact { display: flex; flex-wrap: wrap; gap: 18px; margin-top: auto; }
  .hs-contact a { text-decoration: none; color: #6b5840; }
  .hs-contact a:hover { color: #2a1f0f; }
  .hs-contact a.mail { color: #2a1f0f; border-bottom: 1px solid #c9bea3; }

  .hs-main { flex: 1 1 auto; min-width: 0; box-sizing: border-box; padding: 24px; }
  .hs-stage {
    position: sticky;
    top: 24px;
    height: calc(100vh - 48px);
    min-height: 600px;
    border-radius: 26px;
    overflow: hidden;
    transition: background-color 400ms ease;
  }
  .hs-shots {
    position: absolute;
    inset: 0 0 180px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    padding: 40px 48px 0;
    animation: hs-in 420ms ease both;
  }
  .hs-shots img.phone {
    height: min(440px, 80%);
    width: auto;
    max-width: 30%;
    object-fit: cover;
    border-radius: 28px;
    box-shadow: 0 30px 60px -30px rgba(42, 31, 15, 0.55);
  }
  .hs-shots img.phone:nth-child(1) { transform: translateY(24px); }
  .hs-shots img.phone:nth-child(2) { transform: translateY(-24px); }
  .hs-shots img.phone:nth-child(3) { transform: translateY(36px); }
  .hs-shots img.wide {
    width: 92%;
    max-height: 100%;
    object-fit: contain;
    border-radius: 12px;
    box-shadow: 0 30px 60px -30px rgba(42, 31, 15, 0.55);
  }
  .hs-big {
    font-size: clamp(64px, 9vw, 140px);
    font-weight: 600;
    letter-spacing: -0.05em;
    line-height: 1;
  }
  .hs-card {
    position: absolute;
    left: 24px;
    right: 24px;
    bottom: 24px;
    background: #fbf7ee;
    border-radius: 18px;
    padding: 22px 24px;
    display: flex;
    flex-wrap: wrap;
    gap: 16px 32px;
    align-items: flex-end;
    justify-content: space-between;
    box-shadow: 0 10px 30px -18px rgba(42, 31, 15, 0.4);
  }
  .hs-card-text { flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
  .hs-card-pitch { font-size: 22px; line-height: 1.2; font-weight: 600; letter-spacing: -0.02em; }
  .hs-card-body { color: #4d3d26; font-size: 14px; line-height: 1.55; }
  .hs-card-proof { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: 2px; text-align: right; }
  .hs-card-proof strong { font-size: 40px; font-weight: 600; letter-spacing: -0.04em; line-height: 1; }
  .hs-card-proof a { margin-top: 8px; text-decoration: none; border-bottom: 1px solid #2a1f0f; }

  .hs-inline { display: none; }

  @keyframes hs-in {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: none; }
  }

  @media (max-width: 900px) {
    .hs { display: block; }
    .hs-side { padding: 40px 16px 48px; }
    .hs-main { display: none; }
    .hs-inline {
      display: block;
      margin: 0 0 16px;
      border-radius: 18px;
      overflow: hidden;
    }
    .hs-inline .hs-shots {
      position: static;
      height: 320px;
      padding: 24px 16px;
      box-sizing: border-box;
      gap: 12px;
    }
    .hs-inline .hs-shots img.phone { height: 260px; border-radius: 20px; }
    .hs-inline .hs-shots img.phone:nth-child(n) { transform: none; }
    .hs-inline .hs-big { font-size: 56px; }
    .hs-inline-foot {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      padding: 12px 16px 14px;
      background: #fbf7ee;
    }
    .hs-inline-foot strong { font-size: 22px; letter-spacing: -0.03em; }
    .hs-inline-foot a { text-decoration: none; border-bottom: 1px solid #2a1f0f; }
  }
`

function Shots({ project }: { project: Project }) {
  const phones = project.shots.filter((s) => s.phone)
  const wide = project.shots.find((s) => !s.phone)
  return (
    <div className="hs-shots" key={project.slug}>
      {phones.length > 0 &&
        phones.map((s) => <img key={s.src} className="phone" src={s.src} alt={s.alt} />)}
      {phones.length === 0 && wide && <img className="wide" src={wide.src} alt={wide.alt} />}
      {project.shots.length === 0 && <span className="hs-big">{project.proof}</span>}
    </div>
  )
}

function StoryLink({ project }: { project: Project }) {
  if (project.to) return <Link to={project.to}>read the story →</Link>
  if (project.href)
    return (
      <a href={project.href} target="_blank" rel="noreferrer">
        visit {project.label} →
      </a>
    )
  return null
}

export default function Home() {
  const [sel, setSel] = useState('promte')
  const cur = all.find((p) => p.slug === sel) ?? all[0]

  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Harun Abdi'
    const styleEl = document.createElement('style')
    styleEl.textContent = styles
    document.head.appendChild(styleEl)
    for (const p of all) for (const s of p.shots) new Image().src = s.src
    return () => {
      document.title = prevTitle
      styleEl.remove()
    }
  }, [])

  return (
    <div className="hs">
      <div className="hs-side">
        <div className="hs-intro">
          <h1>Harun Abdi</h1>
          <p className="hs-muted">software engineer. i just love building things</p>
        </div>

        <div className="hs-now">
          <span>
            <span className="hs-dot" aria-hidden="true" />
            software engineer @ promte <span className="hs-faint">· full time</span>
          </span>
          <span>
            <span className="hs-dot" aria-hidden="true" />
            software engineer @ secondshopper <span className="hs-faint">· part time</span>
          </span>
        </div>

        <nav aria-label="Projects">
          {groups.map((g) => (
            <div className="hs-group" key={g.name}>
              <span className="hs-group-name">{g.name}</span>
              <ul>
                {g.items.map((p) => {
                  const on = p.slug === cur.slug
                  return (
                    <li className={`hs-item${on ? ' on' : ''}`} key={p.slug}>
                      <button
                        type="button"
                        aria-expanded={on}
                        aria-controls="hs-stage"
                        onClick={() => setSel(p.slug)}
                      >
                        <span className="hs-item-label">{p.label}</span>
                        <span className="hs-faint">{p.proof}</span>
                      </button>
                      {on && (
                        <>
                          <p className="hs-item-pitch">{p.pitch}</p>
                          <div className="hs-inline" style={{ background: p.stage }}>
                            <Shots project={p} />
                            <div className="hs-inline-foot">
                              <span>
                                <strong>{p.proof}</strong> <span className="hs-muted">{p.proofLabel}</span>
                              </span>
                              <StoryLink project={p} />
                            </div>
                          </div>
                        </>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="hs-contact">
          <a className="mail" href="mailto:harunabdi8@gmail.com">harunabdi8@gmail.com</a>
          <a href="https://github.com/harun8" target="_blank" rel="noreferrer">github</a>
          <a href="https://www.linkedin.com/in/harun-abdi/" target="_blank" rel="noreferrer">linkedin</a>
        </div>
      </div>

      <main className="hs-main">
        <section id="hs-stage" className="hs-stage" style={{ background: cur.stage }} aria-live="polite">
          <Shots project={cur} />
          <div className="hs-card">
            <div className="hs-card-text">
              <span className="hs-faint">
                {cur.label} · {cur.kind}
              </span>
              <span className="hs-card-pitch">{cur.pitch}</span>
              <span className="hs-card-body">{cur.body}</span>
            </div>
            <div className="hs-card-proof">
              <strong>{cur.proof}</strong>
              <span className="hs-muted">{cur.proofLabel}</span>
              <StoryLink project={cur} />
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
