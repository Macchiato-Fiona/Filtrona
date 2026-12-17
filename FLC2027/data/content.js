/* ------------------------------------------------------------------
   FLC 2027 — all conference content
   Sources: Welcome booklet (rev. 14 Dec 2026), LC agenda draft
   (29 Oct 2026), "Apps updates – Manfei" sheet (2 Nov 2026),
   LC 2027 internal name list (16 Dec 2026). Edit text here; the
   screens read everything from this file.
   Times are event time (Surabaya, WIB, UTC+07:00), 24-hour "HH:MM".
   Session fields:
     type   talk | panel | break | meal | offsite | social | logistics
     who    presenters; full names link to the attendee list
     desc   what the session is for (shown in the session details)
     tbc    true = details still to be confirmed (shows a "TBC" tag)
------------------------------------------------------------------- */
window.FLC_DATA = {

  event: {
    id: "2027",                       /* keeps this year's saved data on phones separate from other years */
    name: "Filtrona Leadership Conference",
    short: "FLC 2027",
    title: "Leadership Conference 2027",
    theme: "100 Years of Innovation. One Future to Build.",
    themeShort: "100 Years of Innovation",
    centennial: "1927 – 2027",
    dates: "25 – 28 January 2027",
    city: "Surabaya, Indonesia",
    cityShort: "Surabaya",
    tz: "Asia/Jakarta",
    tzLabel: "Surabaya (WIB, UTC+7)",
    tzShort: "Surabaya time",
    utcOffset: "+07:00",
    start: "2027-01-25T14:00:00+07:00",
    end: "2027-01-28T13:45:00+07:00",
    logo: "assets/img/logo-100.webp",
    mark: "assets/img/logo-100-mark.webp"
  },

  /* ---------------- CEO welcome (booklet p.02) ---------------- */
  welcome: {
    from: "Robert Pye",
    signature: "Robert William Pye",
    role: "Chief Executive Officer",
    photo: "assets/img/robert-pye.jpg",
    title: "A warm welcome to Surabaya",
    salutation: "Dear Esteemed Participants,",
    paragraphs: [
      "It is our great pleasure to welcome you to Surabaya, Indonesia, for this special international workshop. We hope your time here will be more than an opportunity to exchange knowledge, ideas, and professional experiences. We also hope it will be an opportunity to discover the warmth of Indonesian hospitality and experience the unique character of East Java.",
      "Surabaya, proudly known as the City of Heroes, is a city where history, resilience, and modern progress come together. Beyond its vibrant business districts, you will find a rich culinary heritage, fascinating historical landmarks, and local traditions that reflect the spirit of its people.",
      "As you enjoy your stay at The Westin Surabaya, we invite you to take a little time to explore the city, savour its distinctive flavours, and discover the stories that make Surabaya special.",
      "We hope this little guide will accompany you throughout your visit and make your experience even more memorable.",
      "Once again, welcome to Surabaya. We wish you an inspiring workshop and a wonderful stay."
    ],
    signoff: "Warm regards,",
    pullquote: "A city where history, resilience, and modern progress come together."
  },

  /* ---------------- Indonesia (booklet p.03–05) ---------------- */
  country: {
    title: "Welcome to Indonesia",
    intro: "Indonesia is the world's largest archipelagic nation, a diverse country in Southeast Asia made up of thousands of islands stretching between the Indian and Pacific Oceans. With a rich cultural heritage, vibrant cities, tropical landscapes and a population of more than 280 million, Indonesia is one of the region's most important markets.",
    image: "assets/img/ph-filtrona-building.jpg",
    facts: [
      { label: "Capital", value: "Jakarta (transition to Nusantara underway)" },
      { label: "Population", value: "About 280 million" },
      { label: "Currency", value: "Indonesian Rupiah (IDR)" },
      { label: "Language", value: "Bahasa Indonesia" },
      { label: "Time zone", value: "WIB · UTC+7" },
      { label: "Geography", value: "More than 17,000 islands" }
    ],
    climate: "Indonesia has a tropical climate with fairly consistent temperatures through the year. Coastal and lowland areas average around 28 °C, while mountain areas are cooler. Most of the country has a wetter season between November and April and a drier season between May and October.",
    market: {
      title: "Understanding Indonesia's cigarette market",
      intro: "Indonesia's cigarette market is one of the largest in the world, centred on kretek (clove-blended cigarettes) and shaped by strong domestic demand, excise tax dynamics and tighter regulation.",
      stats: [
        { value: "IDR 472.5 tn", label: "Market size 2023 (≈ US$31 bn)" },
        { value: ">4%", label: "Annual growth 2023–2028" },
        { value: "52.7%", label: "Machine-made kretek, 2024 output" }
      ],
      segments: [
        { code: "SKM", text: "Machine-made kretek cigarettes", share: 52.7 },
        { code: "SKT", text: "Hand-rolled kretek cigarettes", share: 44.3 },
        { code: "SPM", text: "Machine-made white cigarettes, without cloves", share: 3 }
      ],
      notes: [
        "Per-capita cigarette consumption in Indonesia was higher than the global and regional averages in 2023.",
        "Filter cigarettes held the largest share of the market in 2023.",
        "Paper & board was the most used pack material in 2023."
      ]
    }
  },

  /* ---------------- Surabaya ---------------- */
  city: {
    title: "Discover Surabaya",
    nickname: "City of Heroes",
    intro: "Known as Indonesia’s “City of Heroes,” Surabaya blends a rich history with the energy of a modern city.",
    explore: "Beyond its role as a business and industrial centre, Surabaya offers a fascinating mix of historical landmarks, cultural attractions, traditional neighbourhoods and modern shopping destinations.",
    funFact: "Local folklore links the city’s name to a legendary battle between a shark (sura) and a crocodile (baya).",
    image: "assets/img/ph-heroes.jpg",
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

  /* ---------------- Hotels (booklet p.08, p.14) ----------------
     hotel = the conference hotel (taxi card default). hotels = both. */
  hotel: {
    id: "westin",
    name: "The Westin Surabaya",
    short: "The Westin Surabaya",
    address: "Jl. Puncak Indah Lontar No. 2, Surabaya, Indonesia 60216",
    phone: "+62 31 2971 0000",
    phoneHref: "+623129710000",
    maps: "The Westin Surabaya",
    cover: "assets/img/ph-hotels.jpg"
  },
  hotels: [
    {
      id: "westin", name: "The Westin Surabaya", tag: "Conference hotel",
      address: "Jl. Puncak Indah Lontar No. 2, Surabaya, Indonesia 60216",
      phone: "+62 31 2971 0000", phoneHref: "+623129710000", maps: "The Westin Surabaya",
      image: "assets/img/ph-westin-pool.jpg",
      text: "An upscale hotel offering refined accommodation, wellness facilities and panoramic views of the West Surabaya skyline. Located on the upper floors of the building, its 204 rooms and suites provide a comfortable retreat for business and leisure travellers.",
      highlights: ["Direct access to Pakuwon Mall", "Westin Workout fitness studio and Spa by L'Occitane", "Outdoor Olympic pool, lagoon pool and children's pool", "Magnolia Restaurant for international dining and Sky Lounge for drinks and city views"],
      gallery: [["assets/img/ph-westin-gym.jpg", "Westin Workout"], ["assets/img/ph-westin-spa.jpg", "Spa by L'Occitane"], ["assets/img/ph-westin-pool.jpg", "Westin pool"], ["assets/img/ph-magnolia.jpg", "Magnolia Restaurant"]]
    },
    {
      id: "fourpoints", name: "Four Points by Sheraton Surabaya, Pakuwon Indah", short: "Four Points by Sheraton", tag: "Second hotel",
      address: "Jl. Puncak Indah Lontar No. 2, Surabaya, Indonesia 60216",
      phone: "+62 31 9915 0000", phoneHref: "+623199150000", maps: "Four Points by Sheraton Surabaya Pakuwon Indah",
      image: "assets/img/ph-soiree.jpg",
      text: "A contemporary hotel combining comfortable accommodation with practical amenities and warm hospitality. Its 310 rooms and suites make it a convenient choice for conference attendees.",
      highlights: ["Direct access to Pakuwon Mall", "Lagoon pool and fitness studio", "Djaman Doeloe Resto & Bar, serving Indonesian cuisine", "Soirée Rooftop Bar, with city views and an evening social atmosphere"],
      gallery: [["assets/img/ph-djaman.jpg", "Djaman Doeloe Resto & Bar"], ["assets/img/ph-soiree.jpg", "Soirée Rooftop Bar"]]
    }
  ],
  hotelsIntro: "During the conference, attendees stay at two Marriott hotels within the Pakuwon Mall integrated development in West Surabaya. With shopping, dining and entertainment close at hand, both hotels offer a convenient base throughout your stay.",
  hotelsShared: "Both hotels share the Pakuwon Mall address, with easy access to shops, restaurants, cafés and entertainment in your free time.",

  /* ---------------- Places (Explore) ----------------
     group: landmark | beyond | evening | visit */
  places: [
    { id: "tunjungan", group: "landmark", name: "Tunjungan Street", tag: "Must-visit landmark", image: "assets/img/ph-tunjungan.jpg",
      text: "A historic main thoroughfare and commercial area spanning about 863 metres in the heart of Surabaya, known as an iconic destination for history, culinary experiences and lifestyle.",
      facts: [{ label: "Length", value: "About 863 m" }, { label: "Known for", value: "History, food, lifestyle" }], maps: "Jalan Tunjungan Surabaya" },
    { id: "sampoerna", group: "landmark", name: "House of Sampoerna", tag: "Must-visit landmark", image: "assets/img/ph-sampoerna.jpg",
      text: "A beautifully preserved Dutch colonial building dating back to 1862, now housing a museum that showcases Indonesia's kretek cigarette heritage and traditional manufacturing processes.",
      facts: [{ label: "Built", value: "1862" }, { label: "Inside", value: "Kretek heritage museum" }], maps: "House of Sampoerna Surabaya" },
    { id: "heroes", group: "landmark", name: "The Heroes Monument & Museum", tag: "Must-visit landmark", image: "assets/img/ph-heroes.jpg",
      text: "One of Surabaya's most recognisable landmarks, this 41.15-metre monument commemorates the Battle of Surabaya on 10 November 1945, a defining moment in Indonesia's struggle for independence.",
      facts: [{ label: "Height", value: "41.15 m" }, { label: "Remembers", value: "10 November 1945" }], maps: "Tugu Pahlawan Surabaya" },
    { id: "suramadu", group: "landmark", name: "Suramadu Bridge", tag: "Must-visit landmark", image: "assets/img/ph-suramadu.jpg",
      text: "Stretching about 5.4 kilometres across the Madura Strait, this landmark bridge connects Surabaya with Madura Island and offers expansive coastal views.",
      facts: [{ label: "Length", value: "About 5.4 km" }, { label: "Connects", value: "Surabaya – Madura" }], maps: "Suramadu Bridge" },
    { id: "monkasel", group: "landmark", name: "Submarine Monument (Monkasel)", tag: "Must-visit landmark", image: "assets/img/ph-monkasel.jpg",
      text: "A decommissioned Indonesian Navy submarine displayed in the heart of the city, offering visitors a glimpse into the country's naval history.",
      facts: [{ label: "What", value: "Decommissioned navy submarine" }, { label: "Where", value: "City centre" }], maps: "Monumen Kapal Selam Surabaya" },
    { id: "bromo", group: "beyond", name: "Mount Bromo", tag: "Beyond Surabaya", image: "assets/img/ph-bromo.jpg",
      text: "For those with additional time, a trip to Mount Bromo is one of the region's most memorable experiences.\n\nPart of Bromo Tengger Semeru National Park, Mount Bromo is a spectacular active volcano standing about 2,329 metres above sea level. Its dramatic landscape of volcanic craters, vast sand plains and surrounding mountain ranges makes it one of Indonesia's most iconic natural attractions.",
      facts: [{ label: "Height", value: "About 2,329 m" }, { label: "Park", value: "Bromo Tengger Semeru" }],
      experiences: [
        { title: "Sunrise at Penanjakan", text: "Panoramic views of Mount Bromo and the surrounding volcanic landscape." },
        { title: "4WD jeep adventure", text: "Cross the vast Sea of Sand towards the foot of the volcano." },
        { title: "Bromo crater", text: "Walk up to the crater rim for a closer look at this active volcano." }
      ], maps: "Mount Bromo" },
    { id: "soiree", group: "evening", name: "Soirée Rooftop Bar", tag: "Day 0 · Welcome dinner", venue: "soiree", image: "assets/img/ph-soiree.jpg",
      text: "Perched at Four Points by Sheraton Surabaya, Pakuwon Indah, Soirée Rooftop Bar offers one of the most impressive vantage points in West Surabaya.\n\nSet high above the city, it provides sweeping panoramic views of the surrounding skyline, creating a striking backdrop for evening drinks and relaxed conversations.\n\nGuests can enjoy a refined selection of cocktails, mocktails, and light bites while taking in the vibrant city atmosphere, with live music or DJ performances adding to the experience.",
      facts: [{ label: "Where", value: "Four Points by Sheraton, Pakuwon Indah" }, { label: "When", value: "Mon 25 Jan · 18:00" }] },
    { id: "regentstraat", group: "evening", name: "10 Regentstraat", tag: "Day 1 · Off-site dinner", venue: "regentstraat", image: "assets/img/ph-regentstraat.jpg",
      text: "An evening of dining, heritage and connection.\n\nLocated in Surabaya's historic Kota Lama district, 10 Regentstraat is set within a restored colonial-era building that once housed a school before serving as a post office. The restaurant combines the building's heritage character with a contemporary dining experience, featuring a menu inspired by Indonesian and Dutch culinary traditions.\n\nIts distinctive setting and menu offer guests a taste of Surabaya's rich cultural heritage.",
      facts: [{ label: "Where", value: "Kota Lama, Surabaya" }, { label: "When", value: "Tue 26 Jan · 18:55" }] },
    { id: "puratherm", group: "visit", name: "Puratherm Factory Visit", tag: "Day 2 · Site visit", venue: "puratherm", image: "assets/img/ph-puratherm.jpg",
      text: "A closer look at heated tobacco manufacturing.\n\nPT Puratherm Technology Indonesia, a Filtrona joint venture in Sidoarjo, East Java, manufactures Heated Tobacco Products (HTPs). With an annual capacity of about 596 million sticks, the facility produces flavour, capsule and paper bridge HTP variants, and continues to expand its capabilities through innovation and technology.\n\nCapsules Hub: our dedicated centre for flavour capsule development brings together in-house flavour expertise and purpose-built encapsulation capabilities. Designed for rapid prototyping, flavour matching and formulation refinement, the Hub enables shorter development cycles, greater flexibility and closer technical collaboration, from flavour concept to capsule prototype. It currently runs one capsule production line with an installed capacity of 200 kg per day.",
      facts: [{ label: "Where", value: "Sidoarjo, East Java" }, { label: "Capacity", value: "≈ 596 million HTP sticks a year" }],
      highlights: ["An overview of Filtrona's Surabaya operations", "Insights into specialty filter manufacturing processes", "A closer look at product development and innovation", "An opportunity to connect with the local team"],
      gallery: [["assets/img/ph-puratherm.jpg", "PT Puratherm Technology Indonesia"], ["assets/img/ph-capsule-hub.jpg", "Capsules Hub"]] }
  ],

  /* ---------------- Venues used in the agenda ---------------- */
  venues: {
    westin:       { name: "The Westin Surabaya", floor: "", building: "hotel", note: "Conference hotel · room to be confirmed", maps: "The Westin Surabaya" },
    soiree:       { name: "Soirée Rooftop Bar", floor: "", building: "offsite", note: "Four Points by Sheraton Surabaya, Pakuwon Indah", place: "soiree", maps: "Four Points by Sheraton Surabaya Pakuwon Indah" },
    regentstraat: { name: "10 Regentstraat", floor: "", building: "offsite", note: "Kota Lama district, Surabaya", place: "regentstraat", maps: "10 Regentstraat Surabaya" },
    puratherm:    { name: "Puratherm", floor: "", building: "offsite", note: "PT Puratherm Technology Indonesia, Sidoarjo", place: "puratherm" },
    coach:        { name: "Coach transfer", floor: "", building: "offsite", note: "Meet at the hotel" },
    gala:         { name: "Gala venue", floor: "", building: "offsite", note: "Venue to be confirmed" }
  },

  /* ---------------- Agenda (booklet p.11–13) ---------------- */
  days: [
    {
      id: "d0", label: "Day 0", date: "2027-01-25", weekday: "Mon", day: "25", month: "Jan",
      title: "Arrivals",
      highlight: "Arrivals and welcome dinner at Soirée Rooftop Bar",
      dress: [{ when: "Welcome dinner", what: "Smart casual" }],
      sessions: [
        { start: "14:00", dur: 240, title: "Arrivals, registration & freshen up", who: [], venue: "westin", type: "logistics", desc: "Check in and collect your welcome pack." },
        { start: "18:00", dur: 180, title: "Welcome dinner", who: ["Zsofia Balatoni"], venue: "soiree", type: "social", format: "Seated dinner", dressNote: "Smart casual", desc: "Reconnect across sites and functions." }
      ]
    },
    {
      id: "d1", label: "Day 1", date: "2027-01-26", weekday: "Tue", day: "26", month: "Jan",
      title: "Strategy & functional priorities",
      highlight: "2027 strategy, budget and regional priorities · Philip Hertz · Dinner at 10 Regentstraat",
      dress: [{ when: "Conference", what: "Business professional (no jeans, no T-shirts)" }, { when: "Off-site dinner", what: "Smart casual" }],
      sessions: [
        { start: "07:30", dur: 90,  title: "Breakfast", who: [], venue: "westin", type: "meal" },
        { start: "09:00", dur: 5,   title: "Safety brief", who: ["Hotel staff"], venue: "westin", type: "logistics" },
        { start: "09:05", dur: 10,  title: "Welcome to Surabaya + how this week works", who: ["Zsofia Balatoni", "Pupung Purnaman"], venue: "westin", type: "talk", desc: "Set expectations for the week, with a short introduction to a few Bahasa Indonesia phrases." },
        { start: "09:15", dur: 20,  title: "CEO opening: 173 years of history, 100 years of innovation", who: ["Robert Pye"], venue: "westin", type: "talk", desc: "Frame the centennial as an argument about the future." },
        { start: "09:35", dur: 5,   title: "2026: Year in Review", sub: "Video “Filtrona in 2026 – A Year of Transformation”", who: ["Zsofia Balatoni"], venue: "westin", type: "talk", format: "Video", desc: "Showcase 2026 achievements and transformation progress, setting context for the 2027 agenda." },
        { start: "09:40", dur: 20,  title: "Filtrona from the shareholder perspective", who: ["Jens Knöll"], venue: "westin", type: "talk", desc: "The owner’s view of the next phase." },
        { start: "10:00", dur: 30,  title: "2027 Budget", who: ["Lee Lai See", "Andrey Gutnikov"], venue: "westin", type: "talk", desc: "Align leaders on the 2027 financial plan, key assumptions and delivery priorities." },
        { start: "10:30", dur: 20,  title: "Coffee break", who: [], venue: "westin", type: "break" },
        { start: "10:50", dur: 30,  title: "Winning 2027: Regional Priorities for High-Velocity Growth: Asia", who: ["Sandy Chew", "Pitak Thongyou"], venue: "westin", type: "talk", desc: "Clarify Asia’s 2027 growth priorities, market opportunities and critical execution choices." },
        { start: "11:20", dur: 20,  title: "Asia: Q&A", who: ["Sandy Chew", "Pitak Thongyou"], venue: "westin", type: "panel" },
        { start: "11:40", dur: 30,  title: "Winning 2027: Regional Priorities for High-Velocity Growth: AMERS + EMEA", who: ["Kerim Oner", "Sergio Martinez Serrano"], venue: "westin", type: "talk", desc: "Clarify AMERS and EMEA 2027 growth priorities, market opportunities and critical execution choices." },
        { start: "12:10", dur: 20,  title: "AMERS / EMEA: Q&A", who: ["Kerim Oner", "Sergio Martinez Serrano"], venue: "westin", type: "panel" },
        { start: "12:30", dur: 60,  title: "Lunch", who: [], venue: "westin", type: "meal" },
        { start: "13:30", dur: 10,  title: "Business transformation for the future", sub: "Karn Kochhar as panel lead", who: ["Karn Kochhar"], venue: "westin", type: "panel", desc: "Establish the case for transformation and connect it to growth, customer and operating outcomes." },
        { start: "13:40", dur: 100, title: "Building the Future: Strategic Priorities for Transformation", who: ["Roxana Nitu", "Mable Zhu", "Jennifer", "Lee Lai See", "Maaran Nadarajah", "Yvonne Koh"], venue: "westin", type: "panel", desc: "Align on cross-pillar transformation priorities, required capabilities and cross-functional support." },
        { start: "15:20", dur: 20,  title: "Q&A: Transformation", sub: "With all panellists above", who: ["Karn Kochhar", "Roxana Nitu", "Mable Zhu", "Jennifer", "Lee Lai See", "Maaran Nadarajah", "Yvonne Koh"], venue: "westin", type: "panel" },
        { start: "15:40", dur: 25,  title: "Coffee break", who: [], venue: "westin", type: "break" },
        { start: "16:05", dur: 30,  title: "Philip Hertz: Legacy of generations", who: ["Philip Hertz"], venue: "westin", type: "talk", keynote: true },
        { start: "16:35", dur: 25,  title: "Fireside chat with Philip Hertz", who: ["Philip Hertz", "Zsofia Balatoni"], venue: "westin", type: "panel", format: "Moderated fireside" },
        { start: "17:00", dur: 10,  title: "Closing Day 1: instructions for dinner + Day 2", who: ["Zsofia Balatoni"], venue: "westin", type: "talk" },
        { start: "17:10", dur: 45,  title: "Own time", who: [], venue: "westin", type: "break" },
        { start: "17:55", dur: 60,  title: "Transfer to restaurant", who: [], venue: "coach", type: "logistics" },
        { start: "18:55", dur: 150, title: "Dinner at 10 Regentstraat", who: [], venue: "regentstraat", type: "social", format: "Seated dinner", dressNote: "Smart casual", desc: "Strengthen cross-functional relationships through informal networking and a shared experience." },
        { start: "21:25", dur: 45,  title: "Transfer to hotel", who: [], venue: "coach", type: "logistics" }
      ]
    },
    {
      id: "d2", label: "Day 2", date: "2027-01-27", weekday: "Wed", day: "27", month: "Jan",
      title: "External day, site visit & gala",
      highlight: "Taimur Baig keynote · Puratherm factory visit · Gala dinner & awards",
      dress: [{ when: "Conference", what: "Business professional (no jeans, no T-shirts)" }, { when: "Gala dinner", what: "Batik" }],
      sessions: [
        { start: "07:30", dur: 90,  title: "Breakfast", who: [], venue: "westin", type: "meal" },
        { start: "09:00", dur: 10,  title: "Video recap of Day 1 + welcome to guests", who: ["Zsofia Balatoni"], venue: "westin", type: "talk", format: "Video" },
        { start: "09:10", dur: 90,  title: "Global Macro Economics Forecast 2027–2035", sub: "US, China, India, Indonesia + GWS", who: ["Taimur Baig"], org: "DBS", venue: "westin", type: "talk", keynote: true, format: "Keynote + Q&A", desc: "Build a shared view of the 2027–2035 macro outlook and its implications for markets and strategy." },
        { start: "10:40", dur: 25,  title: "Coffee break", who: [], venue: "westin", type: "break" },
        { start: "11:05", dur: 40,  title: "PMI: Lessons from the introduction of HTP in Indonesia", who: ["PMI Indonesia"], org: "PMI", venue: "westin", type: "talk", keynote: true, desc: "Extract practical lessons from Indonesia’s HTP introduction to inform future market and customer plans." },
        { start: "11:45", dur: 15,  title: "Group photo", who: [], venue: "westin", type: "logistics" },
        { start: "12:00", dur: 60,  title: "Lunch", who: [], venue: "westin", type: "meal" },
        { start: "13:00", dur: 15,  title: "Coach boarding", who: ["Doreen Chua"], venue: "coach", type: "logistics" },
        { start: "13:15", dur: 45,  title: "Transfer to Puratherm", who: [], venue: "coach", type: "logistics" },
        { start: "14:00", dur: 15,  title: "Site welcome, safety & PPE", who: ["Pupung Purnaman"], venue: "puratherm", type: "offsite" },
        { start: "14:15", dur: 120, title: "Puratherm Factory Visit", sub: "Including a coffee break at the site", who: ["Site team"], venue: "puratherm", type: "offsite",
          notes: [
            { time: "Overview", text: "Filtrona's Surabaya operations" },
            { time: "Process", text: "Specialty filter manufacturing" },
            { time: "Innovation", text: "Product development and the Capsules Hub" },
            { time: "People", text: "Connect with the local team" }
          ] },
        { start: "16:15", dur: 15,  title: "Coach boarding", who: ["Doreen Chua"], venue: "coach", type: "logistics" },
        { start: "16:30", dur: 45,  title: "Transfer to hotel", who: [], venue: "coach", type: "logistics" },
        { start: "17:15", dur: 75,  title: "Own time before the gala", who: [], venue: "westin", type: "break" },
        { start: "18:30", dur: 180, title: "Gala Dinner & Awards", sub: "“Roots and Reinvention” (theme to be confirmed)", who: ["Zsofia Balatoni", "Yvonne Koh"], venue: "gala", type: "social", tbc: true, dressNote: "Batik", format: "Cocktail reception, seated dinner and ceremony", desc: "Celebrate the centennial, recognise contribution and reinforce pride, belonging and future ambition." }
      ]
    },
    {
      id: "d3", label: "Day 3", date: "2027-01-28", weekday: "Thu", day: "28", month: "Jan",
      title: "Future outlook & commitments",
      highlight: "The next consumers · Future of work · The Next 100 Days · Conference close",
      dress: [{ when: "Conference", what: "Business professional (no jeans, no T-shirts)" }],
      sessions: [
        { start: "07:30", dur: 90,  title: "Breakfast", who: [], venue: "westin", type: "meal" },
        { start: "09:00", dur: 10,  title: "Video recap of Day 2", who: ["Zsofia Balatoni"], venue: "westin", type: "talk", format: "Video", desc: "Recap Day 2’s key moments and reconnect to the conference narrative." },
        { start: "09:10", dur: 60,  title: "The next consumers: market trends and insights", sub: "HTP / NGP trends", who: ["Roxana Nitu", "Hanna Gaminde", "Maaran Nadarajah"], venue: "westin", type: "talk", desc: "Build a shared understanding of emerging consumer needs and the implications for future growth." },
        { start: "10:10", dur: 40,  title: "Future of work: digitalisation for increased collaboration", who: ["Jennifer", "Irene"], venue: "westin", type: "talk", tbc: true, format: "Working session with live examples", desc: "Demonstrate how digital tools and new ways of working can increase collaboration and productivity." },
        { start: "10:50", dur: 20,  title: "Coffee break", who: [], venue: "westin", type: "break" },
        { start: "11:10", dur: 10,  title: "Future Newspaper readout", who: ["Zsofia Balatoni"], venue: "westin", type: "talk", desc: "What had to be true between 2027 and 2032 for that headline to happen?" },
        { start: "11:20", dur: 20,  title: "The Next 100 Days", who: ["Zsofia Balatoni"], venue: "westin", type: "talk", format: "Individual commitment + table share", desc: "Every attendee commits to one decision, published internally and reviewed at six months." },
        { start: "11:40", dur: 50,  title: "Commitments from the teams and how they will support growth", sub: "Selected participants, including some of the FCs", who: ["Svetlana Zhukova", "Willy Kwanda"], venue: "westin", type: "panel", desc: "Translate strategic priorities into visible team commitments and clarify how each team will support growth." },
        { start: "12:30", dur: 10,  title: "Conference close", who: ["Robert Pye"], venue: "westin", type: "talk", desc: "Synthesise the conference messages, confirm next steps and close with shared direction." },
        { start: "12:40", dur: 5,   title: "Video: “Future of Filtrona in 1 word”", who: ["Zsofia Balatoni"], venue: "westin", type: "talk", format: "Video", desc: "A concise, collective expression of confidence in Filtrona’s future." },
        { start: "12:45", dur: 60,  title: "Lunch", who: [], venue: "westin", type: "meal" }
      ]
    }
  ],

  /* ---------------- External speakers (booklet p.10) ----------------
     aliases: names used in the agenda that should link to this profile */
  speakers: [
    {
      id: "philip", name: "Philip Hertz", role: "Managing Director", org: "Hertz Flavors GmbH & Co. KG",
      photo: "assets/img/sp-philip.jpg", aliases: ["Philip Hertz", "Philip", "Hertz"],
      bio: ["Biography to follow."]
    },
    {
      id: "taimur", name: "Taimur Baig", honorific: "Dr.", role: "Managing Director & Chief Economist", org: "DBS",
      photo: "assets/img/sp-taimur.jpg", aliases: ["Taimur Baig", "Taimur"],
      bio: [
        "Dr. Taimur Baig leads global economics and macro strategy at DBS Group Research. With experience at the Monetary Authority of Singapore, Deutsche Bank and the IMF, he offers valuable insights on monetary policy and digital currency."
      ]
    },
    {
      id: "pmi", name: "PMI Indonesia", label: "Guest speaker", role: "Managing Director (name to be confirmed)", org: "PMI",
      photo: "", aliases: ["PMI Indonesia", "PMI"],
      bio: ["Speaker details to follow."]
    },
    {
      id: "zsofia", name: "Zsofia Balatoni", label: "Moderator", role: "Chief Strategy Officer (CSO) & Co-Founder", org: "Rothman & Roman",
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

  /* ---------------- Useful information (booklet p.14) ---------------- */
  emergency: [
    { label: "Command centre", number: "112" },
    { label: "Police", number: "110" },
    { label: "Fire department", number: "113" },
    { label: "Emergency ambulance", number: "118" }
  ]
};
