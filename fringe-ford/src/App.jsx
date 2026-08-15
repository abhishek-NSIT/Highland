import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Header() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link to="/" className="brand">
          Fringe Ford
        </Link>
        <nav className="nav-links">
          <Link to="/">The stay</Link>
          <Link to="/">The house</Link>
          <NavLink to="/enquire" className="nav-enquire">
            Request the stay
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

function Hero({ compact, kicker, title, lead, image, imageAlt }) {
  return (
    <section className={compact ? 'hero hero-compact' : 'hero'}>
      <div className="hero-media">
        <img src={image} alt={imageAlt} />
      </div>
      <div className="container hero-content">
        <div className="hero-plate fade-up">
          <p className="eyebrow">{kicker}</p>
          <h1>{title}</h1>
          {lead ? <p className="hero-lead">{lead}</p> : null}
          {!compact ? (
            <div className="hero-actions">
              <Link to="/enquire" className="btn btn-gold">
                Request the stay
              </Link>
              <a href="#the-stay" className="text-link-light">
                What the nights include
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

function StickyAsk({ visible }) {
  return (
    <div className={visible ? 'sticky-ask is-visible' : 'sticky-ask'}>
      <div className="container sticky-ask-inner">
        <p className="sticky-ask-copy">
          <strong>Five rooms. Meals. Walks. No signal.</strong>
          <span> Dates go to the house — not a hotel room engine.</span>
        </p>
        <Link to="/enquire" className="btn btn-primary">
          Request the stay
        </Link>
      </div>
    </div>
  )
}

function Home() {
  const sentinel = useRef(null)
  const [ask, setAsk] = useState(false)

  useEffect(() => {
    const el = sentinel.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setAsk(!entry.isIntersecting),
      { threshold: 0 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Hero
        kicker="Wayanad · Talapoya"
        title="Get lost."
        lead="A British-era house in 520 acres of wilderness. Five rooms. Three meals. Guided walks. No telephone at the lodging. That is the stay."
        image="./photos/walk-ridge.jpg"
        imageAlt="A ridge walk across the Fringe Ford hills"
      />
      <div ref={sentinel} className="hero-sentinel" />

      <section className="section">
        <div className="container section-head">
          <p className="eyebrow dark">The land</p>
          <h2>Forest has taken the plantation back. The house is still here.</h2>
          <p>
            Discovered as an estate in 1912. Named Fringe Ford. Today it is a
            working wilderness — pepper, cardamom and coffee still on some
            slopes, and a large portion given over to the animals that use
            these hills.
          </p>
        </div>
        <div className="photo-strip">
          <figure className="photo-strip-item">
            <img src="./photos/canopy.jpg" alt="The bungalow in the forest canopy" />
            <figcaption>The clearing</figcaption>
          </figure>
          <figure className="photo-strip-item">
            <img src="./photos/waterfall.jpg" alt="Waterfall on the estate" />
            <figcaption>Water</figcaption>
          </figure>
          <figure className="photo-strip-item">
            <img src="./photos/leopard.jpg" alt="Leopard" />
            <figcaption>Luck, when it comes</figcaption>
          </figure>
          <figure className="photo-strip-item">
            <img src="./photos/stream.jpg" alt="Stream through old forest" />
            <figcaption>The walk</figcaption>
          </figure>
        </div>
      </section>

      <section id="the-stay" className="section section-tight">
        <div className="container section-head">
          <p className="eyebrow dark">The stay</p>
          <h2>You do not pick a room. You take the forest for a few nights.</h2>
          <p>
            The published tariff is already written this way: meals, tea, and
            guided walks for two. The house holds ten to twelve people. There
            is no television, and no cell coverage around the lodging.
          </p>
        </div>
        <div className="container intent-grid">
          {[
            {
              img: './photos/shaji.jpg',
              alt: 'Shaji, naturalist',
              title: 'The walk',
              copy: 'Morning and evening, with Shaji. Prints, birds, the rare animal. Included.',
            },
            {
              img: './photos/table.jpg',
              alt: 'The dining table',
              title: 'The table',
              copy: 'Three meals and tea. Muthu cooks. You sit when you come back from the hill.',
            },
            {
              img: './photos/chair.jpg',
              alt: 'Stone sitting room',
              title: 'The house',
              copy: 'Five rooms. Stone, wood, a window onto trees. No television.',
            },
            {
              img: './photos/ridge.jpg',
              alt: 'Open ridge',
              title: 'The silence',
              copy: 'No signal at the lodging. The closest town is twenty kilometres.',
            },
          ].map((card) => (
            <Link to="/enquire" className="intent-card" key={card.title}>
              <img src={card.img} alt={card.alt} />
              <div className="intent-card-body">
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
                <span className="intent-go">Request dates</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="photo-moment">
        <div className="photo-moment-media">
          <img src="./photos/shaji.jpg" alt="Shaji with a trail camera" />
          <span className="photo-caption">Shaji · the walks</span>
        </div>
        <div className="photo-moment-copy">
          <p className="eyebrow">Who you walk with</p>
          <h2>Guests do not write about the booking engine. They write about Shaji.</h2>
          <p>
            Morning and evening on the estate. Evidence, trails, scats, prints
            — and sometimes the animals themselves. The walks are in the
            tariff. The forest decides what you see.
          </p>
          <Link to="/enquire" className="btn btn-gold">
            Request the stay
          </Link>
        </div>
      </section>

      <section className="photo-moment is-reverse">
        <div className="photo-moment-media">
          <img src="./photos/table.jpg" alt="Lunch at the long table" />
          <span className="photo-caption">The table</span>
        </div>
        <div className="photo-moment-copy">
          <p className="eyebrow">Who cooks</p>
          <h2>Muthu’s food is half the night.</h2>
          <p>
            Guests already say this on the live site. Enormous meals, vegetarian
            possible, served when people return from different walks. A room
            night cannot hold that.
          </p>
        </div>
      </section>

      <section className="section film-section">
        <div className="container split">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow dark">Their film</p>
            <h2>The estate, moving.</h2>
            <p>
              From the Fringe Ford YouTube channel. Watch it before you write
              for dates.
            </p>
            <div className="phone-film">
              <video
                src="./video/walk-portrait.mp4"
                autoPlay
                muted
                loop
                playsInline
                poster="./photos/stream.jpg"
              />
              <span>A walk, from their own library</span>
            </div>
          </div>
          <div className="film-frame">
            <iframe
              title="Fringe Ford, Wayanad"
              src="https://www.youtube-nocookie.com/embed/lmjCrZoWrig?rel=0&modestbranding=1"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section id="the-house" className="section">
        <div className="container section-head">
          <p className="eyebrow dark">The house</p>
          <h2>Five rooms. Ten to twelve people. The forest at the window.</h2>
          <p>
            Nostalgia bungalow, heavy wood, bathrooms with window-walls. No
            internet. No television. You spend most of the day outside anyway.
          </p>
        </div>
        <div className="container house-grid">
          {[
            ['./photos/bungalow.jpg', 'The bungalow under the tree'],
            ['./photos/chair.jpg', 'Stone sitting room'],
            ['./photos/room-c.jpg', 'A bedroom'],
            ['./photos/room-b.jpg', 'Wood and light'],
            ['./photos/room-2.jpg', 'The room in daylight'],
            ['./photos/muthu.jpg', 'Muthu'],
          ].map(([src, alt]) => (
            <figure key={src} className="house-card">
              <img src={src} alt={alt} />
              <figcaption>{alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section-tight">
        <div className="container mosaic">
          {[
            './photos/hills-1.jpg',
            './photos/lagoon.jpg',
            './photos/flora.jpg',
            './photos/plantation.jpg',
            './photos/gal-16.jpg',
            './photos/nilgiris.jpg',
            './photos/food-2.jpg',
            './photos/gal-04.jpg',
          ].map((src) => (
            <img key={src} src={src} alt="" />
          ))}
        </div>
      </section>

      <section id="tariff" className="section">
        <div className="container split">
          <div>
            <p className="eyebrow dark">Published tariff</p>
            <p className="price">₹14,000</p>
            <p className="price-note">
              Per night, twin-share, as written on their tariff page. Three
              meals, tea and snacks, guided walks for two. GST 18% extra.
            </p>
            <div className="chip-row">
              <span className="chip">5 rooms</span>
              <span className="chip">10–12 people</span>
              <span className="chip">Walks included</span>
              <span className="chip">No signal at lodging</span>
            </div>
            <ul className="list">
              <li>Weekday rates: they ask you to check with the house — this page does not invent a number.</li>
              <li>Pickup from Thalapoya (Mass nursery) is ₹500 one way, not in the tariff.</li>
              <li>No stocked alcohol. Closest town is 20 km.</li>
              <li>Not equipped around children. Walks are a guide’s call.</li>
            </ul>
            <div className="cta-bar">
              <Link to="/enquire" className="btn btn-primary">
                Request the stay
              </Link>
            </div>
          </div>
          <div className="media-frame">
            <img src="./photos/bungalow.jpg" alt="Fringe Ford bungalow" />
          </div>
        </div>
      </section>

      <section className="section voices">
        <div className="container">
          <p className="eyebrow dark">Already said, on their own site</p>
          <blockquote>
            “Totally cut off from the real world. No phones, no TV, just the
            sounds of nature.”
          </blockquote>
          <blockquote>
            “Shaji the guide made our stay… morning and evening. We looked for
            evidence, trails, scats and prints.”
          </blockquote>
          <blockquote>
            “Walks in the forest with the venerable Shaji were rejuvenating.”
          </blockquote>
          <p className="muted small">
            From testimonials published on fringeford.com. Star ratings from
            Google are not quoted here.
          </p>
        </div>
      </section>

      <section className="section arrive">
        <div className="container split">
          <div className="media-frame">
            <img src="./photos/history.jpg" alt="The approach through the hills" />
          </div>
          <div>
            <p className="eyebrow dark">Getting there</p>
            <h2>Leave the car. The last stretch is theirs.</h2>
            <p className="muted">
              They recommend leaving your vehicle at the designated pick-up and
              coming up in their van. Thalapoya pickup is published at ₹500 one
              way.
            </p>
            <div className="timeline">
              <div className="timeline-item">
                <strong>Kannur</strong>
                <span>80 km · about 2 hours from the airport, as they publish.</span>
              </div>
              <div className="timeline-item">
                <strong>Calicut</strong>
                <span>135 km · about 3.5 hours from the airport, as they publish.</span>
              </div>
              <div className="timeline-item">
                <strong>Towns</strong>
                <span>Thalassery 60 km · Kannur 75 km.</span>
              </div>
              <div className="timeline-item">
                <strong>The land</strong>
                <span>27 streams. Two waterfalls a walk away. Kabini begins here.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="end-cta">
        <img src="./photos/canopy.jpg" alt="" />
        <div className="container end-cta-copy">
          <h2>Write for dates. The forest does the rest.</h2>
          <Link to="/enquire" className="btn btn-gold">
            Request the stay
          </Link>
        </div>
      </section>

      <StickyAsk visible={ask} />
    </>
  )
}

function Enquire() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    arrive: '',
    depart: '',
    people: '2',
    note: '',
  })

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function onSubmit(e) {
    e.preventDefault()
    const payload = {
      ...form,
      savedAt: new Date().toISOString(),
      property: 'Fringe Ford',
    }
    try {
      const prev = JSON.parse(localStorage.getItem('fringeFordEnquiries') || '[]')
      prev.push(payload)
      localStorage.setItem('fringeFordEnquiries', JSON.stringify(prev))
    } catch {
      /* ignore */
    }
    setSent(true)
  }

  const wa = `https://wa.me/919845442224?text=${encodeURIComponent(
    `Hello — I would like to request a stay at Fringe Ford.\nName: ${form.name}\nDates: ${form.arrive} to ${form.depart}\nPeople: ${form.people}\n${form.note}`,
  )}`

  return (
    <>
      <Hero
        compact
        kicker="Request the stay"
        title="Dates, people, a note."
        lead="The house replies. This page does not send email to fringeford@gmail.com."
        image="./photos/canopy.jpg"
        imageAlt="Fringe Ford from above"
      />
      <section className="section">
        <div className="container split">
          <div className="panel">
            {sent ? (
              <div className="form-success">
                <h2>Saved on this device.</h2>
                <p>
                  Nothing was sent to the property from this prototype. You can
                  continue on WhatsApp to the number published on their site.
                </p>
                <div className="cta-bar">
                  <a className="btn btn-primary" href={wa} target="_blank" rel="noreferrer">
                    Continue on WhatsApp
                  </a>
                  <Link to="/" className="text-link">
                    Back to the stay
                  </Link>
                </div>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit}>
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" required value={form.name} onChange={(e) => set('name', e.target.value)} />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" required value={form.phone} onChange={(e) => set('phone', e.target.value)} />
                </div>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="arrive">Arrive</label>
                    <input id="arrive" type="date" required value={form.arrive} onChange={(e) => set('arrive', e.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="depart">Depart</label>
                    <input id="depart" type="date" required value={form.depart} onChange={(e) => set('depart', e.target.value)} />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="people">People</label>
                  <input id="people" value={form.people} onChange={(e) => set('people', e.target.value)} />
                </div>
                <div className="field">
                  <label htmlFor="note">A note for the house</label>
                  <textarea id="note" value={form.note} onChange={(e) => set('note', e.target.value)} />
                </div>
                <button type="submit" className="btn btn-primary btn-block">
                  Save request
                </button>
                <p className="muted small">
                  Prototype only: stored in this browser. WhatsApp uses +91 98454 42224.
                </p>
              </form>
            )}
          </div>
          <div>
            <div className="media-frame">
              <img src="./photos/chair.jpg" alt="The sitting room" />
            </div>
            <p className="muted small" style={{ marginTop: '1rem' }}>
              From ₹14,000 twin-share as published — meals, tea, walks. Anil’s
              team coordinates. Shaji walks. Muthu cooks.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="brand">Fringe Ford</p>
          <p className="muted small">Get lost. Wayanad.</p>
        </div>
        <div className="footer-contact">
          <p>Fringe Ford Estate, Cherrakarra P.O.</p>
          <p>Talapoya, Mananthavadi, Wayanad</p>
          <p>
            <a href="tel:+919845442224">+91 98454 42224</a>
          </p>
          <p className="muted small" style={{ marginTop: '0.7rem' }}>
            Prototype of the stay — photographs and film from fringeford.com
            and their YouTube channel. Not the live website.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="app-shell">
      <ScrollTop />
      <div className="proto-banner">
        Prototype of the stay — not fringeford.com
      </div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/enquire" element={<Enquire />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  )
}
