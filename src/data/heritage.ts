export interface HeritageItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  hours?: string;
  fee?: string;
  bestTime?: string;
  tip?: string;
}

export interface HeritageCategory {
  id: string;
  label: string;
  blurb: string;
  items: HeritageItem[];
}

export interface HeritageDistrict {
  id: "tirupati" | "kurnool" | "guntur";
  name: string;
  subtitle: string;
  era: string;
  accent: "saffron" | "teal" | "ink";
  intro: string;
  categories: HeritageCategory[];
}

export const DISTRICTS: HeritageDistrict[] = [
  {
    id: "tirupati",
    name: "Tirupati",
    subtitle: "Abode of Lord Venkateswara",
    era: "Pallava • Chola • Vijayanagara",
    accent: "saffron",
    intro:
      "A sacred geography where Seven Hills cradle one of the world's most visited shrines, ringed by Vijayanagara-era forts, monolithic wonders and dense Eastern Ghats forest.",
    categories: [
      {
        id: "architecture",
        label: "Architectural Marvels",
        blurb: "Granite shrines and forts that scripted South Indian history.",
        items: [
          {
            id: "tirumala",
            name: "Sri Venkateswara Temple, Tirumala",
            tagline: "Dravidian gopurams, gold-clad Ananda Nilayam vimana.",
            description:
              "Perched on Venkatadri, the seventh of the Tirumala hills, the temple's earliest references date to the 9th-century Pallavas, with extensive patronage from the Cholas, Pandyas and the Vijayanagara emperors — Krishnadevaraya alone gifted nine gold-plated kalasas. The sanctum's Ananda Nilayam vimana is sheathed in gold, and the dhwajasthambham marks the spiritual axis of the shrine.",
            hours: "Darshan 24x7; Suprabhata Seva 02:30 IST",
            fee: "Free Sarva Darshanam; ₹300 Seeghra; sevas vary",
            bestTime: "Sep–Feb (cool); avoid Brahmotsavam crowds if claustrophobic",
            tip: "Book Seeghra Darshanam slots online weeks in advance through TTD.",
          },
          {
            id: "chandragiri",
            name: "Chandragiri Fort",
            tagline: "Last refuge of the Vijayanagara emperors.",
            description:
              "Built in the 11th century by Yadava rulers and fortified by the Vijayanagara dynasty in the 16th century, Chandragiri became the empire's fourth and final capital. The Raja Mahal and Rani Mahal — fine Indo-Saracenic palaces in lime mortar — host a nightly sound-and-light show narrating Krishnadevaraya's reign.",
            hours: "10:00–18:00, closed Fridays; Show 18:30 (English) / 19:45 (Telugu)",
            fee: "₹25 entry; ₹70 sound-and-light show",
            bestTime: "Oct–Feb evenings",
          },
          {
            id: "govindaraja",
            name: "Sri Govindaraja Swamy Temple",
            tagline: "Towering Chola gopuram in the heart of Tirupati town.",
            description:
              "Consecrated in 1130 CE by Sri Ramanujacharya, this temple's seven-tier rajagopuram dominates the Tirupati skyline. The presiding deity reclines on Adisesha, flanked by shrines to Andal and Parthasarathy.",
            hours: "04:30–21:00",
            fee: "Free; special darshan ₹50",
          },
        ],
      },
      {
        id: "hidden",
        label: "Hidden Gems",
        blurb: "Geological oddities and forest cascades few pilgrims notice.",
        items: [
          {
            id: "silathoranam",
            name: "Silathoranam Natural Arch",
            tagline: "1.5 billion-year-old Proterozoic rock arch.",
            description:
              "A 25 ft × 10 ft natural arch carved by aeolian and aqueous erosion from quartzite of the Cuddapah Supergroup. The Geological Survey of India lists it as one of only three such formations on Earth — alongside the Rainbow Bridge (Utah) and the London Bridge (Australia).",
            hours: "06:00–18:00",
            fee: "Free",
            bestTime: "Combine with Tirumala darshan; early morning",
          },
          {
            id: "talakona",
            name: "Talakona Waterfalls",
            tagline: "Andhra's tallest waterfall, deep inside Sri Venkateswara NP.",
            description:
              "A 270 ft cascade plunging through evergreen forest inside the Sri Venkateswara National Park, mentioned in the Skanda Purana as a Shiva tirtha. The trek passes medicinal herb groves the Yanadi tribes still harvest.",
            hours: "08:00–17:00 (last entry 15:30)",
            fee: "₹50 + ₹200 vehicle",
            bestTime: "Aug–Jan post-monsoon",
            tip: "Wear grippy shoes — the granite steps stay slick year-round.",
          },
          {
            id: "kailasakona",
            name: "Kailasakona Falls",
            tagline: "Perennial spring believed to flow from Shiva's matted hair.",
            description:
              "Unlike monsoon-fed cascades, Kailasakona flows year-round from a Cuddapah-system aquifer with measurably mineral-rich water. Pilgrims bathe before visiting the adjoining Bhargava Tirtham Shiva temple.",
            bestTime: "Year-round; lush Jul–Dec",
            fee: "₹20",
          },
        ],
      },
      {
        id: "culture",
        label: "Travel & Culture",
        blurb: "Festivals, logistics and the rhythms of a pilgrim city.",
        items: [
          {
            id: "brahmotsavam",
            name: "Tirumala Brahmotsavam",
            tagline: "Nine-day temple festival drawing 4 lakh pilgrims daily.",
            description:
              "Inaugurated by Brahma himself per the Sthala Purana, the festival features the deity processed on nine different vahanams — Garuda, Hanumantha, Simha, Kalpavriksha and more. The Garuda Seva on day five is the most coveted darshan in the Hindu calendar.",
            bestTime: "Sep–Oct (Kanya Masam)",
            tip: "Book Tirumala accommodation 90 days ahead via TTD portal.",
          },
          {
            id: "logistics",
            name: "Getting Around Tirupati",
            tagline: "Rail head + Renigunta airport + ghat road buses.",
            description:
              "Tirupati Railway Station connects to Chennai (3 hr), Bengaluru (6 hr) and Hyderabad (12 hr). Renigunta Airport (TIR) handles 40+ daily flights. APSRTC runs free shuttle buses up the 22 km Tirumala ghat road; the alternative is the 3,550-step Alipiri footpath.",
            tip: "The second ghat road is one-way uphill — avoid attempting to descend by car.",
          },
          {
            id: "gangamma",
            name: "Tataiahgunta Gangamma Jatara",
            tagline: "Week-long village goddess festival with vesha rituals.",
            description:
              "Held annually in May, devotees adopt outlandish 'veshams' (disguises) — from royalty to demons — to symbolically meet the goddess. The jatara culminates in a clay-idol procession through Tirupati's old town.",
            bestTime: "May (Vaisakha)",
          },
        ],
      },
    ],
  },
  {
    id: "kurnool",
    name: "Kurnool",
    subtitle: "Gateway of Rayalaseema",
    era: "Satavahana • Vijayanagara • Qutb Shahi",
    accent: "teal",
    intro:
      "Once the first capital of Andhra State, Kurnool layers Deccan sultanate tombs over Vijayanagara forts, beside India's second-longest cave system carved into the Erramala hills.",
    categories: [
      {
        id: "heritage",
        label: "The Heritage Heart",
        blurb: "Forts and tombs from the Vijayanagara–Adil Shahi crossroads.",
        items: [
          {
            id: "konda-reddy",
            name: "Konda Reddy Fort (Kondareddy Buruju)",
            tagline: "Watchtower of the last Vijayanagara feudatory.",
            description:
              "Built in the 12th century and substantially expanded under Krishnadevaraya, this fort is named after Konda Reddy, the last Vijayanagara feudatory imprisoned and executed here by the Adil Shahi forces. Subterranean tunnels reputedly extend 200 km to Alampur — modern surveys confirm at least 1.5 km.",
            hours: "09:00–17:00",
            fee: "Free",
            bestTime: "Oct–Feb; sunset",
          },
          {
            id: "abdul-wahab",
            name: "Tomb of Abdul Wahab Khan",
            tagline: "Indo-Persian octagonal mausoleum, 1618 CE.",
            description:
              "Abdul Wahab Khan, the first Nawab of Kurnool under Ibrahim Adil Shah II, lies in a domed mausoleum showcasing classic Bijapur architecture — pierced jali screens, finialled chajjas and a bulbous central dome flanked by minaret-stubs.",
            hours: "Dawn to dusk",
            fee: "Free",
          },
          {
            id: "pir-sahib",
            name: "Pir Sahib Gumbaz",
            tagline: "12-pillared open-air dargah from the Qutb Shahi era.",
            description:
              "An unusual open mandapa-style dargah with twelve granite pillars supporting a flat slab — a syncretic blend of Hindu kalyana mandapam and Sufi tomb traditions.",
            fee: "Free",
          },
        ],
      },
      {
        id: "geology",
        label: "Geological Wonders",
        blurb: "Karstic caverns and weathered sandstone gardens.",
        items: [
          {
            id: "belum",
            name: "Belum Caves",
            tagline: "India's second-longest cave system — 3,229 m surveyed.",
            description:
              "Formed over tens of millions of years by the Chitravathi river dissolving black limestone of the Narji formation, Belum hosts stalactite halls named Saptasvarala Guha (musical chamber), Patalaganga (an underground stream 150 ft below), and Meditation Hall — used by Jain and Buddhist monks per 4500-year-old shards excavated in 1982.",
            hours: "10:00–17:00",
            fee: "₹65 adults, ₹45 children",
            tip: "Carry a handkerchief — humidity inside hits 85%.",
          },
          {
            id: "oravakallu",
            name: "Oravakallu Rock Garden",
            tagline: "Quartz-veined boulders sculpted by 1.5 billion years of weathering.",
            description:
              "Naturally weathered Cuddapah-era quartz boulders sit beside an artificial lake created by Kurnool district administration in 2010. The rocks bear bizarre profiles — locals point out the 'sleeping lion' and 'elephant head' formations.",
            hours: "10:00–18:00",
            fee: "₹50 + boat ₹100",
          },
          {
            id: "rollapadu",
            name: "Rollapadu Wildlife Sanctuary",
            tagline: "Last stronghold of the Great Indian Bustard in AP.",
            description:
              "614 ha of dryland grassland protecting fewer than 30 surviving Great Indian Bustards, along with lesser floricans, blackbuck and Indian wolf. Visit at dawn with the forest guide.",
            bestTime: "Nov–Feb at sunrise",
            fee: "₹100 + ₹500 vehicle",
          },
        ],
      },
      {
        id: "spiritual",
        label: "Spiritual Retreats",
        blurb: "Cave temples, swayambhu lingams and a Nandi that keeps growing.",
        items: [
          {
            id: "yaganti",
            name: "Sri Yaganti Uma Maheswara Temple",
            tagline: "15th-century Vijayanagara cave shrine with the growing Nandi.",
            description:
              "Built by Harihara Bukka Raya of Vijayanagara, the temple's Nandi is documented by the ASI to grow approximately 1 inch every 20 years — geologists attribute it to expanding silica in the granite. Veda Vyasa is believed to have meditated in the adjoining Agastya cave.",
            hours: "06:00–13:00, 15:00–20:00",
            fee: "Free",
          },
          {
            id: "mahanandi",
            name: "Mahanandi Temple",
            tagline: "10th-century Chalukyan shrine with crystal-clear pushkarini.",
            description:
              "One of the Nava Nandis around the Nallamala hills, Mahanandi's stone tank is fed by perennial springs maintaining 1.5 m visibility year-round. The temple's mukhamandapa shows transitional Chalukya-to-Vijayanagara craft.",
            hours: "05:30–13:30, 16:00–20:30",
            fee: "Free",
            bestTime: "Maha Shivaratri (Feb–Mar)",
          },
          {
            id: "ahobilam",
            name: "Ahobilam (Nava Narasimha Kshetra)",
            tagline: "Nine Narasimha shrines across the Nallamala hills.",
            description:
              "The puranic site of Hiranyakashipu's vadha, Ahobilam features nine separate Narasimha temples — from the easily accessible Diguva Ahobilam to the strenuous Ugra Stambham trek where Narasimha reputedly emerged from a stone pillar.",
            bestTime: "Brahmotsavam in Feb–Mar",
            tip: "Hire a local guide for the Ugra Stambham trek; trail is unmarked.",
          },
        ],
      },
    ],
  },
  {
    id: "guntur",
    name: "Guntur",
    subtitle: "Cradle of Andhra Buddhism",
    era: "Satavahana • Ikshvaku • Vishnukundina",
    accent: "ink",
    intro:
      "Where the Krishna river bends through fertile delta soil, Guntur preserves 2,200-year-old Buddhist stupas, monolithic rock-cut viharas and temple towns still echoing with daily Vedic chants.",
    categories: [
      {
        id: "rockcut",
        label: "Ancient Rock-Cut Marvels",
        blurb: "Monolithic cave architecture from the Vishnukundin dynasty.",
        items: [
          {
            id: "undavalli",
            name: "Undavalli Caves",
            tagline: "4th–5th c. four-storey monolithic rock-cut sanctuary.",
            description:
              "Carved from a single solid sandstone bluff overlooking the Krishna river, the Undavalli Caves were originally a Vishnukundina-era Jain vihara repurposed for Vaishnavite worship. The principal sculpture — a 5 m monolithic Vishnu reclining on Adisesha — sits in the second storey, while the upper levels feature unfinished Trimurti shrines.",
            hours: "09:00–18:00",
            fee: "₹25 Indians, ₹300 foreigners",
            bestTime: "Oct–Feb mornings",
          },
          {
            id: "kondaveedu",
            name: "Kondaveedu Fort",
            tagline: "Reddy dynasty hilltop citadel with 21 surviving structures.",
            description:
              "Founded in 1328 by Prolaya Vema Reddy, the fort sprawls across a 1,700 ft hill with granaries, mosques, temples and the iconic Gopinatha Temple. The 3 km ridge trek rewards visitors with views over the Krishna delta to Vijayawada.",
            hours: "Open access; trek 06:00–17:00",
            fee: "Free",
            tip: "Carry 2L water — no shops past the base of the hill.",
          },
        ],
      },
      {
        id: "buddhist",
        label: "Buddhist Heritage",
        blurb: "Mahachaitya stupas from the dawn of Mahayana iconography.",
        items: [
          {
            id: "amaravathi",
            name: "Amaravathi Stupa (Mahachaitya)",
            tagline: "Satavahana mahachaitya, 3rd c. BCE – 3rd c. CE.",
            description:
              "Once a 95 ft drum-shaped stupa clad in carved limestone slabs, the Amaravathi Mahachaitya rivalled Sanchi in scale and surpassed it in narrative virtuosity. The 'Amaravathi school' of sculpture, with slender elongated figures, profoundly shaped Sri Lankan and Southeast Asian Buddhist art. The on-site museum holds the surviving ayaka pillars and toranas.",
            hours: "Museum 09:00–17:00, closed Fridays",
            fee: "₹25 site; ₹5 museum",
            bestTime: "Combine with Dhanyakataka temple visit",
          },
          {
            id: "bhattiprolu",
            name: "Bhattiprolu Stupa",
            tagline: "3rd c. BCE relic casket — earliest known Telugu Brahmi.",
            description:
              "Excavations here in 1870 uncovered three crystal relic caskets bearing Brahmi inscriptions that paleographers identify as the earliest written Telugu script. The stupa once held bone relics attributed to the Buddha himself.",
            hours: "Dawn to dusk",
            fee: "Free",
          },
          {
            id: "nagarjunakonda",
            name: "Nagarjunakonda (museum island)",
            tagline: "Ikshvaku capital relocated above the Nagarjuna Sagar reservoir.",
            description:
              "When the Nagarjuna Sagar dam submerged the 3rd-century Ikshvaku capital of Vijayapuri in 1960, the ASI dismantled and rebuilt the major monasteries on a hilltop now an island museum, reachable by APTDC ferry.",
            hours: "Ferry 09:30 & 13:30; closed Fridays",
            fee: "₹120 ferry + ₹20 museum",
          },
        ],
      },
      {
        id: "temples",
        label: "Iconic Temple Towns",
        blurb: "Living heritage hubs of the Krishna delta.",
        items: [
          {
            id: "bhavanarayana",
            name: "Bhavanarayana Swami Temple, Ponnur",
            tagline: "Ancient Pancha Bhavanarayana shrine of coastal Andhra.",
            description:
              "One of the five Bhavanarayana kshetras of Andhra (Ponnur, Bapatla, Sarpavaram, Pattisam, Buddhavaram), this temple's mulasthanam dates to the Chola period with significant Reddy-era additions. The annual Brahmotsavam in Phalguna draws devotees from across coastal Andhra.",
            hours: "06:00–12:00, 16:00–20:30",
            fee: "Free",
          },
          {
            id: "pedha-anjaneya",
            name: "Pedha Anjaneya Swami Temple, Ponnur",
            tagline: "24-foot monolithic Hanuman — one of Andhra's tallest.",
            description:
              "The presiding Hanuman is carved from a single 24 ft granite monolith in the abhaya-varada posture, traditionally credited to a 13th-century Vaishnavite acharya. The Hanuman Jayanti festival sees 41-day deeksha vows culminating with abhishekam here.",
            hours: "05:30–12:30, 16:00–21:00",
            fee: "Free; abhisheka ₹250",
            bestTime: "Hanuman Jayanti (May–Jun)",
          },
          {
            id: "mangalagiri",
            name: "Panakala Lakshmi Narasimha Temple, Mangalagiri",
            tagline: "The deity who drinks half the panakam offered.",
            description:
              "Atop Mangalagiri hill, the swayambhu Narasimha is offered jaggery-water (panakam) through a conch — and inexplicably consumes only half, regardless of quantity poured. The hill itself is one of the eight mahakshetras of Vishnu in India.",
            hours: "08:00–15:00",
            fee: "Free; panakam offering ₹50",
          },
        ],
      },
    ],
  },
];
