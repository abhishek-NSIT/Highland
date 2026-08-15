import { Link, NavLink, Route, Routes, useNavigate, useSearchParams } from "react-router-dom";
import { useMemo, useState } from "react";

const STAYS = {
  weekend: {
    title: "A weekend on the water",
    who: "The whole Highland stay — heritage house, the table, the stream below.",
    frame: {
      kicker: "Film",
      title: "Looping stream from below the house",
      body: "Twenty to forty seconds, muted, the water guests already talk about. Not a still. Not a stock river.",
    },
    included: [
      "Sleep in the old house or a cottage",
      "Meals as Highland already serves them",
      "The private water the rooms look onto",
    ],
  },
  two: {
    title: "Quiet for two",
    who: "The veranda, the antique rooms, an unhurried table.",
    frame: {
      kicker: "Still / slow film",
      title: "The veranda and one dressed heritage room",
      body: "Warm light, made bed, the swing. A photograph that holds a full screen — not a wide-angle snapshot.",
    },
    included: [
      "A quieter room when it is free",
      "Meals quoted with the stay",
      "Time on the estate — not a packed itinerary",
    ],
  },
  friends: {
    title: "The house, full",
    who: "Family, friends, a riding group — one table, enough beds.",
    frame: {
      kicker: "Still",
      title: "The long table, laid, people in frame",
      body: "The meal as the stay. Faces optional. No stock credit-card photo.",
    },
    included: [
      "Rooms mixed to the group",
      "Shared meals",
      "The estate as the common ground",
    ],
  },
};

function Frame({ kicker, title, body, corner }) {
  return (
    <div className="frame">
      <div className="frame-mark" />
      <div className={`frame-copy${corner ? " corner" : ""}`}>
        <p className="kicker">{kicker}</p>
        <strong>Here: {title}</strong>
        <p>{body}</p>
      </div>
    </div>
  );
}

function Banner() {
  return (
    <div className="banner">
      <span>Private prototype · frames are labeled, not filled with weak photos</span>
      <Link to="/why">Why this exists</Link>
    </div>
  );
}

function Nav({ overHero }) {
  return (
    <header className={overHero ? "nav" : "nav page-nav"}>
      <Link className="brand" to="/">
        Highland Estate
      </Link>
      <Link className="cta" to="/enquire">
        Enquire
      </Link>
    </header>
  );
}

function Home() {
  return (
    <>
      <Nav overHero />
      <section className="hero">
        <div className="media-fill">
          <Frame
            corner
            kicker="Hero · moving picture"
            title="Looping film of the stream below the house"
            body="Muted, full screen, no YouTube chrome. The water is the stay. Shoot on a visit if the current clips are not clean enough."
          />
        </div>
        <div className="hero-copy">
          <p className="kicker">Sakleshpur · coffee estate</p>
          <h1>The stream moves. The house waits.</h1>
          <p className="lede">
            Eighty acres on NH 75. Guests come for the water and the table — then they sleep in
            the old rooms. One enquiry. Reservations quote.
          </p>
          <div className="hero-actions">
            <Link className="cta cta-solid" to="/enquire">
              Enquire for a stay
            </Link>
          </div>
        </div>
        <div className="scroll-hint">Scroll the stay</div>
      </section>

      <article className="chapter">
        <div className="chapter-media">
          <Frame
            kicker="Chapter · film or still"
            title="Walking the stream"
            body="A slow move along the water. Same place guests name in reviews."
          />
        </div>
        <div className="chapter-copy">
          <p className="kicker">The stay</p>
          <h2>Not a room night.</h2>
          <p>
            Pick how you want to be here. The quote comes from Highland — this page does not invent
            a tariff.
          </p>
          <ul>
            <li>
              <Link to="/stay/weekend">Weekend on the water</Link>
            </li>
            <li>
              <Link to="/stay/two">Quiet for two</Link>
            </li>
            <li>
              <Link to="/stay/friends">The house, full</Link>
            </li>
          </ul>
          <Link className="cta" to="/enquire">
            Enquire once
          </Link>
        </div>
      </article>

      <article className="chapter reverse">
        <div className="chapter-copy">
          <p className="kicker">The table</p>
          <h2>Meals belong to the stay.</h2>
          <p>
            Guests talk about the food as much as the water. Enquire for the stay — not a
            breakfast-only room rate.
          </p>
          <Link className="cta" to="/enquire?stay=weekend">
            Enquire for a stay
          </Link>
        </div>
        <div className="chapter-media">
          <Frame
            kicker="Still"
            title="The table, from above, food in the house crockery"
            body="One generous frame. No stock ‘islands’ brochure. No fake card."
          />
        </div>
      </article>

      <section className="full-still">
        <Frame
          corner
          kicker="Still · dusk or night"
          title="The heritage house across the lawn"
          body="Held, warm, wide. The building guests arrive to — not the dirt gate, not a collage."
        />
        <div className="cap">
          <p className="kicker">Maranahalli</p>
          <h2>Then the house.</h2>
        </div>
      </section>
    </>
  );
}

function StayPage({ id }) {
  const stay = STAYS[id];
  if (!stay) return null;
  return (
    <>
      <Nav />
      <section className="hero" style={{ minHeight: "72svh", height: "72svh" }}>
        <div className="media-fill">
          <Frame corner kicker={stay.frame.kicker} title={stay.frame.title} body={stay.frame.body} />
        </div>
        <div className="hero-copy">
          <p className="kicker">The stay</p>
          <h1>{stay.title}</h1>
          <p className="lede">{stay.who}</p>
        </div>
      </section>
      <section className="page">
        <ul>
          {stay.included.map((line) => (
            <li key={line} style={{ borderTop: "1px solid var(--line)", padding: "14px 0" }}>
              {line}
            </li>
          ))}
        </ul>
        <p className="note">Reservations will quote for dates and headcount. No price is invented here.</p>
        <p style={{ marginTop: 28 }}>
          <Link className="cta cta-solid" to={`/enquire?stay=${id}`}>
            Enquire for a stay
          </Link>
        </p>
      </section>
    </>
  );
}

function Enquire() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const preset = params.get("stay") || "weekend";
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    stay: STAYS[preset] ? preset : "weekend",
    name: "",
    phone: "",
    email: "",
    dates: "",
    guests: "",
    notes: "",
  });

  const wa = useMemo(() => {
    const stayTitle = STAYS[form.stay]?.title || form.stay;
    const text = [
      `Highland Estate stay enquiry (from prototype)`,
      `Stay: ${stayTitle}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      form.dates ? `Dates: ${form.dates}` : null,
      form.guests ? `Guests: ${form.guests}` : null,
      form.notes ? `Notes: ${form.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/919019227097?text=${encodeURIComponent(text)}`;
  }, [form]);

  function onSubmit(e) {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem("highland-enquiries") || "[]");
      existing.push({ ...form, at: new Date().toISOString() });
      localStorage.setItem("highland-enquiries", JSON.stringify(existing));
    } catch {
      /* ignore */
    }
    setSent(true);
  }

  return (
    <>
      <Nav />
      <section className="page">
        <p className="kicker">One enquiry</p>
        <h1 style={{ fontSize: "clamp(42px, 7vw, 80px)", fontStyle: "italic" }}>
          Tell us the stay.
        </h1>
        {sent ? (
          <div className="done">
            <p className="lede" style={{ color: "var(--mute)" }}>
              This form does not email Highland reservations. WhatsApp is the live path — their
              number, your stay, one message.
            </p>
            <p style={{ marginTop: 28 }}>
              <a className="cta cta-solid" href={wa} target="_blank" rel="noreferrer">
                Continue on WhatsApp
              </a>
            </p>
            <p style={{ marginTop: 16 }}>
              <button className="cta" type="button" onClick={() => navigate("/")}>
                Back
              </button>
            </p>
          </div>
        ) : (
          <>
            <p className="note">
              Prototype only — nothing is emailed to reservations until you continue on WhatsApp.
            </p>
            <form onSubmit={onSubmit}>
              <label>
                I’m enquiring about
                <select value={form.stay} onChange={(e) => setForm({ ...form, stay: e.target.value })}>
                  {Object.entries(STAYS).map(([id, s]) => (
                    <option key={id} value={id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Name
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label>
                Phone / WhatsApp
                <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </label>
              <label>
                Email (optional)
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </label>
              <label>
                Dates
                <input value={form.dates} onChange={(e) => setForm({ ...form, dates: e.target.value })} />
              </label>
              <label>
                Guests
                <input value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} />
              </label>
              <label>
                Anything we should know
                <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
              </label>
              <button className="cta cta-solid" type="submit">
                Submit enquiry
              </button>
            </form>
          </>
        )}
      </section>
    </>
  );
}

function Why() {
  return (
    <>
      <Nav />
      <section className="page">
        <p className="kicker">For Highland</p>
        <h1 style={{ fontSize: "clamp(36px, 6vw, 64px)" }}>Why the frames are empty</h1>
        <p className="lede" style={{ color: "var(--mute)", marginTop: 24 }}>
          Public photos on the live site are not strong enough to carry a full-screen stay. Filling
          them would make the sketch look cheaper than the estate. Each blank says the exact film
          or still that belongs there — stream, table, house — after a visit or a clean clip from
          you. The conversion path is real: one stay, one enquiry. This is not a live booking site.
        </p>
        <p style={{ marginTop: 32 }}>
          <NavLink className="cta" to="/">
            Return
          </NavLink>
        </p>
      </section>
    </>
  );
}

export default function App() {
  return (
    <>
      <Banner />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stay/weekend" element={<StayPage id="weekend" />} />
        <Route path="/stay/two" element={<StayPage id="two" />} />
        <Route path="/stay/friends" element={<StayPage id="friends" />} />
        <Route path="/enquire" element={<Enquire />} />
        <Route path="/why" element={<Why />} />
      </Routes>
      <footer>Highland Estate · Sakleshpur · Prototype · Weak photos left out on purpose</footer>
    </>
  );
}
