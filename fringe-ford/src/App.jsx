import { useEffect, useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'

const HERO = [
  { src: './photos/walk-ridge.jpg', alt: 'Ridge walk across the Wayanad hills at Fringe Ford' },
  { src: './photos/canopy.jpg', alt: 'The bungalow in a clearing of forest canopy' },
  { src: './photos/waterfall.jpg', alt: 'A waterfall on the estate' },
  { src: './photos/stream.jpg', alt: 'Stream and old-growth forest' },
  { src: './photos/leopard.jpg', alt: 'Leopard on the estate landscape' },
]

const GALLERY = [
  { src: './photos/bungalow.jpg', alt: 'Heritage bungalow under the tree' },
  { src: './photos/chair.jpg', alt: 'Stone room and planter’s chair' },
  { src: './photos/table.jpg', alt: 'Meals at the long table' },
  { src: './photos/hills-1.jpg', alt: 'Hill country' },
  { src: './photos/room-b.jpg', alt: 'Wood and stone room' },
  { src: './photos/lagoon.jpg', alt: 'Water on the estate' },
  { src: './photos/food-2.jpg', alt: 'Kitchen and table' },
  { src: './photos/plantation.jpg', alt: 'Plantation returning to forest' },
  { src: './photos/room-c.jpg', alt: 'Bedroom' },
  { src: './photos/gal-16.jpg', alt: 'Forest interior' },
  { src: './photos/room-2.jpg', alt: 'Room light' },
  { src: './photos/nilgiris.jpg', alt: 'Nilgiri range' },
]

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Nav() {
  return (
    <header className="nav">
      <Link to="/" className="mark">
        Fringe Ford
      </Link>
      <Link to="/enquire" className="nav-cta">
        Request the stay
      </Link>
    </header>
  )
}

function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % HERO.length), 5200)
    return () => clearInterval(t)
  }, [])
  return (
    <section className="hero">
      {HERO.map((shot, n) => (
        <img
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          className={n === i ? 'hero-shot is-on' : 'hero-shot'}
        />
      ))}
      <div className="hero-veil" />
      <div className="hero-copy">
        <p className="eyebrow">Wayanad · Talapoya</p>
        <h1>
          Get lost.
          <em> Then eat, walk, and sleep.</em>
        </h1>
        <p className="lede">
          Five rooms in a 520-acre wilderness. Three meals. Guided walks. No
          signal at the house. That is the stay — not a room night.
        </p>
        <Link to="/enquire" className="btn">
          Request the stay
        </Link>
      </div>
      <p className="hero-count">
        {String(i + 1).padStart(2, '0')} / {String(HERO.length).padStart(2, '0')}
      </p>
    </section>
  )
}

function Home() {
  return (
    <>
      <Hero />

      <section className="facts">
        <div>
          <strong>5</strong>
          <span>rooms · 10–12 people</span>
        </div>
        <div>
          <strong>520</strong>
          <span>acres of wilderness</span>
        </div>
        <div>
          <strong>All meals</strong>
          <span>tea, walks, the house</span>
        </div>
        <div>
          <strong>No signal</strong>
          <span>no TV, no wifi at lodging</span>
        </div>
      </section>

      <section className="split">
        <div className="split-copy">
          <p className="eyebrow">The product</p>
          <h2>You are not booking a room. You are taking the forest for a few nights.</h2>
          <p>
            Fringe Ford is a British-era house on land that has been quietly
            given back to the hills. Guests come for the walks, the table, and
            the fact that the phone does not work. The live site still asks
            them to “Book Now” as if this were a hotel room engine.
          </p>
          <p>
            This page is a prototype of the stay: one request, dates, and a
            conversation with the house — not a third-party room grid.
          </p>
        </div>
        <img src="./photos/bungalow.jpg" alt="The house under the tree" />
      </section>

      <section className="film">
        <div className="film-copy">
          <p className="eyebrow">Their film</p>
          <h2>The estate already has moving pictures. The booking path does not use them.</h2>
          <p>
            This is Fringe Ford’s own film, from their YouTube channel. The
            stills on this page are from their site. Nothing here is a blank
            frame.
          </p>
        </div>
        <div className="film-frame">
          <iframe
            title="Fringe Ford, Wayanad"
            src="https://www.youtube-nocookie.com/embed/lmjCrZoWrig?rel=0&modestbranding=1"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>

      <section className="people">
        <div className="person">
          <img src="./photos/shaji.jpg" alt="Shaji, naturalist at Fringe Ford" />
          <div>
            <p className="eyebrow">The walk</p>
            <h2>Shaji is the stay.</h2>
            <p>
              Guests write about morning and evening walks, prints, scats,
              birds, and the rare luck of leopard or bison — always with the
              same name. The tariff already includes guided walks. The website
              still sells rooms.
            </p>
          </div>
        </div>
        <div className="person reverse">
          <div className="phone-film">
            <video
              src="./video/walk-portrait.mp4"
              autoPlay
              muted
              loop
              playsInline
              poster="./photos/stream.jpg"
            />
          </div>
          <div>
            <p className="eyebrow">On the ground</p>
            <h2>Moving forest, not a brochure list.</h2>
            <p>
              This clip is from their own media library. The walk is wet,
              close, and slow. We do not reprint trek names. We show the
              ground.
            </p>
          </div>
        </div>
        <div className="person">
          <img src="./photos/table.jpg" alt="The dining table at Fringe Ford" />
          <div>
            <p className="eyebrow">The table</p>
            <h2>Muthu cooks. You sit. That is half the night.</h2>
            <p>
              Three meals and tea are in the published tariff. Reviews talk
              about the food as much as the forest. A room engine cannot sell
              that.
            </p>
          </div>
        </div>
      </section>

      <section className="rooms">
        <p className="eyebrow">The house</p>
        <h2>Five rooms. Stone, wood, a window onto the trees. No television.</h2>
        <div className="room-grid">
          <figure>
            <img src="./photos/chair.jpg" alt="Sitting room with stone walls" />
            <figcaption>The sitting room</figcaption>
          </figure>
          <figure>
            <img src="./photos/room-c.jpg" alt="Bedroom" />
            <figcaption>A bedroom</figcaption>
          </figure>
          <figure>
            <img src="./photos/room-b.jpg" alt="Wood interior" />
            <figcaption>Wood and light</figcaption>
          </figure>
        </div>
      </section>

      <section className="mosaic">
        {GALLERY.map((g) => (
          <img key={g.src} src={g.src} alt={g.alt} />
        ))}
      </section>

      <section
        className="tariff"
        style={{
          backgroundImage:
            'linear-gradient(180deg, rgba(12,18,16,0.55), rgba(12,18,16,0.82)), url(./photos/history.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <p className="eyebrow">Published tariff</p>
        <h2>
          From ₹14,000 a night, twin-share.
        </h2>
        <p>
          Their tariff page: three meals, tea and snacks, and guided walks for
          two. GST 18% extra. Pickup from Thalapoya (Mass nursery) is ₹500 one
          way, not in the rate. Weekday rates: they say check the booking app
          — this prototype does not invent a weekday number.
        </p>
        <ul>
          <li>Five rooms. Ten to twelve people.</li>
          <li>No cell coverage at the lodging. No stocked alcohol.</li>
          <li>Not built around children. Walks are a guide’s call.</li>
        </ul>
        <Link to="/enquire" className="btn">
          Request the stay
        </Link>
      </section>

      <section className="voices">
        <p className="eyebrow">What guests already say</p>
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
        <p className="fine">
          Lines taken from testimonials already published on fringeford.com.
          Google ratings are not quoted here until they are opened on Maps.
        </p>
      </section>

      <section className="end">
        <img src="./photos/ridge.jpg" alt="Open ridge" />
        <div>
          <h2>Write for dates. The forest does the rest.</h2>
          <Link to="/enquire" className="btn">
            Request the stay
          </Link>
        </div>
      </section>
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
    const payload = { ...form, savedAt: new Date().toISOString(), property: 'Fringe Ford' }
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
    <section className="enquire">
      <p className="eyebrow">Request the stay</p>
      <h1>Dates, people, a note. Then Anil’s team replies.</h1>
      <p className="lede">
        This prototype does not email fringeford@gmail.com. It stores the
        request in this browser. You can also open WhatsApp to the number
        published on their site.
      </p>

      {sent ? (
        <div className="thanks">
          <p>Saved on this device. Nothing was sent to the property from this page.</p>
          <a className="btn" href={wa} target="_blank" rel="noreferrer">
            Continue on WhatsApp
          </a>
          <Link to="/" className="text-link">
            Back to the stay
          </Link>
        </div>
      ) : (
        <form onSubmit={onSubmit}>
          <label>
            Name
            <input required value={form.name} onChange={(e) => set('name', e.target.value)} />
          </label>
          <label>
            Phone
            <input required value={form.phone} onChange={(e) => set('phone', e.target.value)} />
          </label>
          <label>
            Email
            <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
          </label>
          <div className="row">
            <label>
              Arrive
              <input type="date" required value={form.arrive} onChange={(e) => set('arrive', e.target.value)} />
            </label>
            <label>
              Depart
              <input type="date" required value={form.depart} onChange={(e) => set('depart', e.target.value)} />
            </label>
          </div>
          <label>
            People
            <input value={form.people} onChange={(e) => set('people', e.target.value)} />
          </label>
          <label>
            Note for the house
            <textarea rows="4" value={form.note} onChange={(e) => set('note', e.target.value)} />
          </label>
          <button type="submit" className="btn">
            Save request
          </button>
        </form>
      )}
    </section>
  )
}

function Footer() {
  return (
    <footer className="foot">
      <p>Prototype of the stay — not the live Fringe Ford website.</p>
      <p>Photos and film from fringeford.com and their YouTube channel.</p>
    </footer>
  )
}

export default function App() {
  return (
    <div className="app">
      <ScrollTop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/enquire" element={<Enquire />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  )
}
