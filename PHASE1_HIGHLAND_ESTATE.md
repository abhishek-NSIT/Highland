# Highland Estate — Phase 1 research

**Status:** Research only. Hypothesis not yet approved. No pitch pack. No prototype.

**Researched:** 14 Aug 2026  
**Researcher context:** Abhishek Chawla (9958055670). Side business: high-value conversion / digital experience for distinctive independent hospitality in India. Complimentary walkthrough → ₹99k / 2-week pilot → MVP ₹1.5L–2.5L. Do not sell cheap websites, “AI”, or properties that already have a strong distinctive site.

---

## THIS ENGAGEMENT — filled

| Field | Record |
| --- | --- |
| Property name | Highland Estate (Google listing: **HIGHLAND ESTATES**; site: Highland Estate Heritage Homestay) |
| Location | NH 75, Maranahalli / Heggadde, Sakleshpur 573134 (~16 km from Sakleshpur town toward Mangaluru) |
| Official website | https://highlandestate.in/ |
| Google Maps / listing | CID `1446926011901002060` — https://maps.google.com/?cid=1446926011901002060 · Place ID `ChIJzzaV5EXfpDsRTMGhq4qDFBQ` · Travel search (user-supplied): https://www.google.com/travel/search?q=highland%20estate%20sakleshpur |
| Instagram | https://www.instagram.com/highlandestate_homestay |
| Facebook | Highland Estate Homestay — https://www.facebook.com/share/1KrjKX8CmZ/ (7 followers as of crawl; 0 FB reviews) |
| Have I stayed? | **No** |
| Who to reach | See contacts below. No titled GM found in public sources. |
| Why on the list | 80-acre coffee estate + restored heritage house + private stream/waterfalls is a real stay product; the site is a generic WP brochure whose Book path is a dead engine. |
| Target commercial range (internal) | Highland-scale (~8–11 keys + dorm/camping): open **₹99k / 2-week pilot**, then **MVP ~₹1.5L**. Not SoulNest 65-room pricing. |
| Do not claim | Any daily revenue, ADR, or occupancy. Never “₹50k/day”. |

### Contacts found (public)

| Who | Role (as evidenced) | Email | Phone |
| --- | --- | --- | --- |
| **Aravind Bhat** | Host / operator. Guests name him as the host. LinkedIn: hospitality operator, **Panache Hospitality Ventures** / Panache Opportunities; also cites **Tashi Farms** + Highland Estate. https://linkedin.com/in/arbhat | **panachehv@gmail.com** (site header, contact, Facebook) | **+91 90192 27097** (primary on site, WhatsApp plugin, blog “call/WA to book”) |
| — | Reservations / second line | same | **+91 63623 90288** (contact page + Facebook) |
| — | Third number on contact page | same | **+91 98440 42808** |
| **George** | Caretaker + chef (named in a Google review). Not a commercial contact. | — | — |

**Not found:** a GM name, reservations@ email, or property-specific @highlandestate.in mailbox. WhatsApp float is configured to **9019227097** (plugin also contains leftover “John Doe / Hello!” defaults).

**Approach:** Aravind first (email + WA 9019227097). Confirm on the call whether he is owner, operator, or both, and who handles reservations day-to-day.

---

## A. Property one-pager

**Product.** Independent heritage homestay on an **80-acre coffee plantation** on NH 75 (Bangalore–Mangalore). Restored old house with antique Tulunadu/Malnad collection; plus cottages, dormitory, camping. Physical differentiators guests actually mention: **stream/waterfall swimming**, meals (including by the water), campfire, 4×4 estate drive, vintage rooms, host + chef by name. Pet-friendly (site). Weak/no mobile network is treated as a feature in guest copy.

**Scale (unverified inventory — do not quote as fact on a call without confirmation).**
- Third-party listing: **8 rooms** (hotelmadhsuhrie.in).
- Site accommodation ladder: deluxe family quad, deluxe double, private cottages, dorm, camping tents.
- EaseMyTrip live inventory (14 Aug 2026): Classic / Deluxe Double / Deluxe Quad — OTA showing **room + breakfast** tariffs, not the site’s all-meals per-person rack.
- Blog: Panache added cottages, dorms, tents around the old house; a **natural swimming pool** was described as “work underway” (Jan 2025). A Google review still asks for a pool (~10 months before crawl).

**Dining.** Site/blog: buffet breakfast, lunch, hi-tea, dinner; veg/non-veg; Malnad + Kerala dishes named in About copy. No standalone dining page.

**Spa.** No spa page on the official site. EaseMyTrip lists “spa services on site” — treat as OTA filler until verified.

**Events/weddings.** Facilities copy: open venue for **500+** guests; Packages page invites honeymoon / destination wedding / mehendi / reception / corporate / staycation **by phone**. Guest reviews in the widget are **rest, family, bikers, food, river** — not weddings. Do not lead the pitch with weddings.

**Who the guest is (from reviews + site, not owner hopes).** Bangalore-weekender families and friend groups; couples wanting vintage/mist; biker groups; nature/digital-detox. About page also pitches **pilgrimage stopover** (Kukke, Dharmasthala, Belur/Halebid) — that is marketing, not the review story.

**Unmistakable physical product (marketing vs ground).** No stay notes. Treat as **unverified in person**. What is consistent across reviews + specific (non-generic) site pages: coffee estate on the highway, heritage interiors, **private stream with multiple falls**, all-meal homestay food, named people (Aravind, George). What is **not** unmistakable on the website: the site itself looks like a hotel theme (seaside cottage names, “Choosing Booking was one of the best decisions…”).

---

## B. Digital map (what each key URL does today)

**Stack.** WordPress + Elementor + Revolution Slider + ISarva theme. Built/hosted credit: **Isarva Infotech Pvt Ltd**. Plugins: Contact Form 7, QuadLayers WhatsApp, Google Reviews widget (`widget-google-reviews`), eZee/IPMS booking box CSS.

**Booking engine.** Intended: **eZee Absolute / IPMS247** → https://live.ipms247.com/booking/book-rooms-highlandestate (redirects to https://letsbook.me/booking/highlandestate).  
**What Book actually does (14 Aug 2026):** engine returns **“Property not found — highlandestate could not be loaded.”** Homepage date widget POSTs to the same URL (`target=_blank`). Accommodation “Book Now” buttons go there. Footer CTA “Book your stay in Sakleshpura” goes there.

**Hero CTAs.** Slider “Check Availability” and “Enquiry Now” both go to **https://highlandestate.in/contact-us/** (not the engine). Contact is CF7 name/email/message + phones. Dead enquire, not a stay quote.

| URL | What it does today |
| --- | --- |
| https://highlandestate.in/ | Brochure homepage: slider, leftover agency testimonial (“Choosing Booking…”), date-check widget → **dead IPMS**, facilities teasers, 3 named testimonials (not the Google widget set), Google widget **4.7 / 37**, gallery strip. |
| https://highlandestate.in/about-us/ | Heritage + adventure + **pilgrimage stopover** copy. No conversion path except footer Book → dead engine. |
| https://highlandestate.in/accommodation/ | **Published rack (GST extra, all meals claimed):** Deluxe ₹5,000 pp; cottages ₹4,000 pp; dorm ₹3,000 pp; camping ₹2,500 pp. Children &lt;10 free. Then a **theme dump** of room cards (Standard Cottage “sea side”, Blue Whale, Arabian Suite, Honeymoon Suite…) whose Book Now → dead IPMS. Live Highland inventory is not photographically argued. |
| https://highlandestate.in/packages/ | “Guest relationship manager shall call you.” Custom honeymoon/group/wedding/corporate. **Expired** “launching offer 15% … 25.02.2025–25.03.2025 / stays till 25 Apr 2025” + call 9019227097. No package SKUs, no quote form. |
| https://highlandestate.in/offers/ | Four identical “Weekday Offer 20%” cards, each Book Now → dead IPMS. |
| https://highlandestate.in/facilities/ | Icon list: transfers, food, gazebo, party area, campfire, river, trails, games, **event space 500+**, wildlife. No dining/spa/wedding landing. |
| https://highlandestate.in/activities/ | Estate walks, 4×4, fishing, stream, bonfire, camping, indoor games, baking/pizza. One heading is mislabelled “Honeymoon Suite” over mud volleyball. List page, not bookable. |
| https://highlandestate.in/what-to-expect/ | Honest ops copy: highway access, insects, bison/elephants, slippery rocks, helmets/ropes, climate. Useful; not a conversion page. |
| https://highlandestate.in/gallery/ | Image gallery. |
| https://highlandestate.in/contact-us/ | CF7 + three phones + panachehv@gmail.com. |
| https://highlandestate.in/check-in-test/ | Orphan test page of the IPMS date box. |
| https://highlandestate.in/blog/ and 3 posts | SEO/story. Origin story names **Panache Hospitality Ventures**. WA 9019227097 to book. |
| No URLs | Dedicated dining, spa, experiences checkout, events/weddings landing, or working bookable stay. |

**OTAs (not the site).**
- MakeMyTrip: https://www.makemytrip.com/hotels/highland_estate-details-sakleshpur.html — **0 MMT guest reviews** in FAQ text.
- EaseMyTrip: https://www.easemytrip.com/hotels/highland-estate-heritage-homestay-9107472/ — photos + room rates; breakfast-inclusive room tariffs; leftover Qatar/Hayya policy text (ignore). “Very Good / 3” — do not treat as Google rating.

---

## C. Review synthesis

**Google (must verify on a phone before any pitch number).**  
Widget on the homepage (Google Reviews plugin, place **HIGHLAND ESTATES**, CID above): **4.7 based on 37 reviews**, crawled 14 Aug 2026. Direct Maps UI did not return rating in this environment (JS/bot wall). **Facebook: 0 reviews.** Website widget and Facebook disagree; MMT shows empty reviews. Treat **4.7/37 as the widget’s claim**, not a freshly loaded Maps screenshot.

**Star mix in the 10 widget cards:** 5★, 5★, **3★ (Manne Naresh, no text)**, 4★, 5★, 5★, 4★, 5★, 5★, 5★. Five of the ten most recent cards have **empty body text** in the widget (possible API/cache gap — another reason to open Maps on device).

**Themes (paraphrase, not fake quotes):**

1. **Stream + weather + setting is the product.** Guests talk about the stream from the portico, rain on the front yard, hills — not “a nice hotel room.”
2. **Food is a reason to stay, not an amenity line.** Chef/caretaker George called out; buffet/all meals; meals by the water in a homepage testimonial.
3. **Vintage rooms + campfire/games = the indoor half.** Cozy antique rooms, bonfire, board/outdoor games. This is family/friends rest, not banquet.
4. **Host is visible.** Aravind named as the person who makes it work; biker group of seven had a good time. This is a hosted estate, not a staffed 65-key resort.
5. **Gaps / complaints (thin sample).** One 4★ wants a **pool**. One **3★ with no text**. Homepage testimonial celebrates **almost no mobile network** (will put off some bookers if not framed). No review cluster about weddings, spa, or pilgrimage.

Homepage testimonials (Karthik V., Kishan Turthi, Monalisha) match the same river/jeep/food/campfire story. They are **site-curated**, not a substitute for Maps.

---

## D. HYPOTHESIS — commercial leak

The product is an **all-meals coffee-estate stay** (heritage house, stream, 4×4, campfire, named host) at Highland scale. Online, the guest still has to **either fail a “Check Now / Book Now” that opens a dead IPMS/letsbook property, or dump a nameless Contact Form / WhatsApp and wait for a “guest relationship manager” to invent the stay**. Money is left on the table at **(1) dead direct book**, **(2) room-shaped CTAs and OTA breakfast-only rates for a stay that is sold as per-person with all meals**, **(3) packages/day-out/corporate/wedding that exist as paragraphs with no quote path**, and **(4) expired launch/weekday offers still on the site**. Same SoulNest *method* (orchestration of stay vs room), different fact: here the engine is not merely room-only — **it does not load**.

**Confidence:** **High** on dead engine + brochure/enquire leak (reproduced). **Medium** on how much demand currently dies vs converts on WhatsApp (no enquiry-volume data). **Low** on wedding/corporate as a real leak (ops copy yes, reviews no).

**What would falsify it:**
- On a real phone, `book-rooms-highlandestate` / letsbook **does** show live rooms (this crawl was a bot/403/not-found — possible geo/WAF, but WebFetch also got “Property not found”).
- Aravind says they **intentionally** killed the engine and 90%+ of stays already close on WA 9019227097 with a tight quote SOP.
- Inventory is truly room-only and they do not want stay packages (contradicts accommodation rack + packages page).
- A visit shows the site’s “distinctive” problem is actually the **physical** product (rooms/theme mismatch), which we would not paper over with a prettier site.

---

## E. What we will NOT pitch

- Pretty redesign / new logo / “your site looks old.”
- AI chatbot.
- Replacing IPMS **if** they still have a working hotel code they like — we orchestrate in front of it. **If** the property is genuinely unpublished, fixing/wiring the engine is an ops question for them, not our product.
- Copying their activities list, pilgrimage copy, or antique-collection brochure into a prototype.
- Headline prices we invent. Published rack exists on /accommodation/; live quote still “from reservations.” OTA numbers are OTA, not our pitch.
- Leading with weddings/500-pax lawn.
- Selling a cheap website or “we do AI.”
- Fake daily revenue.

---

## F. Open questions (visit or call)

1. Confirm **Aravind** is the decision-maker; who answers 90192 / 63623 / 98440; is there a GM on property?
2. **Keys:** how many deluxe / cottages / dorm beds / tents? Weekend vs weekday mix?
3. Is IPMS/eZee **supposed** to be live? Since when “property not found”? Do they still want a direct engine?
4. What share of bookings is **WA vs OTA vs web form**? How many web/WA enquiries per week, and how many die?
5. Do they actually sell **all-meals stay** as the default (site rack) vs **room+breakfast** (EaseMyTrip)? Which one should the site convert?
6. Day-out / groups / corporate: real volume or leftover packages copy?
7. Weddings: any in the last 12 months, or just a lawn?
8. Pool: built yet, or still a guest request?
9. Photo rights: can we use their estate/stream/heritage shots (not theme stock)?
10. Sister property **Tashi Farms** — same operator; do not mix brands in a Highland prototype.

---

## Competitors (same micro-region, conversion)

| Property | Convert how | URL |
| --- | --- | --- |
| **Machaan Plantation Resort** (Hanbal) | Package-led: weekday offer, 2N/3D, 4N/5D, family/corporate packages with **published offer prices**; “Continue your booking” on site. Larger/more “resort” than Highland. | https://www.machaan.com/plantation-resort-sakleshpur/ · offers: https://www.machaan.com/plantation-resort-sakleshpur/offers/offers-at-machaan-plantation-resort-sakleshpur |
| **RainTree EcoStay** (Agani / Agalatti Rd) | Per-person **stay packages** (glass cottage / village / family / dorm) on aggregators; own site is Wix-like brochure + “Book a room with us.” Closer peer (eco stay, meals, campfire) and already more package-shaped than Highland’s dead book. | https://www.raintreeecostay.com/ |
| **Trishvam Tapovana / Tapovana The Fern** | Brand-site rooms + **website booking offers** (e.g. % off web). Different league (Marriott-series / pool villa). Useful only as “this is what package+engine looks like,” not a peer. | https://www.trishvam.com/trishvam-tapovana-sakleshpur/ |

Highland’s distinctive edge vs these is **heritage house + private stream**, not a pool-resort. Digital does not make that the convertible path.

---

## Social vs site (visual product)

- **Instagram** `@highlandestate_homestay` exists (linked from site). Login wall here — cadence not counted. Confirm in-app before the call.
- **Facebook:** 7 followers; last public post seen **20 Oct 2025** (Deepavali). Intro: Stay | Events | Adventure | Nature | River | Camping. Visual story is estate/river; **site visual is hotel-theme + mixed gallery**, with accommodation cards that describe **seaside** cottages. Mismatch: **physical/IG story is Malnad estate; room grid is leftover beach-resort template.**

---

## STOP

Phase 1 complete. **Wait for hypothesis approval** before Phase 2 (pitch pack) or Phase 3 (prototype).
