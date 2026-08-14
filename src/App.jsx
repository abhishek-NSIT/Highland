import { Link, NavLink, Route, Routes, useNavigate, useSearchParams } from "react-router-dom";
import { useMemo, useState } from "react";

const asset = (name) => `${import.meta.env.BASE_URL}photos/${name}`;

const PHOTOS = {
  stream: asset("stream-falls.jpg"),
  streamWalk: asset("stream-walk.jpg"),
  veranda: asset("veranda-swing.jpg"),
  light: asset("veranda-light.jpg"),
  gate: asset("gate.jpg"),
  mist: asset("mist-estate.jpg"),
  table: asset("table.jpg"),
  lounge: asset("lounge.jpg"),
  cottage: asset("cottage.jpg"),
  camp: asset("camp.jpg"),
  room: asset("room-heritage.jpg"),
  family: asset("room-family.jpg"),
  garden: asset("garden.jpg"),
  logo: asset("logo.png"),
};

const STAYS = {
  weekend: {
    title: "Weekend on the estate",
    photo: PHOTOS.stream,
    who: "Families and friends who want the full Highland stay — not a hotel night.",
    included: [
      "Sleep in the heritage house or a cottage",
      "Meals at the table (breakfast through dinner — as Highland already runs them)",
      "The stream and the estate around you",
    ],
    note: "Reservations will quote for your dates and headcount. This page does not publish a price.",
  },
  two: {
    title: "Quiet for two",
    photo: PHOTOS.room,
    who: "Couples who want the old rooms, the veranda, and an unhurried table.",
    included: [
      "A quieter room or cottage when available",
      "Meals included in the stay, quoted by reservations",
      "Time on the stream and the estate — not a packed itinerary",
    ],
    note: "No invented honeymoon tariff here. Ask once; they quote.",
  },
  friends: {
    title: "Friends and family",
    photo: PHOTOS.family,
    who: "A houseful — family, a riding group, people who want one table and enough beds.",
    included: [
      "Mix of rooms, cottages, or dorm as inventory allows",
      "Shared meals",
      "The estate as the common ground",
    ],
    note: "Groups are quoted as a stay, not as a pile of room nights.",
  },
  camp: {
    title: "Camp by the water",
    photo: PHOTOS.camp,
    who: "Guests who want canvas near the stream, with the house kitchen still feeding them.",
    included: [
      "Tent stay on the estate",
      "Meals from the house",
      "The same stream the rooms look onto",
    ],
    note: "Availability depends on weather and dates. Quote from reservations.",
  },
};

function Banner() {
  return (
    <div className="banner">
      <span>Private prototype for Highland Estate · Not a live booking site</span>
      <Link to="/why">Why this exists</Link>
    </div>
  );
}

function Nav() {
  return (
    <header className="nav">
      <Link className="brand" to="/">
        <img src={PHOTOS.logo} alt="" />
        Highland Estate
      </Link>
      <Link className="cta" to="/enquire">
        Enquire for a stay quote
      </Link>
    </header>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <img src={PHOTOS.stream} alt="Private stream below the house at Highland Estate" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="kicker">Sakleshpur · coffee estate · heritage house</p>
          <h1>The stream is the stay.</h1>
          <p className="lede">
            An 80-acre coffee estate on NH 75. Guests come for the water, the table, and the old
            house — then sleep here. One enquiry. Reservations quote.
          </p>
          <p style={{ marginTop: 22 }}>
            <Link className="cta" to="/enquire">
              Enquire for a stay quote
            </Link>
          </p>
        </div>
      </section>

      <section className="section">
        <p className="kicker">How do you want to stay</p>
        <h2>Pick one path. Enquire once.</h2>
        <p className="muted" style={{ marginBottom: 22 }}>
          Not a room grid. Not a brochure of every activity. The stay you actually take.
        </p>
        <div className="grid cards-4">
          <StayCard to="/stay/weekend" img={PHOTOS.mist} title="Weekend on the estate" text="The full stay — house, meals, stream." />
          <StayCard to="/stay/two" img={PHOTOS.veranda} title="Quiet for two" text="Veranda, old rooms, an unhurried table." />
          <StayCard to="/stay/friends" img={PHOTOS.lounge} title="Friends and family" text="One houseful. One table. Enough beds." />
          <StayCard to="/stay/camp" img={PHOTOS.camp} title="Camp by the water" text="Canvas by the stream, kitchen from the house." />
        </div>
      </section>

      <section className="section alt">
        <div className="inner">
          <p className="kicker">What the weekend is</p>
          <h2>Four pictures. One stay.</h2>
          <div className="steps" style={{ marginTop: 20 }}>
            <div className="step">
              <img src={PHOTOS.streamWalk} alt="" />
              <strong>1 · Stream</strong>
              <span>The water the house looks onto.</span>
            </div>
            <div className="step">
              <img src={PHOTOS.table} alt="" />
              <strong>2 · Table</strong>
              <span>Meals as part of the stay.</span>
            </div>
            <div className="step">
              <img src={PHOTOS.lounge} alt="" />
              <strong>3 · House</strong>
              <span>The heritage rooms and the veranda.</span>
            </div>
            <div className="step">
              <img src={PHOTOS.room} alt="" />
              <strong>4 · Sleep</strong>
              <span>Then the bed — not the other way around.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="split">
          <img src={PHOTOS.gate} alt="Highland Plantations homestay gate" />
          <div>
            <p className="kicker">On the highway, in the estate</p>
            <h2>Maranahalli, Sakleshpur.</h2>
            <p className="muted">
              Guests already know this place by the stream, the food, and the people who run it.
              This prototype only asks them to choose the stay — then speak to reservations.
            </p>
            <p style={{ marginTop: 18 }}>
              <Link className="cta" to="/enquire">
                Enquire for a stay quote
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function StayCard({ to, img, title, text }) {
  return (
    <Link className="card" to={to}>
      <img src={img} alt="" />
      <div className="card-body">
        <h3>{title}</h3>
        <p className="muted">{text}</p>
      </div>
    </Link>
  );
}

function StayPage({ id }) {
  const stay = STAYS[id];
  if (!stay) {
    return (
      <section className="section">
        <h1>Stay not found</h1>
        <Link to="/">Back</Link>
      </section>
    );
  }
  return (
    <>
      <div className="stay-hero">
        <img src={stay.photo} alt="" />
        <h1>{stay.title}</h1>
      </div>
      <section className="section">
        <p className="muted">{stay.who}</p>
        <h2 style={{ marginTop: 28 }}>What this stay is</h2>
        <ul>
          {stay.included.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="note">{stay.note}</p>
        <p style={{ marginTop: 22 }}>
          <Link className="cta" to={`/enquire?stay=${id}`}>
            Enquire for a stay quote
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

  if (sent) {
    return (
      <section className="section">
        <h1>Enquiry noted on this device</h1>
        <div className="done">
          <p>
            This form does not email Highland reservations. After you submit, WhatsApp is the live
            path — their number, your stay, one message.
          </p>
          <p>
            <a className="cta" href={wa} target="_blank" rel="noreferrer">
              Continue on WhatsApp
            </a>
          </p>
          <p>
            <button className="cta" type="button" onClick={() => navigate("/")}>
              Back to the estate
            </button>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <p className="kicker">One enquiry</p>
      <h1>Tell us the stay.</h1>
      <p className="note" style={{ marginBottom: 22 }}>
        This prototype does not send email to reservations. Submit, then continue on WhatsApp if
        you want the message to actually reach Highland.
      </p>
      <form onSubmit={onSubmit}>
        <label>
          I’m enquiring about
          <select
            value={form.stay}
            onChange={(e) => setForm({ ...form, stay: e.target.value })}
          >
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
          Preferred dates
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
        <button className="cta" type="submit">
          Submit enquiry
        </button>
      </form>
    </section>
  );
}

function Why() {
  return (
    <section className="section">
      <h1>Why this exists</h1>
      <p>
        Highland already has a product guests recognise: estate, stream, table, heritage house.
        The live site still asks them to Check Availability / Book Now into a room engine that
        does not load, or to leave a generic enquire.
      </p>
      <p>
        This is a conversion sketch — one primary path, photos from the estate, no invented
        tariffs. It is not a live booking site and it does not replace a working engine.
      </p>
      <p>
        <NavLink to="/">Return to the prototype</NavLink>
      </p>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Banner />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stay/weekend" element={<StayPage id="weekend" />} />
        <Route path="/stay/two" element={<StayPage id="two" />} />
        <Route path="/stay/friends" element={<StayPage id="friends" />} />
        <Route path="/stay/camp" element={<StayPage id="camp" />} />
        <Route path="/enquire" element={<Enquire />} />
        <Route path="/why" element={<Why />} />
      </Routes>
      <footer>Highland Estate · Sakleshpur · Prototype only · Photos from highlandestate.in</footer>
    </>
  );
}
