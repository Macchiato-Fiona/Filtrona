/* ------------------------------------------------------------------
   FLC 2027 — all conference content
   Sources: LC agenda draft (29 Oct 2026), "Apps updates – Manfei" sheet
   (2 Nov 2026), conference banner. Edit text here; the screens read
   everything from this file.
   Times are event time (Surabaya, WIB, UTC+07:00), 24-hour "HH:MM".
   Session fields:
     type   talk | panel | break | meal | offsite | social | logistics
     who    presenters as named in the agenda
     desc   what the session is for (shown in the session details)
     tbc    true = details still to be confirmed (shows a "TBC" tag)
------------------------------------------------------------------- */
window.FLC_DATA = {

  event: {
    name: "Filtrona Leadership Conference",
    short: "FLC 2027",
    theme: "100 Years of Innovation. One Future to Build.",
    themeShort: "100 Years of Innovation",
    centennial: "1927 – 2027",
    dates: "26 – 28 January 2027",
    city: "Surabaya, Indonesia",
    cityShort: "Surabaya",
    tz: "Asia/Jakarta",
    tzLabel: "Surabaya (WIB, UTC+7)",
    tzShort: "Surabaya time",
    utcOffset: "+07:00",
    start: "2027-01-25T14:00:00+07:00",
    end: "2027-01-28T13:45:00+07:00",
    banner: "assets/img/lc-banner.jpg"
  },

  /* CEO welcome. Leave paragraphs empty until the 2027 message is ready:
     the app then shows Robert's sessions instead of a letter. */
  welcome: {
    from: "Robert Pye",
    role: "Chief Executive Officer",
    photo: "assets/img/robert-pye.webp",
    salutation: "Dear colleagues,",
    paragraphs: [],
    signoff: "Regards,",
    pullquote: ""
  },

  /* ---------------- Surabaya ---------------- */
  city: {
    title: "Discover Surabaya",
    nickname: "City of Heroes",
    intro: "Known as Indonesia’s “City of Heroes,” Surabaya blends a rich history with the energy of a modern city.",
    funFact: "Local folklore links the city’s name to a legendary battle between a shark (sura) and a crocodile (baya).",
    facts: [
      { label: "Currency", value: "Rupiah (IDR)" },
      { label: "Language", value: "Bahasa Indonesia" },
      { label: "Time zone", value: "WIB · UTC+7" },
      { label: "Country code", value: "+62" }
    ]
  },

  weather: {
    headline: "31–32 °C",
    caption: "Daytime in late January",
    note: "Surabaya is hot and humid in late January, with occasional heavy afternoon showers.",
    wear: ["Light clothing", "Comfortable footwear", "Compact umbrella"]
  },

  /* ---------------- The hotel ---------------- */
  hotel: {
    name: "The Westin Surabaya",
    short: "The Westin Surabaya",
    address: "Pakuwon Mall, Jalan Puncak Indah Lontar No. 2, Surabaya, East Java 60216, Indonesia",
    phone: "+62 31 2971 0000",
    phoneHref: "+623129710000",
    description: "Located in West Surabaya with direct access to Pakuwon Mall, The Westin Surabaya offers a comfortable retreat with contemporary accommodation and a focus on well-being. Its convenient location brings shopping and dining within easy reach, providing a welcoming base throughout your stay.",
    maps: "The Westin Surabaya",
    cover: "assets/img/scene-city.svg",
    facts: [{ label: "Area", value: "West Surabaya" }, { label: "Direct access", value: "Pakuwon Mall" }]
  },

  /* ---------------- Evening venues (Explore) ---------------- */
  places: [
    {
      id: "soiree", name: "Soirée Rooftop Bar", tag: "Day 0 · Welcome dinner", venue: "soiree", image: "assets/img/scene-dusk.svg",
      text: "Perched at Four Points by Sheraton Surabaya, Pakuwon Indah, Soirée Rooftop Bar offers one of the most impressive vantage points in West Surabaya.\n\nSet high above the city, it provides sweeping panoramic views of the surrounding skyline, creating a striking backdrop for evening drinks and relaxed conversations.\n\nGuests can enjoy a refined selection of cocktails, mocktails, and light bites while taking in the vibrant city atmosphere, with live music or DJ performances adding to the experience.",
      facts: [{ label: "Where", value: "Four Points by Sheraton, Pakuwon Indah" }, { label: "When", value: "Mon 25 Jan · 18:00" }]
    },
    {
      id: "regentstraat", name: "10 Regentstraat", tag: "Day 1 · Off-site dinner", venue: "regentstraat", image: "assets/img/scene-heritage.svg",
      text: "Situated in the heart of Surabaya’s historic Kota Lama district, 10 Regentstraat occupies the beautifully restored former Kebon Rojo Post Office, a heritage building with a rich connection to the city’s past.\n\nIts central location places guests amid some of Surabaya’s most iconic colonial-era architecture, offering a rare opportunity to dine within a piece of living history.\n\nThe restaurant presents a thoughtfully curated menu that blends Indonesian flavours with Dutch-inspired influences, served in an elegant setting that honours the building’s heritage.\n\nWith its distinctive atmosphere, historic surroundings, and dedication to culinary craftsmanship, 10 Regentstraat offers a dining experience that is both memorable and deeply connected to Surabaya’s cultural identity.",
      facts: [{ label: "Where", value: "Kota Lama, Surabaya" }, { label: "When", value: "Tue 26 Jan · 18:55" }]
    }
  ],

  /* ---------------- Venues used in the agenda ---------------- */
  venues: {
    westin:       { name: "The Westin Surabaya", floor: "", building: "hotel", note: "Conference hotel · room to be confirmed", maps: "The Westin Surabaya" },
    soiree:       { name: "Soirée Rooftop Bar", floor: "", building: "offsite", note: "Four Points by Sheraton Surabaya, Pakuwon Indah", place: "soiree", maps: "Four Points by Sheraton Surabaya Pakuwon Indah" },
    regentstraat: { name: "10 Regentstraat", floor: "", building: "offsite", note: "Kota Lama district, Surabaya", place: "regentstraat", maps: "10 Regentstraat Surabaya" },
    puratherm:    { name: "Puratherm", floor: "", building: "offsite", note: "Site visit" },
    coach:        { name: "Coach transfer", floor: "", building: "offsite", note: "Meet at the hotel" },
    gala:         { name: "Gala venue", floor: "", building: "offsite", note: "Venue to be confirmed" }
  },

  /* ---------------- Agenda ---------------- */
  days: [
    {
      id: "d0", label: "Day 0", date: "2027-01-25", weekday: "Mon", day: "25", month: "Jan",
      title: "Arrivals",
      highlight: "Arrivals and welcome dinner at Soirée Rooftop Bar",
      dress: [],
      sessions: [
        { start: "14:00", dur: 240, title: "Arrivals, registration & freshen up", who: [], venue: "westin", type: "logistics", desc: "Check in and collect your welcome pack." },
        { start: "18:00", dur: 180, title: "Welcome dinner", who: ["Zsofia"], venue: "soiree", type: "social", format: "Seated dinner", desc: "Reconnect across sites and functions." }
      ]
    },
    {
      id: "d1", label: "Day 1", date: "2027-01-26", weekday: "Tue", day: "26", month: "Jan",
      title: "Strategy & functional priorities",
      highlight: "2027 strategy, budget and regional priorities · Philip Hertz · Dinner at 10 Regentstraat",
      dress: [{ when: "Dinner", what: "Filtrona branded batik shirt" }],
      sessions: [
        { start: "07:30", dur: 90,  title: "Breakfast", who: [], venue: "westin", type: "meal" },
        { start: "09:00", dur: 5,   title: "Safety brief", who: ["Hotel staff"], venue: "westin", type: "logistics" },
        { start: "09:05", dur: 10,  title: "Welcome to Surabaya + how this week works", who: ["Zsofia", "Pupung"], venue: "westin", type: "talk", tbc: true, desc: "Set expectations for the week, with a short introduction to a few Bahasa Indonesia phrases." },
        { start: "09:15", dur: 20,  title: "CEO opening: 173 years of history, 100 years of innovation", who: ["Robert"], venue: "westin", type: "talk", desc: "Frame the centennial as an argument about the future." },
        { start: "09:35", dur: 5,   title: "2026: Year in Review", sub: "Video “Filtrona in 2026 – A Year of Transformation”", who: ["Zsofia"], venue: "westin", type: "talk", format: "Video", desc: "Showcase 2026 achievements and transformation progress, setting context for the 2027 agenda." },
        { start: "09:40", dur: 20,  title: "Filtrona from the shareholder perspective", who: ["Jens"], venue: "westin", type: "talk", desc: "The owner’s view of the next phase." },
        { start: "10:00", dur: 30,  title: "2027 Budget", who: ["Andrej"], venue: "westin", type: "talk", desc: "Align leaders on the 2027 financial plan, key assumptions and delivery priorities." },
        { start: "10:30", dur: 20,  title: "Coffee break", who: [], venue: "westin", type: "break" },
        { start: "10:50", dur: 30,  title: "Winning 2027: Regional Priorities for High-Velocity Growth: Asia", who: ["Sandy", "Pitak"], venue: "westin", type: "talk", desc: "Clarify Asia’s 2027 growth priorities, market opportunities and critical execution choices." },
        { start: "11:20", dur: 20,  title: "Asia: Q&A", who: ["Sandy", "Pitak"], venue: "westin", type: "panel" },
        { start: "11:40", dur: 30,  title: "Winning 2027: Regional Priorities for High-Velocity Growth: AMERS + EMEA", who: ["Kerim", "Sergio"], venue: "westin", type: "talk", desc: "Clarify AMERS and EMEA 2027 growth priorities, market opportunities and critical execution choices." },
        { start: "12:10", dur: 20,  title: "AMERS / EMEA: Q&A", who: ["Kerim", "Sergio"], venue: "westin", type: "panel" },
        { start: "12:30", dur: 60,  title: "Lunch", who: [], venue: "westin", type: "meal" },
        { start: "13:30", dur: 10,  title: "Business transformation for the future", who: ["Karn"], venue: "westin", type: "panel", desc: "Establish the case for transformation and connect it to growth, customer and operating outcomes." },
        { start: "13:40", dur: 100, title: "Building the Future: Commercial Strategic Priorities for Transformation", who: ["Roxana", "Mable", "Jennifer", "Lai See", "Maaran", "Yvonne"], venue: "westin", type: "panel", desc: "Align on cross-pillar transformation priorities, required capabilities and cross-functional support." },
        { start: "15:20", dur: 20,  title: "Q&A: Transformation", who: ["Karn", "Roxana", "Mable", "Jennifer", "Lai See", "Maaran", "Yvonne"], venue: "westin", type: "panel" },
        { start: "15:40", dur: 25,  title: "Coffee break", who: [], venue: "westin", type: "break" },
        { start: "16:05", dur: 30,  title: "Philip Hertz: legacy of generations", sub: "Title to be confirmed", who: ["Philip Hertz"], venue: "westin", type: "talk", keynote: true, tbc: true },
        { start: "16:35", dur: 25,  title: "Fireside chat with Philip Hertz", who: ["Philip Hertz", "Zsofia"], venue: "westin", type: "panel", format: "Moderated fireside" },
        { start: "17:00", dur: 10,  title: "Closing Day 1: instructions for dinner + Day 2", who: ["Zsofia"], venue: "westin", type: "talk" },
        { start: "17:10", dur: 45,  title: "Own time", who: [], venue: "westin", type: "break" },
        { start: "17:55", dur: 60,  title: "Transfer to restaurant", who: [], venue: "coach", type: "logistics" },
        { start: "18:55", dur: 150, title: "Dinner at 10 Regentstraat", who: [], venue: "regentstraat", type: "social", format: "Seated dinner", dressNote: "Filtrona batik shirt", desc: "Strengthen cross-functional relationships through informal networking and a shared experience." },
        { start: "21:25", dur: 45,  title: "Transfer to hotel", who: [], venue: "coach", type: "logistics" }
      ]
    },
    {
      id: "d2", label: "Day 2", date: "2027-01-27", weekday: "Wed", day: "27", month: "Jan",
      title: "External day, site visit & gala",
      highlight: "Taimur Baig keynote · Puratherm site visit · Gala dinner & awards",
      dress: [{ when: "Site visit", what: "Safety briefing and PPE at the site" }, { when: "Gala dinner", what: "Theme “Roots and Reinvention” (to be confirmed)" }],
      sessions: [
        { start: "07:30", dur: 75,  title: "Breakfast", who: [], venue: "westin", type: "meal" },
        { start: "09:00", dur: 10,  title: "Video recap of Day 1 + welcome to guests", who: ["Zsofia"], venue: "westin", type: "talk", format: "Video" },
        { start: "09:10", dur: 90,  title: "Global Macro Economics Forecast 2027–2035", sub: "US, China, India, Indonesia + GWS", who: ["Taimur Baig"], org: "DBS", venue: "westin", type: "talk", keynote: true, format: "Keynote + Q&A", desc: "Build a shared view of the 2027–2035 macro outlook and its implications for markets and strategy." },
        { start: "10:40", dur: 25,  title: "Coffee break", who: [], venue: "westin", type: "break" },
        { start: "11:05", dur: 40,  title: "PMI: Lessons from the introduction of HTP in Indonesia", who: ["Ivan"], org: "PMI", venue: "westin", type: "talk", keynote: true, desc: "Extract practical lessons from Indonesia’s HTP introduction to inform future market and customer plans." },
        { start: "11:45", dur: 15,  title: "Group photo", who: [], venue: "westin", type: "logistics" },
        { start: "12:00", dur: 60,  title: "Lunch", who: [], venue: "westin", type: "meal" },
        { start: "13:00", dur: 15,  title: "Coach boarding", who: ["Doreen"], venue: "coach", type: "logistics" },
        { start: "13:15", dur: 45,  title: "Transfer to Puratherm", who: [], venue: "coach", type: "logistics" },
        { start: "14:00", dur: 15,  title: "Site welcome, safety & PPE", who: ["Pupung"], venue: "puratherm", type: "offsite" },
        { start: "14:15", dur: 120, title: "Site visit: 4-station rotation", sub: "4 groups × 30 minutes, with 10 minutes to walk between stations", who: ["Site team"], venue: "puratherm", type: "offsite", tbc: true,
          notes: [
            { time: "Station 1", text: "HTP production line" },
            { time: "Station 2", text: "HTP product portfolio" },
            { time: "Station 3", text: "Flavour insights: how consumer needs become differentiated products" },
            { time: "Station 4", text: "Capsule manufacturing: capabilities, quality controls and innovation" },
            { time: "Coffee", text: "Coffee break at the site" }
          ] },
        { start: "16:15", dur: 15,  title: "Regroup & board", who: [], venue: "coach", type: "logistics" },
        { start: "16:30", dur: 45,  title: "Transfer to hotel", who: [], venue: "coach", type: "logistics" },
        { start: "17:15", dur: 75,  title: "Own time before the gala", who: [], venue: "westin", type: "break" },
        { start: "18:30", dur: 180, title: "Gala Dinner & Awards", sub: "“Roots and Reinvention” (theme to be confirmed)", who: ["Zsofia", "Yvonne"], venue: "gala", type: "social", tbc: true, format: "Cocktail reception, seated dinner and ceremony", desc: "Celebrate the centennial, recognise contribution and reinforce pride, belonging and future ambition.",
          notes: [
            { time: "Reception", text: "Cocktail welcome" },
            { time: "Show", text: "Indonesian dance performance" },
            { time: "Heritage", text: "Historical video" },
            { time: "Centenary", text: "Filtrona 100 years" },
            { time: "Awards", text: "Awards and long-service recognition, presented in Indonesian craft pieces" }
          ] }
      ]
    },
    {
      id: "d3", label: "Day 3", date: "2027-01-28", weekday: "Thu", day: "28", month: "Jan",
      title: "Future outlook & commitments",
      highlight: "The next consumers · Future of work · The Next 100 Days · Conference close",
      note: "Optional add-on on the Day 3 afternoon or Day 4, by separate sign-up.",
      dress: [],
      sessions: [
        { start: "07:30", dur: 90,  title: "Breakfast", sub: "Later start after the gala", who: [], venue: "westin", type: "meal" },
        { start: "09:00", dur: 10,  title: "Video recap of Day 2", who: ["Zsofia"], venue: "westin", type: "talk", format: "Video", desc: "Recap Day 2’s key moments and reconnect to the conference narrative." },
        { start: "09:10", dur: 60,  title: "The next consumers: market trends and insights", sub: "Including HTP / NGP trends", who: ["Roxana", "Hanna", "Maaran"], venue: "westin", type: "talk", desc: "Build a shared understanding of emerging consumer needs and the implications for future growth." },
        { start: "10:10", dur: 40,  title: "Future of work: digitalisation for increased collaboration", who: ["Jennifer", "Irene"], venue: "westin", type: "talk", tbc: true, format: "Working session with live examples", desc: "Demonstrate how digital tools and new ways of working can increase collaboration and productivity." },
        { start: "10:50", dur: 20,  title: "Coffee break", who: [], venue: "westin", type: "break" },
        { start: "11:10", dur: 10,  title: "Future Newspaper readout", who: ["Zsofia"], venue: "westin", type: "talk", desc: "What had to be true between 2027 and 2032 for that headline to happen?" },
        { start: "11:20", dur: 20,  title: "The Next 100 Days", who: ["Zsofia"], venue: "westin", type: "talk", format: "Individual commitment + table share", desc: "Every attendee commits to one decision, published internally and reviewed at six months." },
        { start: "11:40", dur: 50,  title: "Commitments from the teams and how they will support growth", sub: "Selected participants, including some of the FCs", who: ["Sveta", "Willy"], venue: "westin", type: "panel", desc: "Translate strategic priorities into visible team commitments and clarify how each team will support growth." },
        { start: "12:30", dur: 10,  title: "Conference close", who: ["Robert"], venue: "westin", type: "talk", desc: "Synthesise the conference messages, confirm next steps and close with shared direction." },
        { start: "12:40", dur: 5,   title: "Video: “Future of Filtrona in 1 word”", who: ["Zsofia"], venue: "westin", type: "talk", format: "Video", desc: "A concise, collective expression of confidence in Filtrona’s future." },
        { start: "12:45", dur: 60,  title: "Lunch", who: [], venue: "westin", type: "meal" }
      ]
    }
  ],

  /* ---------------- Speakers ----------------
     aliases: names used in the agenda that should link to this profile */
  speakers: [
    {
      id: "taimur", name: "Taimur Baig", honorific: "Dr.", role: "Chief Economist", org: "DBS",
      photo: "assets/img/sp-taimur.jpg", aliases: ["Taimur Baig", "Taimur"],
      bio: [
        "Dr. Taimur Baig leads global economics and macro strategy at DBS Group Research. With experience at the Monetary Authority of Singapore, Deutsche Bank and the IMF, he offers valuable insights on monetary policy and digital currency."
      ]
    },
    {
      id: "philip", name: "Philip Hertz", role: "Guest speaker", org: "",
      photo: "", aliases: ["Philip Hertz", "Philip"],
      bio: ["Biography to follow."]
    },
    {
      id: "ivan", name: "Ivan", role: "Guest speaker", org: "PMI",
      photo: "", aliases: ["Ivan"],
      bio: ["Biography to follow."]
    },
    {
      id: "zsofia", name: "Zsofia Balatoni", label: "Host & moderator", role: "Chief Strategy Officer (CSO) & Co-Founder", org: "Rothman & Roman",
      photo: "assets/img/sp-zsofia.jpg", aliases: ["Zsofia Balatoni", "Zsofia"],
      bio: [
        "Zsofia is a communication expert with 20+ years of experience in strategic communications and ESG. She founded Rothman & Roman, an award-winning agency known for purpose-driven campaigns with clients like Mastercard, Microsoft, Heineken and more."
      ]
    }
  ],

  /* Agenda names that link to the CEO */
  ceoAliases: ["Robert", "Robert Pye"],
  /* Agenda names that are teams or roles, not people */
  nonPeople: ["All", "MC", "Hotel staff", "Site team", "Innovation team", "Events team"],

  /* ---------------- Useful information ---------------- */
  emergency: [
    { label: "Emergency (all services)", number: "112" },
    { label: "Police", number: "110" },
    { label: "Ambulance (also 119)", number: "118" },
    { label: "Fire", number: "113" }
  ]
};
