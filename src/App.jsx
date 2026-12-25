import { useEffect, useState } from 'react'
import RoofScene from './components/RoofScene.jsx'

const phone = '612-556-2335'
const email = 'Talib.hamzah@yahoo.com'
const inspectionLink = '#contact'

const services = [
  {
    number: '01',
    title: 'Residential Roofing',
    desc: 'Thoughtful roofing solutions designed to protect the homes and people that matter most.',
    image: 'photo-1600585154340-be6161a56a0c',
    alt: 'Modern Minnesota home with a strong architectural roofline',
  },
  {
    number: '02',
    title: 'Commercial Roofing',
    desc: 'Practical roofing support for commercial properties, from inspection through project planning.',
    image: 'photo-1486406146926-c627a92ad1ab',
    alt: 'Contemporary commercial building rooftop',
  },
  {
    number: '03',
    title: 'Roof Replacement',
    desc: 'A clear, guided path to a new roof, with material options and next steps explained.',
    image: 'photo-1510798831971-661eb04b3739',
    alt: 'Architect-designed home surrounded by evergreen trees',
  },
  {
    number: '04',
    title: 'Roof Repair',
    desc: 'Careful evaluation and focused repair work to address visible roof concerns.',
    image: 'photo-1635424710928-4a7b8d91ac6a',
    alt: 'Roofing craftsmanship and shingle detail',
  },
  {
    number: '05',
    title: 'Drone Roof Inspections',
    desc: 'Detailed aerial imagery helps document roof areas that can be difficult to access.',
    image: 'photo-1506947411487-a56738267384',
    alt: 'Professional aerial drone prepared for flight',
  },
  {
    number: '06',
    title: 'Storm Damage Inspections',
    desc: 'A closer look after severe weather, with imagery that helps make visible conditions easier to understand.',
    image: 'photo-1500530855697-b586d89ba3ee',
    alt: 'Storm clouds clearing above a neighborhood',
  },
  {
    number: '07',
    title: 'Insurance Claim Documentation',
    desc: 'Organized photos and observations to help you discuss roof conditions with your insurer.',
    image: 'photo-1497366754035-f200968a6e72',
    alt: 'Professional documentation workspace',
  },
]

const inspectionModes = [
  { id: 'none', label: 'Full roof', caption: 'Before · reference model' },
  { id: 'missing', label: 'Missing shingles', caption: 'After · illustrative damage' },
  { id: 'wear', label: 'Surface wear', caption: 'After · illustrative damage' },
  { id: 'storm', label: 'Storm impact', caption: 'After · illustrative damage' },
]

const locations = [
  { name: 'Minneapolis', x: 43, y: 47 },
  { name: 'St. Paul', x: 61, y: 45 },
  { name: 'Woodbury', x: 74, y: 58 },
  { name: 'Maplewood', x: 64, y: 35 },
  { name: 'Roseville', x: 53, y: 32 },
  { name: 'Bloomington', x: 38, y: 70 },
  { name: 'Edina', x: 34, y: 55 },
]

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>
}

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' brand--footer' : ''}`} href="#home" aria-label="Gopher State Roofing home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="none">
          <path d="M4 20.2 20 7l16 13.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 18.2v14h22v-14M15 32v-8h10v8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m17 14.6 3-2.4 3 2.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="brand-type"><strong>GOPHER STATE</strong><small>ROOFING · MINNESOTA</small></span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return (
    <header className="site-header">
      <div className="topline"><span>SERVING MINNEAPOLIS · ST. PAUL · TWIN CITIES</span><a href={`tel:${phone}`}>Call our team <strong>{phone}</strong></a></div>
      <div className="nav-wrap container">
        <Brand />
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? 'main-nav main-nav--open' : 'main-nav'} aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#technology" onClick={closeMenu}>Drone inspections</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#areas" onClick={closeMenu}>Service area</a>
          <a className="nav-cta" href={inspectionLink} onClick={closeMenu}>Request an inspection <Arrow diagonal /></a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-photo" />
      <div className="hero-grain" />
      <div className="container hero-content">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> BUILT FOR MINNESOTA</p>
          <h1>PROTECT WHAT<br />MATTERS <em>MOST.</em></h1>
          <p className="hero-subtitle">Premium residential and commercial roofing solutions across Minnesota.</p>
          <div className="hero-actions">
            <a className="button button-gold" href={inspectionLink}>Request a Free Inspection <Arrow diagonal /></a>
            <a className="button button-outline" href="#services">Explore Our Services <Arrow /></a>
          </div>
          <div className="hero-proof"><span className="proof-dot" /> A CLEARER VIEW OF YOUR ROOF STARTS HERE</div>
        </div>
        <div className="hero-model" aria-hidden="false">
          <RoofScene />
          <div className="hero-model-tag"><span className="live-dot" /> ROOFLINE · 3D MODEL</div>
          <div className="hero-coordinate">44°58' N<br />93°16' W</div>
        </div>
        <div className="hero-bottom"><span>01 — BUILT TO WITHSTAND WHAT’S NEXT</span><a href="#technology">DISCOVER A BETTER VIEW <Arrow /></a></div>
      </div>
      <div className="hero-index">01 <span>/ 04</span></div>
    </section>
  )
}

function SectionHeading({ kicker, title, text, light = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading--light' : ''}`}>
      {kicker && <p className="eyebrow"><span className="eyebrow-line" />{kicker}</p>}
      <h2>{title}</h2>
      {text && <p className="section-intro">{text}</p>}
    </div>
  )
}

function Ticker() {
  return (
    <div className="ticker" aria-label="Roofing services across the Twin Cities">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <span className="ticker-set" key={copy} aria-hidden={copy === 1}>
            <span>RESIDENTIAL ROOFING</span><b>✳</b><span>COMMERCIAL ROOFING</span><b>✳</b><span>DRONE INSPECTIONS</span><b>✳</b><span>BUILT FOR MINNESOTA</span><b>✳</b>
          </span>
        ))}
      </div>
    </div>
  )
}

function Services() {
  return (
    <section className="services section-pad" id="services">
      <div className="container">
        <div className="services-top">
          <SectionHeading kicker="WHAT WE DO" title={<>THE RIGHT COVER.<br /><em>THE RIGHT CARE.</em></>} text="From a single repair to a full replacement, we make the next step in protecting your property feel clear." />
          <a href={inspectionLink} className="text-link">Talk with our team <Arrow diagonal /></a>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <a className="service-card" href={inspectionLink} key={service.number}>
              <img src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=900&q=82`} alt={service.alt} loading="lazy" />
              <span className="service-number">{service.number}</span>
              <div className="service-card-shade" />
              <div className="service-card-copy">
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <span className="service-arrow"><Arrow diagonal /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Inspection() {
  return (
    <section className="inspection section-pad" id="technology">
      <div className="container">
        <div className="inspection-heading">
          <SectionHeading
            kicker="A HIGHER VIEW"
            title={<>THE FUTURE OF ROOF<br />INSPECTIONS IS <em>HERE.</em></>}
            text="A roof is easier to understand when you can see it clearly. Aerial imagery gives our team and your property a more complete view."
            light
          />
          <div className="inspection-badge"><span className="badge-crosshair">+</span><span>AERIAL<br />PERSPECTIVE</span></div>
        </div>
        <div className="inspection-visual">
          <div className="inspection-scene">
            <RoofScene compact />
            <div className="scan-grid" aria-hidden="true" />
            <div className="scene-label scene-label--top"><span className="live-dot" /> SIMULATED 3D SCAN <span>SAMPLE DATA</span></div>
            <div className="scene-label scene-label--left"><span>SAMPLE ROOF PLANE</span><strong>1,284 <small>sq ft</small></strong><i>+ 12° 43′</i></div>
            <div className="scene-label scene-label--right"><span>SAMPLE COVERAGE</span><strong>96.8<small>%</small></strong><div className="mini-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
            <span className="scan-point scan-point--one" /><span className="scan-point scan-point--two" /><span className="scan-point scan-point--three" />
            <div className="scene-bottom"><span>INSPECT WITH CONFIDENCE</span><span>01 / 03</span></div>
          </div>
          <aside className="inspection-info">
            <span className="info-index">01 / THE CLEAR ADVANTAGE</span>
            <h3>Details you can see.<br /><em>Decisions you can trust.</em></h3>
            <p>Our drone-assisted inspections capture detailed aerial imagery of visible roof conditions—without asking you to climb a ladder.</p>
            <ul>
              <li><span>01</span> Inspect hard-to-reach roof areas</li>
              <li><span>02</span> Document visible roof conditions</li>
              <li><span>03</span> Identify potential damage</li>
              <li><span>04</span> Share imagery that makes it easier to understand</li>
            </ul>
            <a className="button button-gold" href={inspectionLink}>Book a Drone Roof Inspection <Arrow diagonal /></a>
            <small className="disclaimer">The on-screen dimensions are illustrative sample data, not an inspection report. Drone imagery documents visible conditions and does not replace an in-person assessment when needed.</small>
          </aside>
        </div>
        <div className="inspection-footnote"><span>TECHNOLOGY WITH A HUMAN PERSPECTIVE</span><span>MEASURED. DOCUMENTED. EXPLAINED.</span></div>
      </div>
    </section>
  )
}

function Visualization() {
  const [activeMode, setActiveMode] = useState('none')
  const active = inspectionModes.find((mode) => mode.id === activeMode)
  return (
    <section className="visualization section-pad" id="visualization">
      <div className="container">
        <div className="visualization-head">
          <SectionHeading kicker="SEE IT DIFFERENTLY" title={<>A CLOSER LOOK.<br /><em>FROM EVERY ANGLE.</em></>} text="Rotate the home to explore. Select an example to see how visible roof conditions can be documented." />
          <div className="drag-hint"><span className="drag-icon">↔</span> DRAG TO ROTATE</div>
        </div>
        <div className="visualization-shell">
          <div className="viz-canvas">
            <RoofScene compact mode={activeMode} />
            <div className="viz-corner viz-corner--tl" /><div className="viz-corner viz-corner--tr" />
            <div className="viz-corner viz-corner--bl" /><div className="viz-corner viz-corner--br" />
            <span className="viz-model-name">GS / STRUCTURE 001</span>
            <span className="viz-model-side">3D ROOF EXPLORER</span>
            <div className="viz-current"><span className="live-dot" /> {active.caption.toUpperCase()}</div>
          </div>
          <div className="viz-controls">
            <div className="viz-control-title"><span>SELECT A VIEW</span><span>01 — 04</span></div>
            {inspectionModes.map((mode, index) => (
              <button className={`mode-button${activeMode === mode.id ? ' mode-button--active' : ''}`} onClick={() => setActiveMode(mode.id)} aria-pressed={activeMode === mode.id} key={mode.id}>
                <span className="mode-index">0{index + 1}</span><span className="mode-name">{mode.label}<small>{mode.caption}</small></span><span className="mode-plus">{activeMode === mode.id ? '−' : '+'}</span>
              </button>
            ))}
            <div className="viz-legend"><span className="legend-swatch" /> AREA OF INTEREST <span className="legend-note">Select the reference roof, then a condition example to compare this simulated 3D model.</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}

const advantages = [
  ['01', 'Modern inspection technology', 'Aerial imagery can offer a closer look at roof areas that are difficult to reach.'],
  ['02', 'Communication that’s clear', 'We explain what we observe, what it may mean, and what the next step could be.'],
  ['03', 'Residential & commercial', 'Roofing support for homeowners and commercial property owners alike.'],
  ['04', 'Detailed documentation', 'Organized visual records help keep roof conversations grounded in what can be seen.'],
  ['05', 'Minnesota weather awareness', 'We understand the seasonal extremes and storms roofs face across Minnesota.'],
  ['06', 'Customer-focused service', 'A considered, straightforward experience from your first question onward.'],
]

function Approach() {
  return (
    <section className="approach section-pad" id="approach">
      <div className="container approach-layout">
        <div className="approach-copy">
          <SectionHeading kicker="WHY GOPHER STATE" title={<>CRAFT WITH<br /><em>CLARITY.</em></>} text="Good roofing starts with paying attention. We pair considered workmanship with a process built around clear communication." />
          <a className="button button-dark" href={inspectionLink}>Start a Conversation <Arrow diagonal /></a>
          <div className="approach-caption"><span>THE GOPHER STATE STANDARD</span><span>— MINNESOTA, ALWAYS</span></div>
        </div>
        <div className="advantage-list">
          {advantages.map(([number, title, body]) => (
            <article className="advantage" key={number}>
              <span className="advantage-number">{number}</span>
              <div><h3>{title}</h3><p>{body}</p></div>
              <span className="advantage-mark">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceArea() {
  const [selected, setSelected] = useState('Minneapolis')
  return (
    <section className="areas section-pad" id="areas">
      <div className="container">
        <div className="area-heading">
          <SectionHeading kicker="YOUR NEIGHBORHOOD, OUR SERVICE AREA" title={<>ROOTED HERE.<br /><em>READY WHEN YOU ARE.</em></>} text="Serving Minneapolis, St. Paul, and communities throughout the Twin Cities." light />
          <a href={`tel:${phone}`} className="area-phone">HAVE A QUESTION? <strong>{phone}</strong> <Arrow diagonal /></a>
        </div>
        <div className="area-layout">
          <div className="map-panel">
            <div className="map-lines" aria-hidden="true"><svg viewBox="0 0 800 410" preserveAspectRatio="none"><path d="M-20 286 C120 260 160 140 262 176S390 318 490 244 602 145 820 178M110 -20c48 100 8 153 70 209s154 31 168 120 68 123 127 121M365-20c-18 120 62 150 40 227s-64 129-30 220M674-20c-96 83-27 167-74 238s-110 76-99 212M-30 78c113 59 169 112 265 76s180-76 282-47 155 62 311 21" /></svg></div>
            <div className="river" aria-hidden="true" />
            {locations.map((loc) => (
              <button
                className={`map-pin${selected === loc.name ? ' map-pin--active' : ''}`}
                key={loc.name}
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                onClick={() => setSelected(loc.name)}
                aria-label={`Show ${loc.name} service area`}
                aria-pressed={selected === loc.name}
              ><span /></button>
            ))}
            <div className="map-tooltip" style={{ left: `${locations.find((loc) => loc.name === selected)?.x}%`, top: `${locations.find((loc) => loc.name === selected)?.y}%` }}>
              <span>NOW SERVING</span><strong>{selected}</strong>
            </div>
            <span className="map-coord map-coord--top">44°58' N&nbsp; / &nbsp;93°16' W</span>
            <span className="map-coord map-coord--bottom">TWIN CITIES · MINNESOTA</span>
            <div className="map-legend"><span className="live-dot" /> SELECT A LOCATION</div>
          </div>
          <div className="area-list">
            <div className="area-list-title"><span>THE TWIN CITIES & NEARBY COMMUNITIES</span><span>MN / USA</span></div>
            {locations.map((loc, index) => (
              <button key={loc.name} className={`area-link${selected === loc.name ? ' area-link--active' : ''}`} onClick={() => setSelected(loc.name)}>
                <span className="area-number">0{index + 1}</span><span>{loc.name}</span><Arrow diagonal />
              </button>
            ))}
            <div className="area-extra"><span>AND SURROUNDING COMMUNITIES</span><span>+</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = `Roofing inspection request — ${data.get('name')}`
    const body = [
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Email: ${data.get('email')}`,
      `Property address: ${data.get('address')}`,
      `Service needed: ${data.get('service')}`,
      `Drone inspection requested: ${data.get('drone') ? 'Yes' : 'No'}`,
      '',
      'Description:',
      data.get('message') || 'Not provided',
    ].join('\n')
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <section className="contact section-pad" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <SectionHeading kicker="LET’S TAKE A LOOK" title={<>YOUR ROOF.<br /><em>OUR FULL ATTENTION.</em></>} text="Tell us what’s going on. We’ll start with a conversation and help you understand what comes next." />
          <div className="contact-direct">
            <a href={`tel:${phone}`} className="contact-phone">{phone}<Arrow diagonal /></a>
            <a href={`mailto:${email}`} className="contact-email">{email}</a>
            <span>CALL OR EMAIL OUR TEAM DIRECTLY</span>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-heading"><span>INSPECTION REQUEST</span><span>01 — 04</span></div>
          <div className="form-grid">
            <label>FULL NAME<input name="name" placeholder="Your name" autoComplete="name" required /></label>
            <label>PHONE NUMBER<input name="phone" type="tel" placeholder="(612) 555-0123" autoComplete="tel" required /></label>
            <label>EMAIL ADDRESS<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
            <label>PROPERTY ADDRESS<input name="address" placeholder="Street, city, ZIP" autoComplete="street-address" required /></label>
            <label className="form-full">SERVICE NEEDED
              <select name="service" defaultValue="" required>
                <option value="" disabled>Select a roofing service</option>
                <option>Residential roofing</option><option>Commercial roofing</option><option>Roof replacement</option>
                <option>Roof repair</option><option>Drone roof inspection</option><option>Storm damage inspection</option><option>Insurance claim documentation</option><option>Not sure yet</option>
              </select>
            </label>
            <label className="form-full">TELL US A LITTLE MORE<textarea name="message" rows="3" placeholder="What are you noticing with your roof?" /></label>
            <label className="drone-checkbox form-full"><input type="checkbox" name="drone" /><span className="check-square" /><span>I'd like to request a drone roof inspection</span></label>
          </div>
          <div className="form-submit-row">
            <span className="form-note">Your request opens in your email app, addressed to our team.</span>
            <button className="button button-gold" type="submit">Request an Inspection <Arrow diagonal /></button>
          </div>
          {sent && <p className="form-feedback" role="status">Your email draft is ready. Please send it from your email app to complete your request.</p>}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main"><Brand footer /><p>Clearer views. Considered roofing.<br />Proudly serving Minnesota’s Twin Cities.</p><div className="footer-contact"><a href={`tel:${phone}`}>{phone} <Arrow diagonal /></a><a href={`mailto:${email}`}>{email}</a></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} GOPHER STATE ROOFING</span><span>MINNEAPOLIS · ST. PAUL · TWIN CITIES, MN</span><a href="#home">BACK TO TOP ↑</a></div>
      </div>
    </footer>
  )
}

function App() {
  useEffect(() => {
    const items = document.querySelectorAll('.service-card, .advantage, .inspection-info, .area-link')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Services />
        <Inspection />
        <Visualization />
        <Approach />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
