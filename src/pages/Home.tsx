import { useEffect } from 'react'
import styles from './home.css?raw'

type Lang = 'da' | 'en'

const T = {
  da: { copy: 'Kopiér', copied: 'Kopieret', selected: 'Markeret, tryk kopiér' },
  en: { copy: 'Copy', copied: 'Copied', selected: 'Selected, press copy' },
}

const EMAIL = 'harunabdi8@gmail.com'

export default function Home() {
  useEffect(() => {
    const prevTitle = document.title
    const prevLang = document.documentElement.lang
    document.title = 'Harun Abdi'
    const styleEl = document.createElement('style')
    styleEl.textContent = styles
    document.head.appendChild(styleEl)

    const page = document.getElementById('page')!
    const ss = document.getElementById('ss')!
    const copy = document.getElementById('copy')!
    const mail = document.getElementById('mail')!
    let lang: Lang = 'da'
    let timer = 0
    const off: Array<() => void> = []
    const on = (el: Element, fn: () => void) => {
      el.addEventListener('click', fn)
      off.push(() => el.removeEventListener('click', fn))
    }

    const setLang = (l: string | null) => {
      lang = l === 'en' ? 'en' : 'da'
      page.setAttribute('data-lang', lang)
      document.documentElement.lang = lang
      page.querySelectorAll<HTMLImageElement>(`[data-${lang}-alt]`).forEach((el) => {
        el.alt = el.getAttribute(`data-${lang}-alt`) ?? ''
      })
      page.querySelectorAll(`[data-${lang}-label]`).forEach((el) => {
        el.setAttribute('aria-label', el.getAttribute(`data-${lang}-label`) ?? '')
      })
      page.querySelectorAll('.lang button').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-set') === lang))
      })
      copy.textContent = T[lang].copy
      try {
        localStorage.setItem('lang', lang)
      } catch {
        /* storage unavailable */
      }
    }

    let start: string | null = 'da'
    try {
      start = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang') || 'da'
    } catch {
      /* storage unavailable */
    }
    setLang(start)
    page.querySelectorAll('.lang button').forEach((b) => on(b, () => setLang(b.getAttribute('data-set'))))

    ss.querySelectorAll('.toggle button').forEach((b) =>
      on(b, () => {
        ss.setAttribute('data-view', b.getAttribute('data-v') ?? 'after')
        ss.querySelectorAll('.toggle button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
      }),
    )

    const selectMail = () => {
      const r = document.createRange()
      r.selectNodeContents(mail)
      const s = window.getSelection()
      s?.removeAllRanges()
      s?.addRange(r)
      copy.textContent = T[lang].selected
    }
    on(copy, () => {
      const done = () => {
        copy.textContent = T[lang].copied
        clearTimeout(timer)
        timer = window.setTimeout(() => (copy.textContent = T[lang].copy), 1800)
      }
      try {
        navigator.clipboard.writeText(EMAIL).then(done, selectMail)
      } catch {
        selectMail()
      }
    })

    return () => {
      off.forEach((f) => f())
      clearTimeout(timer)
      styleEl.remove()
      document.title = prevTitle
      document.documentElement.lang = prevLang
    }
  }, [])

  return (
    <div className="wrap" id="page" data-lang="da">
      <header className="top">
        <div className="lang" role="group" aria-label="Sprog / Language">
          <button type="button" data-set="da" aria-pressed="true" lang="da">DA</button>
          <button type="button" data-set="en" aria-pressed="false" lang="en">EN</button>
        </div>
      </header>

      <main id="top">
        <div className="hero">
          <div className="intro">
            <div className="nm">
              <h1>Harun Abdi</h1>
              <p>Software engineer @ Promte<br />Software engineer @ SecondShopper</p>
            </div>
            <dl className="cos">
              <div><dt>Promte</dt><dd data-l="da">Sikker AI-platform til offentlige og andre samfundskritiske organisationer. Brugt af over en fjerdedel af de danske kommuner.</dd><dd data-l="en">A secure AI platform for public sector and other critical organisations. Used by more than a quarter of Danish municipalities.</dd></div>
              <div><dt>SecondShopper</dt><dd data-l="da">En app, der samler genbrugsbutikkerne ét sted, så det er lige så nemt at købe brugt som nyt.</dd><dd data-l="en">An app that puts second-hand shops in one place, so buying used is as easy as buying new.</dd></div>
            </dl>
            <div className="reach">
              <a className="btn solid" href="#contact"><span data-l="da">Skriv til mig</span><span data-l="en">Get in touch</span></a>
              <a href="https://www.linkedin.com/in/harun-abdi/">LinkedIn</a>
            </div>
          </div>
          <img className="me" src="/img/portrait.jpg" data-da-alt="Portræt af Harun Abdi" data-en-alt="Portrait of Harun Abdi" alt="Portræt af Harun Abdi" />
        </div>

        <section id="work" style={{ paddingTop: '0' }}>
          <div className="sec-head"><h2><span data-l="da">Udvalgt arbejde</span><span data-l="en">Selected work</span></h2></div>

          <article className="case">
            <div className="plate g">
              <div className="win" role="img" data-da-label="Guardrails stopper en besked til ChatGPT med et navn og et CPR-nummer" data-en-label="Guardrails stops a message to ChatGPT that contains a name and a CPR number" aria-label="Guardrails stopper en besked til ChatGPT med et navn og et CPR-nummer">
                <div className="bar"><span>chatgpt.com</span><span className="on"><i></i>Promte Guardrails</span></div>
                <div className="block">
                  <span className="tag"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="5.2" width="8" height="5.8" rx="1.2" fill="currentColor"/><path d="M4 5.2V3.8a2 2 0 0 1 4 0v1.4" stroke="currentColor" strokeWidth="1.4" fill="none"/></svg>BLOKERET</span>
                  <strong>Afsendelsen blev blokeret</strong>
                  <p>Promte Guardrails stoppede beskeden, før AI-tjenesten kunne besvare den.</p>
                  <div className="chips">Fundet: <span>Personnavn</span><span>CPR-nummer</span></div>
                  <span className="fix">Ret besked</span>
                </div>
                <div className="composer">
                  <p>Denne sag omhandler <mark>Mette Testperson</mark>, og hendes personnummer er <mark>010101-1234</mark>.</p>
                  <span className="send" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 11.5V2.5M3 6.5l4-4 4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
                </div>
              </div>
              <span className="cap"><span data-l="da">Guardrails i ChatGPT. Testdata.</span><span data-l="en">Guardrails inside ChatGPT. Test data.</span></span>
            </div>
            <div className="case-meta">
              <div>
                <h3>Guardrails</h3>
                <p className="where"><span data-l="da">Promte, browserudvidelse</span><span data-l="en">Promte, browser extension</span></p>
                <p className="what" data-l="da">Når en sagsbehandler skriver til ChatGPT, læser Guardrails beskeden først. Den fanger CPR-numre, navne og otte andre typer persondata, før noget forlader browseren. Kommunen vælger, om den vil observere, advare eller blokere.</p>
                <p className="what" data-l="en">When a caseworker writes to ChatGPT, Guardrails reads the message first. It catches CPR numbers, names and eight other kinds of personal data before anything leaves the browser. The municipality decides whether to observe, warn or block.</p>
              </div>
              <div className="metrics">
                <div><b><span data-l="da">~10.000</span><span data-l="en">~10,000</span></b><span data-l="da">kommunale medarbejdere bruger den</span><span data-l="en">municipal employees use it</span></div>
                <div><b>10</b><span data-l="da">typer persondata, plus dem, man selv sætter op</span><span data-l="en">kinds of personal data, plus configurable ones</span></div>
              </div>
            </div>
          </article>

          <article className="case">
            <div className="plate c">
              <div>
                <p className="big num"><span data-l="da">9,7 mia.</span><span data-l="en">9.7 billion</span><small data-l="da">tegn fra byrådenes dagsordener, referater og bilag, fra 2022 til i dag, i ét feed, som assistenter kan læse.</small><small data-l="en">characters of council agendas, minutes and attachments, from 2022 until today, in one feed that assistants can read.</small></p>
                <div className="dots" role="img" data-da-label="98 felter, ét for hver kommune i Danmark" data-en-label="98 squares, one for each municipality in Denmark" aria-label="98 felter, ét for hver kommune i Danmark">
                  <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
                </div>
                <div className="legend"><span><i></i><span data-l="da">Fra alle 98 kommuner i Danmark</span><span data-l="en">From all 98 municipalities in Denmark</span></span></div>
              </div>
            </div>
            <div className="case-meta">
              <div>
                <h3><span data-l="da">Byrådsdata</span><span data-l="en">Council data</span></h3>
                <p className="where"><span data-l="da">Promte, datapipeline</span><span data-l="en">Promte, data pipeline</span></p>
                <p className="what" data-l="da">Jeg byggede en pipeline, der samler dagsordenerne fra alle 98 kommuner ét sted. Så kan assistenterne i Promte svare på, hvad byrådene har besluttet.</p>
                <p className="what" data-l="en">I built a pipeline that collects the agendas from all 98 municipalities in one place. That lets the assistants in Promte answer what the councils have decided.</p>
              </div>
              <div className="metrics">
                <div><b><span data-l="da">702.000+</span><span data-l="en">702,000+</span></b><span data-l="da">dagsordenpunkter</span><span data-l="en">agenda items</span></div>
                <div><b><span data-l="da">63.400+</span><span data-l="en">63,400+</span></b><span data-l="da">møder</span><span data-l="en">meetings</span></div>
                <div><b>98 / 98</b><span data-l="da">kommuner dækket</span><span data-l="en">municipalities covered</span></div>
              </div>
            </div>
          </article>

          <article className="case">
            <div className="plate m">
              <div className="flow" role="img" data-da-label="Det ældre ESDH-system TeamShare, on-prem hos Movia, læses af en Edge-udvidelse med Kerberos-login og synkroniseres hver time til Promte-platformen" data-en-label="The legacy case system TeamShare, on-prem at Movia, read by an Edge extension with Kerberos sign-in, synced every hour to the Promte platform" aria-label="Det ældre ESDH-system TeamShare, on-prem hos Movia, læses af en Edge-udvidelse med Kerberos-login og synkroniseres hver time til Promte-platformen">
                <div className="inside">
                  <em><span data-l="da">On-prem hos Movia</span><span data-l="en">On-prem at Movia</span></em>
                  <div className="node"><b>TeamShare</b><span data-l="da">Ældre ESDH-system med Movias sagsfiler. Kan ikke nås udefra.</span><span data-l="en">Legacy case system with Movia's files. Not reachable from outside.</span></div>
                  <div className="arrow"><svg width="44" height="12" viewBox="0 0 44 12" aria-hidden="true"><path d="M43 6H3M8 1 3 6l5 5" stroke="currentColor" strokeWidth="1.5" fill="none"/></svg><span data-l="da">Kerberos-login</span><span data-l="en">Kerberos sign-in</span></div>
                  <div className="node me"><b><span data-l="da">Edge-udvidelse</span><span data-l="en">Edge extension</span></b><span data-l="da">Kører på Movias pc'er. Den del byggede jeg.</span><span data-l="en">Runs on Movia's PCs. The part I built.</span></div>
                </div>
                <div className="arrow"><svg width="44" height="12" viewBox="0 0 44 12" aria-hidden="true"><path d="M1 6h40M36 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" fill="none"/></svg><span data-l="da">hver time</span><span data-l="en">every hour</span></div>
                <div className="node"><b><span data-l="da">Promte-platformen</span><span data-l="en">The Promte platform</span></b><span data-l="da">Movias AI-assistent svarer ud fra filerne.</span><span data-l="en">Movia's AI assistant answers from the files.</span></div>
              </div>
            </div>
            <div className="case-meta">
              <div>
                <h3><span data-l="da">TeamShare-broen</span><span data-l="en">The TeamShare bridge</span></h3>
                <p className="where"><span data-l="da">Promte, for Movia</span><span data-l="en">Promte, for Movia</span></p>
                <p className="what" data-l="da">Movias sagsfiler ligger i TeamShare, et ældre ESDH-system, der kører on-prem hos Movia. Det skulle tale sammen med Promte-platformen, men vores servere kan ikke nå det. Løsningen er en Edge-udvidelse, der logger ind med Kerberos, altså hver persons eget Windows-login, og synkroniserer filerne hver time.</p>
                <p className="what" data-l="en">Movia's case files live in TeamShare, a legacy case management system that runs on-prem at Movia. It had to talk to the Promte platform, but our servers can't reach it. The fix is an Edge extension that signs in with Kerberos, each person's own Windows login, and syncs the files every hour.</p>
              </div>
              <div className="metrics">
                <div><b><span data-l="da">Hver time</span><span data-l="en">Hourly</span></b><span data-l="da">synkronisering i baggrunden</span><span data-l="en">sync, in the background</span></div>
                <div><b>Kerberos</b><span data-l="da">login med hver persons Windows-konto</span><span data-l="en">sign-in with each person's Windows account</span></div>
                <div><b><span data-l="da">Delte</span><span data-l="en">Shared</span></b><span data-l="da">filer, medmindre man vælger flere</span><span data-l="en">files only, unless someone picks more</span></div>
              </div>
            </div>
          </article>

          <article className="case">
            <div className="plate s" id="ss" data-view="after">
              <div className="toggle" role="group" data-da-label="Vis appen efter eller før mit redesign" data-en-label="Show the app after or before my redesign" aria-label="Vis appen efter eller før mit redesign">
                <button type="button" aria-pressed="true" data-v="after"><span data-l="da">Efter</span><span data-l="en">After</span></button>
                <button type="button" aria-pressed="false" data-v="before"><span data-l="da">Før</span><span data-l="en">Before</span></button>
              </div>
              <div className="phones">
                <div className="phone"><img className="after bz" src="/img/ss-new-store2.jpg" data-da-alt="Efter: butiksside med brugerens foto, åbningstider og knap til rutevejledning" data-en-alt="After: shop page with a user photo, opening hours and a directions button" alt="Efter: butiksside med stort billede, adresse og knap til Tilføj foto" /><img className="before" src="/img/ss-old-store.jpg" data-da-alt="Før: den gamle butiksside" data-en-alt="Before: the old shop page" alt="Før: den gamle butiksside" /></div>
                <div className="phone"><img className="after bz" src="/img/ss-new-cat.jpg" data-da-alt="Efter: filtre med kategorier som store kort" data-en-alt="After: filters with categories as large cards" alt="Efter: filtre med kategorier som store kort" /><img className="before bz" src="/img/ss-old-cat.jpg" data-da-alt="Før: den gamle kategorivælger" data-en-alt="Before: the old category picker" alt="Før: den gamle kategorivælger" /></div>
                <div className="phone"><img className="after bz" src="/img/ss-new-profile.jpg" data-da-alt="Efter: profil med gemte butikker" data-en-alt="After: profile with saved shops" alt="Efter: profil med gemte butikker" /><img className="before bz" src="/img/ss-old-profile.jpg" data-da-alt="Før: den gamle profil, næsten tom" data-en-alt="Before: the old profile, almost empty" alt="Før: den gamle profil, næsten tom" /></div>
                <div className="phone"><img className="after bz" src="/img/ss-new-events2.jpg" data-da-alt="Efter: events med billeder og dato" data-en-alt="After: events with photos and dates" alt="Efter: events med billeder og dato" /><img className="before" src="/img/ss-old-events.jpg" data-da-alt="Før: den gamle eventliste" data-en-alt="Before: the old events list" alt="Før: den gamle eventliste" /></div>
                </div>
            </div>
            <div className="case-meta">
              <div>
                <h3>SecondShopper</h3>
                <p className="where"><span data-l="da">Siden september 2026</span><span data-l="en">Since September 2026</span></p>
                <p className="what" data-l="da">Jeg står for den tekniske retning, produktet og designet. Jeg overtog appen og byggede den om fra bunden. Tryk Før for at se, hvad jeg startede med.</p>
                <p className="what" data-l="en">I own the technical direction, the product and the design. I took over the app and rebuilt it from the ground up. Press Before to see what I started with.</p>
              </div>
              <div className="metrics words">
                <div><b><span data-l="da">Teknik</span><span data-l="en">Engineering</span></b><span data-l="da">Hele stakken, fra server til app</span><span data-l="en">The whole stack, from server to app</span></div>
                <div><b><span data-l="da">Produkt</span><span data-l="en">Product</span></b><span data-l="da">Brugerfotos, events og gemte butikker</span><span data-l="en">User photos, events and saved shops</span></div>
                <div><b>Design</b><span data-l="da">Hele appen, skærm for skærm</span><span data-l="en">The whole app, screen by screen</span></div>
              </div>
            </div>
          </article>
        </section>

        <section aria-labelledby="more-h" style={{ paddingTop: '0' }}>
          <div className="sec-head"><h2 id="more-h"><span data-l="da">Hvad jeg ellers laver hos Promte</span><span data-l="en">What else I do at Promte</span></h2></div>
          <div className="more">
            <div><b><span data-l="da">Workshops, hackathons og kundemøder</span><span data-l="en">Workshops, hackathons and customer meetings</span></b><p data-l="da">Jeg holder workshops og hackathons for bl.a. KL, Vejle Kommune, Gladsaxe Kommune og Faaborg-Midtfyn Kommune. Jeg er også med til gennemgangsmøder og salgsmøder.</p><p data-l="en">I run workshops and hackathons for KL, Vejle, Gladsaxe and Faaborg-Midtfyn municipalities, among others. I also join review meetings and sales meetings.</p></div>
            <div><b><span data-l="da">Udvikling og drift</span><span data-l="en">Development and operations</span></b><p data-l="da">Jeg bygger nye funktioner i platformen og integrationer til kundernes egne systemer, og jeg vedligeholder det, der allerede kører. Hos de kunder, der kører Promte on-prem, sætter jeg Linux-serverne op og holder dem sikre og opdaterede.</p><p data-l="en">I build new features in the platform and integrations with customers' own systems, and I maintain what is already running. For customers who run Promte on-prem, I set up the Linux servers and keep them secure and up to date.</p></div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-h">
          <div className="sec-head"><h2 id="about-h"><span data-l="da">Om mig</span><span data-l="en">About</span></h2></div>
          <div className="about">
            <div className="txt" data-l="da">
              <p>Jeg er nysgerrig af natur, og jeg elsker at bygge ting.</p>
              <p>Det, der driver mig, er at lave noget, der har en positiv effekt på dem, der bruger det. Det kan være en sagsbehandler, der trygt kan bruge AI, eller en, der finder en genbrugsbutik, de ikke kendte.</p>
            </div>
            <div className="txt" data-l="en">
              <p>I'm curious by nature, and I love building things.</p>
              <p>What drives me is making something that has a positive effect on the people who use it. That could be a caseworker who can use AI safely, or someone who finds a second-hand shop they didn't know about.</p>
            </div>
          </div>
        </section>

        <section id="experience" aria-labelledby="exp-h">
          <div className="sec-head"><h2 id="exp-h"><span data-l="da">Erfaring</span><span data-l="en">Experience</span></h2></div>
          <div className="rows">
            <div><span className="when"><span data-l="da">Nu</span><span data-l="en">Now</span></span><span><b>Promte</b><br /><span className="role"><span data-l="da">Software engineer</span><span data-l="en">Software engineer</span></span></span><p data-l="da">Guardrails, byrådsdata, integrationer som TeamShare-broen, servere og drift, workshops, hackathons og kundemøder.</p><p data-l="en">Guardrails, council data, integrations such as the TeamShare bridge, servers and operations, workshops, hackathons and customer meetings.</p></div>
            <div><span className="when"><span data-l="da">Nu</span><span data-l="en">Now</span></span><span><b>SecondShopper</b><br /><span className="role"><span data-l="da">Software engineer</span><span data-l="en">Software engineer</span></span></span><p data-l="da">Teknisk retning, produkt og design.</p><p data-l="en">Technical direction, product and design.</p></div>
            <div><span className="when">2025–26</span><span><b>Omika</b><br /><span className="role"><span data-l="da">Software engineer</span><span data-l="en">Software engineer</span></span></span><p data-l="da">AI-løsninger for kunder. Abion: juridiske klager skrevet på minutter i stedet for 4–6 timer. CleverCost: fakturalæsning fra ca. 60 % til 95 % korrekt.</p><p data-l="en">AI solutions for clients. Abion: legal complaints drafted in minutes instead of 4–6 hours. CleverCost: invoice reading from about 60 % to 95 % right.</p></div>
            <div><span className="when">2025</span><span><b>Landsbyggefonden</b><br /><span className="role"><span data-l="da">Software engineer, via Netcompany</span><span data-l="en">Software engineer, through Netcompany</span></span></span><p data-l="da">Løsninger til gennemgang og rapportering af drifts- og vedligeholdelsesdata. C#, MSSQL og Azure DevOps.</p><p data-l="en">Tools for reviewing and reporting operations and maintenance data. C#, MSSQL and Azure DevOps.</p></div>
            <div><span className="when">2025–26</span><span><b>Coding Pirates</b><br /><span className="role"><span data-l="da">Bestyrelsesmedlem og frivillig</span><span data-l="en">Board member and volunteer</span></span></span><p data-l="da">Aktiviteter, hvor børn og unge lærer at programmere gennem leg.</p><p data-l="en">Activities where children and young people learn to code through play.</p></div>
          </div>
        </section>

        <section aria-labelledby="side-h">
          <div className="sec-head"><h2 id="side-h"><span data-l="da">Sideprojekter</span><span data-l="en">Side projects</span></h2></div>
          <div className="side">
            <div className="sp">
              <div className="plate bb">
                <div className="bb-phones">
                  <img src="/img/bb-1.jpg" data-da-alt="Billigbid: den nærmeste butik og antal tilbud" data-en-alt="Billigbid: the nearest store and its number of deals" alt="Billigbid: den nærmeste butik og antal tilbud" />
                  <img src="/img/bb-2.jpg" data-da-alt="Billigbid: nedsatte varer med pris og besparelse" data-en-alt="Billigbid: discounted items with price and saving" alt="Billigbid: nedsatte varer med pris og besparelse" />
                  <img src="/img/bb-3.jpg" data-da-alt="Billigbid: varer filtreret på kød og fisk" data-en-alt="Billigbid: items filtered to meat and fish" alt="Billigbid: varer filtreret på kød og fisk" />
                </div>
              </div>
              <div><b>Billigbid</b><p data-l="da">Mad tæt på datoen, med rabat, i Netto, Føtex og Bilka. Mindre mad i skraldespanden.</p><p data-l="en">Food near its date, at a discount, at Netto, Føtex and Bilka. Less food in the bin.</p><span className="fact"><span data-l="da">iOS. Gratis, uden konto og uden reklamer.</span><span data-l="en">iOS. Free, no account, no ads.</span></span></div>
            </div>
            <a className="sp" href="https://dagensland.dk">
              <div className="plate dl">
                <div className="dl-pair">
                  <img src="/img/dl-game.jpg" data-da-alt="Dagensland: gæt på en globus, landene farves efter afstand" data-en-alt="Dagensland: guesses on a globe, coloured by distance" alt="Dagensland: gæt på en globus, landene farves efter afstand" />
                  <img src="/img/dl-win.jpg" data-da-alt="Dagensland: Finland gættet på 4 forsøg" data-en-alt="Dagensland: Finland guessed in 4 tries" alt="Dagensland: Finland gættet på 4 forsøg" />
                </div>
              </div>
              <div><b>Dagensland</b><p data-l="da">Et dagligt geografispil. Ét land om dagen.</p><p data-l="en">A daily geography game. One country a day.</p><span className="fact"><span data-l="da">Over 10.000 besøgende.</span><span data-l="en">Over 10,000 visitors.</span></span></div>
            </a>
          </div>
        </section>

        </main>

      <footer id="contact">
        <div className="sec-head"><h2><span data-l="da">Kontakt</span><span data-l="en">Contact</span></h2></div>
        <div className="rows f-list">
          <div><span className="when"><span data-l="da">E-mail</span><span data-l="en">Email</span></span><a className="addr" href="mailto:harunabdi8@gmail.com" id="mail">harunabdi8@gmail.com</a><span className="f-act"><button className="btn" type="button" id="copy">Kopiér</button></span></div>
          <div><span className="when">LinkedIn</span><a className="addr" href="https://www.linkedin.com/in/harun-abdi/">linkedin.com/in/harun-abdi</a><span></span></div>
        </div>
        <div className="f-meta"><span>Harun Abdi</span><span>2026</span></div>
      </footer>
    </div>
  )
}
