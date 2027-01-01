import papikondalu from "@/assets/papikondalu.jpg";
import araku from "@/assets/araku.jpg";
import lambasingi from "@/assets/lambasingi.jpg";
import talakona from "@/assets/talakona.jpg";
import kailasakona from "@/assets/kailasakona.jpg";
import pulicat from "@/assets/pulicat.jpg";
import borra from "@/assets/borra.jpg";
import lepakshi from "@/assets/lepakshi.jpg";
import ahobilam from "@/assets/ahobilam.jpg";
import type { Place } from "./districts";

const TEMPLE_IMG =
  "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=75";
const HERITAGE_IMG =
  "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=75";
const FORT_IMG =
  "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=75";
const NATURE_IMG =
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=75";
const COAST_IMG =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=75";
const HILLS_IMG =
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=75";

export const ADDITIONAL_PLACES: Place[] = [
  // Visakhapatnam (vizag)
  {
    id: "vizag-simhachalam",
    districtId: "vizag",
    name: "Simhachalam Varaha Narasimha Temple",
    shortDescription:
      "11th-century hilltop temple where the deity remains covered in sandalwood paste year-round.",
    description:
      "Built by the Eastern Ganga dynasty in the Kalinga–Chola architectural style, Sri Varaha Lakshmi Narasimha Temple sits atop the Simhachalam hill. Inscriptions record grants from Krishnadevaraya and the Gajapati kings. The deity is revealed in its true form (Nijaroopa Darshan) only once a year on Akshaya Tritiya.",
    image: TEMPLE_IMG,
    tags: ["temple", "heritage", "kalinga"],
    category: "temples",
    isHidden: false,
    rating: 4.8,
    latitude: 17.7664,
    longitude: 83.2504,
  },
  {
    id: "vizag-kailasagiri",
    districtId: "vizag",
    name: "Kailasagiri Hilltop Park",
    shortDescription:
      "Panoramic coastal ridge overlooking the Bay of Bengal and Visakhapatnam harbour.",
    description:
      "Rising above the shoreline of Visakhapatnam, Kailasagiri offers sweeping views of the sea, city skyline, and Eastern Ghats foothills, crowned by towering sculptures of Shiva and Parvati.",
    image: HILLS_IMG,
    tags: ["hills", "viewpoint", "coast"],
    category: "hills",
    isHidden: false,
    rating: 4.6,
    latitude: 17.7492,
    longitude: 83.3423,
  },
  {
    id: "vizag-thotlakonda",
    districtId: "vizag",
    name: "Thotlakonda Buddhist Complex",
    shortDescription:
      "2,000-year-old hilltop Hinayana Buddhist monastery ruins overlooking the sea.",
    description:
      "Dating back to the 2nd century BCE–2nd century CE, Thotlakonda was once a thriving Buddhist center along ancient maritime trade routes. Excavations unearthed stupas, chaityagrihas, rock-cut cisterns, and Roman coins linking coastal Andhra to early global trade.",
    image: HERITAGE_IMG,
    tags: ["buddhist", "heritage", "offbeat"],
    category: "heritage",
    isHidden: true,
    rating: 4.6,
    latitude: 17.8235,
    longitude: 83.4091,
  },
  {
    id: "vizag-erra-matti-dibbalu",
    districtId: "vizag",
    name: "Erra Matti Dibbalu (Red Sand Dunes)",
    shortDescription:
      "Rare 12,000-year-old coastal red sand canyon formations protected as a geo-heritage site.",
    description:
      "One of only a few such geological formations in South Asia, these wind- and rain-sculpted red sand dunes between Visakhapatnam and Bheemunipatnam reveal millennia of sea-level shifts and coastal evolution.",
    image: NATURE_IMG,
    tags: ["geology", "offbeat", "nature"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.7,
    latitude: 17.8617,
    longitude: 83.4282,
  },

  // Kakinada (kakinada)
  {
    id: "kakinada-draksharamam",
    districtId: "kakinada",
    name: "Draksharamam Bhimeswara Temple",
    shortDescription:
      "One of the five sacred Pancharama Kshetras, built under the Eastern Chalukyas.",
    description:
      "Founded in the 9th–10th centuries by the Eastern Chalukya rulers, Draksharamam houses a towering 14-foot crystal Shiva lingam spanning two floors. It is one of Andhra Pradesh's most important Shaiva heritage monuments.",
    image: TEMPLE_IMG,
    tags: ["pancharama", "temple", "chalukya"],
    category: "temples",
    isHidden: false,
    rating: 4.8,
    latitude: 16.7918,
    longitude: 82.0672,
  },
  {
    id: "kakinada-coringa",
    districtId: "kakinada",
    name: "Coringa Wildlife Sanctuary",
    shortDescription:
      "India's second-largest mangrove forest stretching along the Godavari estuary.",
    description:
      "Home to over 120 bird species, estuarine crocodiles, and Olive Ridley nesting grounds along the coast, Coringa offers elevated wooden boardwalks winding through dense tidal mangroves.",
    image: NATURE_IMG,
    tags: ["mangroves", "wildlife", "eco-tourism"],
    category: "nature",
    isHidden: false,
    rating: 4.6,
    latitude: 16.8276,
    longitude: 82.2631,
  },
  {
    id: "kakinada-pithapuram",
    districtId: "kakinada",
    name: "Kukkuteswara Swamy Temple, Pithapuram",
    shortDescription:
      "Ancient Shakti Peetha & Datta Kshetra steeped in medieval Telugu literary history.",
    description:
      "Known as Pada Gaya in classical texts, Pithapuram is a revered pilgrimage center with deep ties to the Eastern Chalukyas and the birth of the medieval scholar Sri Pada Sri Vallabha.",
    image: HERITAGE_IMG,
    tags: ["shakti peetha", "heritage", "offbeat"],
    category: "temples",
    isHidden: true,
    rating: 4.7,
    latitude: 17.1167,
    longitude: 82.25,
  },

  // Bapatla (bapatla)
  {
    id: "bapatla-motupalli",
    districtId: "bapatla",
    name: "Motupalli Ancient Port Ruins",
    shortDescription: "Forgotten Kakatiya maritime port visited by Marco Polo in the 13th century.",
    description:
      "Once the thriving seaport of the Kakatiya empire, Motupalli is famous for Ganapati Deva's Abhaya Sasanam (charter of safety for sea merchants). Today, quiet dunes and ancient bronze-find sites mark this extraordinary coastal history.",
    image: HERITAGE_IMG,
    tags: ["kakatiya", "port", "offbeat"],
    category: "heritage",
    isHidden: true,
    rating: 4.5,
    latitude: 15.7448,
    longitude: 80.2896,
  },
  {
    id: "bapatla-vodarevu-estuary",
    districtId: "bapatla",
    name: "Vodarevu Coastal Dunes & Shore",
    shortDescription: "Calm, uncrowded stretch of shoreline near historic Chirala.",
    description:
      "Located just off Bapatla's coastal belt, this serene shore attracts travellers looking for quiet sunrises, casuarina groves, and coastal birdlife away from busy city beaches.",
    image: COAST_IMG,
    tags: ["beach", "offbeat", "sunrise"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.4,
    latitude: 15.7924,
    longitude: 80.4227,
  },

  // East Godavari (east-godavari)
  {
    id: "eg-papikondalu",
    districtId: "east-godavari",
    name: "Papikondalu (Papi Hills)",
    shortDescription:
      "Emerald hill range where the mighty Godavari narrows into a dramatic river gorge.",
    description:
      "Known historically as Papidammakondalu, this river valley winds through the Eastern Ghats and forms the natural gateway to deep tribal landscapes along the Godavari basin.",
    image: papikondalu,
    tags: ["river", "hills", "nature"],
    category: "nature",
    isHidden: false,
    rating: 4.8,
    latitude: 17.4609,
    longitude: 81.4712,
  },
  {
    id: "eg-kotilingeswara",
    districtId: "east-godavari",
    name: "Kotilingeswara Temple, Rajahmundry",
    shortDescription:
      "Historic riverbank Shiva shrine on the Godavari associated with the Pushkaralu.",
    description:
      "Situated on the sacred banks of the Godavari in Rajahmundry — the cultural capital founded under Rajaraja Narendra — this temple complex hosts the grand Godavari Pushkaralu pilgrimage once every 12 years.",
    image: TEMPLE_IMG,
    tags: ["temple", "riverfront", "heritage"],
    category: "temples",
    isHidden: false,
    rating: 4.7,
    latitude: 17.0072,
    longitude: 81.7717,
  },
  {
    id: "eg-korukonda",
    districtId: "east-godavari",
    name: "Korukonda Lakshmi Narasimha Temple",
    shortDescription:
      "14th-century hilltop shrine carved into granite boulders north of Rajahmundry.",
    description:
      "Overlooking lush paddy plains, Korukonda's twin-shrine Narasimha complex was patronized by the Reddi kings and features over 600 rock-cut steps leading to serene hilltop views.",
    image: TEMPLE_IMG,
    tags: ["temple", "hilltop", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.6,
    latitude: 17.1753,
    longitude: 81.8323,
  },

  // West Godavari (west-godavari)
  {
    id: "wg-somarama",
    districtId: "west-godavari",
    name: "Somarama Temple, Bhimavaram",
    shortDescription: "Pancharama Shiva shrine whose lingam changes color with the lunar cycle.",
    description:
      "Built by the Eastern Chalukyas in the 9th century, Gunupudi Somarama is one of the five sacred Pancharama temples of Andhra Pradesh. Local tradition holds the lingam turns white on full-moon days and darkens on new-moon nights.",
    image: TEMPLE_IMG,
    tags: ["pancharama", "temple", "heritage"],
    category: "temples",
    isHidden: false,
    rating: 4.7,
    latitude: 16.5356,
    longitude: 81.5313,
  },
  {
    id: "wg-ksheerarama",
    districtId: "west-godavari",
    name: "Ksheerarama Temple, Palakollu",
    shortDescription:
      "Home to one of the tallest temple gopurams in Andhra Pradesh (120 ft, nine tiers).",
    description:
      "Another gem of the Pancharama circuit, Ksheerarama dates back to the Chalukya period and later expanded under the Reddi and Vijayanagara dynasties, crowned by its iconic sky-high gopuram.",
    image: TEMPLE_IMG,
    tags: ["pancharama", "architecture", "offbeat"],
    category: "heritage",
    isHidden: true,
    rating: 4.7,
    latitude: 16.5171,
    longitude: 81.7279,
  },
  {
    id: "wg-perupalem",
    districtId: "west-godavari",
    name: "Perupalem Beach",
    shortDescription: "Quiet delta coastline framed by coconut palms and gentle Bay waves.",
    description:
      "Less crowded than Andhra's major city beaches, Perupalem is an underrated coastal escape near Narasapuram with wide golden sands and peaceful sunset views.",
    image: COAST_IMG,
    tags: ["beach", "offbeat", "coast"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.4,
    latitude: 16.3894,
    longitude: 81.6134,
  },

  // Konaseema (konaseema)
  {
    id: "konaseema-antarvedi",
    districtId: "konaseema",
    name: "Antarvedi Lakshmi Narasimha Temple",
    shortDescription:
      "Sacred confluence shrine where the Godavari meets the Bay of Bengal (Sapta Sagara).",
    description:
      "Rebuilt in the 15th–16th centuries by the Pallava–Vijayanagara patrons, Antarvedi marks the dramatic meeting point of the Vasishta Godavari river and the Bay of Bengal, surrounded by quiet delta lagoons and a 19th-century lighthouse.",
    image: TEMPLE_IMG,
    tags: ["temple", "confluence", "coast"],
    category: "temples",
    isHidden: false,
    rating: 4.7,
    latitude: 16.3323,
    longitude: 81.7376,
  },
  {
    id: "konaseema-ryali",
    districtId: "konaseema",
    name: "Ryali Jaganmohini Kesava Swamy Temple",
    shortDescription:
      "Unique single-stone sculpture depicting Vishnu in front and Mohini from behind.",
    description:
      "Carved from a single block of black salagrama stone, this rare 11th-century Chola-era idol in the heart of Konaseema is considered an extraordinary masterpiece of South Indian temple sculpture.",
    image: HERITAGE_IMG,
    tags: ["sculpture", "chola", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.8,
    latitude: 16.7165,
    longitude: 81.8398,
  },
  {
    id: "konaseema-dindi",
    districtId: "konaseema",
    name: "Dindi Backwaters",
    shortDescription: "Serene palm-fringed Godavari delta canals ideal for quiet boating.",
    description:
      "A peaceful alternative to crowded backwater hubs, Dindi weaves through emerald paddy fields, coconut groves, and sleepy Konaseema villages.",
    image: NATURE_IMG,
    tags: ["backwaters", "nature", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.5,
    latitude: 16.4535,
    longitude: 81.7745,
  },

  // Krishna (krishna)
  {
    id: "krishna-kanaka-durga",
    districtId: "krishna",
    name: "Kanaka Durga Temple, Indrakeeladri",
    shortDescription: "Iconic hilltop Shakti Peetha overlooking the Krishna River and Vijayawada.",
    description:
      "Perched on Indrakeeladri hill above the Krishna River, Kanaka Durga Temple has been revered for centuries as a major Shakti Peetha and cultural symbol of Andhra Pradesh, famously celebrating Dasara atop the glittering hill.",
    image: TEMPLE_IMG,
    tags: ["temple", "shakti peetha", "famous"],
    category: "temples",
    isHidden: false,
    rating: 4.8,
    latitude: 16.5152,
    longitude: 80.6063,
  },
  {
    id: "krishna-ghantasala",
    districtId: "krishna",
    name: "Ghantasala Buddhist Stupa",
    shortDescription: "Ancient Satavahana-era Buddhist mound mentioned by Ptolemy as Kantakossyla.",
    description:
      "Once a prosperous river port linked to Roman Mediterranean trade, Ghantasala preserves ruins of a monumental 2nd-century BCE stupa and a quiet archaeological museum showcasing limestone reliefs.",
    image: HERITAGE_IMG,
    tags: ["buddhist", "archaeology", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.6,
    latitude: 16.1788,
    longitude: 80.9383,
  },
  {
    id: "krishna-hamsaladeevi",
    districtId: "krishna",
    name: "Hamsaladeevi Sangamam",
    shortDescription: "Uncrowded river–sea confluence where the Krishna meets the Bay of Bengal.",
    description:
      "Set beside the centuries-old Venugopala Swamy shrine, Hamsaladeevi offers calm coastal horizons, migratory birds, and tranquil sunsets far from urban crowds.",
    image: COAST_IMG,
    tags: ["confluence", "beach", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.5,
    latitude: 15.9675,
    longitude: 81.1066,
  },

  // Eluru (eluru)
  {
    id: "eluru-guntupalli",
    districtId: "eluru",
    name: "Guntupalli Rock-Cut Buddhist Caves",
    shortDescription: "2,200-year-old rock-cut monastic caves rivaling Ajanta's earliest era.",
    description:
      "Carved into sandstone hills near Kamavarapukota, the Guntupalli complex (3rd century BCE) features a circular chaitya hall shaped like a thatched hut, viharas, and hillside brick stupas hidden amid tranquil greenery.",
    image: HERITAGE_IMG,
    tags: ["buddhist", "caves", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.7,
    latitude: 17.0186,
    longitude: 81.1243,
  },
  {
    id: "eluru-pedavegi",
    districtId: "eluru",
    name: "Pedavegi (Ancient Vengi Capital Ruins)",
    shortDescription:
      "Forgotten capital of the Salankayanas, Vishnukundinas, and Eastern Chalukyas.",
    description:
      "Once one of the greatest political capitals of early medieval South India, Pedavegi today holds quiet mounds, temple plinths, and epigraphic treasures awaiting history lovers.",
    image: HERITAGE_IMG,
    tags: ["capital", "chalukya", "offbeat"],
    category: "heritage",
    isHidden: true,
    rating: 4.5,
    latitude: 16.8091,
    longitude: 81.1197,
  },

  // Parvathipuram Manyam (parvathipuram-manyam)
  {
    id: "manyam-thotapalli",
    districtId: "parvathipuram-manyam",
    name: "Thotapalli Reservoir & Hill Shrine",
    shortDescription: "Scenic river dam framed by Eastern Ghats ridges and tribal settlements.",
    description:
      "Built across the Nagavali river, Thotapalli offers expansive water views backed by misty ridges and quiet temples near the border of Andhra Pradesh and Odisha.",
    image: NATURE_IMG,
    tags: ["dam", "hills", "nature"],
    category: "nature",
    isHidden: false,
    rating: 4.5,
    latitude: 18.7819,
    longitude: 83.4898,
  },
  {
    id: "manyam-kurupam",
    districtId: "parvathipuram-manyam",
    name: "Kurupam Fort & Hill Trails",
    shortDescription: "Remnants of a historic tribal zamindari fort nestled in green hills.",
    description:
      "Once the seat of the Kurupam estate, this offbeat town sits amid forested valleys leading into the Nagavali highlands, rich in local folklore and historic stone gateways.",
    image: FORT_IMG,
    tags: ["fort", "offbeat", "history"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.4,
    latitude: 18.8672,
    longitude: 83.5621,
  },

  // Srikakulam (srikakulam)
  {
    id: "srikakulam-salihundam",
    districtId: "srikakulam",
    name: "Salihundam Buddhist Hill Complex",
    shortDescription: "Hilltop Maha Stupa overlooking the meandering Vamsadhara River.",
    description:
      "Flourishing from the 2nd century BCE to the 12th century CE, Salihundam is one of Andhra's most visually stunning Buddhist sites, featuring wheel-shaped stupa foundations, chaityas, and panoramic river views.",
    image: HERITAGE_IMG,
    tags: ["buddhist", "heritage", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.7,
    latitude: 18.3347,
    longitude: 84.0457,
  },
  {
    id: "srikakulam-kalingapatnam",
    districtId: "srikakulam",
    name: "Kalingapatnam Beach & Lighthouse",
    shortDescription: "Historic ancient Kalinga seaport with a serene river estuary and beach.",
    description:
      "Where the Vamsadhara River empties into the Bay of Bengal, Kalingapatnam was once an influential port of ancient Kalinga. Today it offers a quiet lighthouse, red-sand shore, and tranquil sunsets.",
    image: COAST_IMG,
    tags: ["beach", "lighthouse", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.5,
    latitude: 18.3422,
    longitude: 84.1225,
  },
  {
    id: "srikakulam-telineelapuram",
    districtId: "srikakulam",
    name: "Telineelapuram Bird Sanctuary",
    shortDescription:
      "Quiet village sanctuary where Siberian painted storks and pelicans nest each winter.",
    description:
      "Every winter, thousands of migratory birds travel across continents to roost on the ancient trees of Telineelapuram village, harmoniously protected by local residents.",
    image: NATURE_IMG,
    tags: ["birds", "sanctuary", "offbeat"],
    category: "nature",
    isHidden: true,
    rating: 4.5,
    latitude: 18.5835,
    longitude: 84.2874,
  },

  // Vizianagaram (vizianagaram)
  {
    id: "vzm-pydithalli",
    districtId: "vizianagaram",
    name: "Pydithalli Ammavari Temple",
    shortDescription: "Revered guardian shrine linked to the historic 1757 Battle of Bobbili.",
    description:
      "Deeply woven into Vizianagaram's royal history, Sri Pydithalli Ammavaru is honored during the grand Sirimanu Utsavam, drawing tens of thousands of devotees every autumn.",
    image: TEMPLE_IMG,
    tags: ["temple", "history", "culture"],
    category: "temples",
    isHidden: false,
    rating: 4.6,
    latitude: 18.1119,
    longitude: 83.4094,
  },
  {
    id: "vzm-bobbili",
    districtId: "vizianagaram",
    name: "Bobbili Fort & Battle Memorial",
    shortDescription:
      "Site of the legendary 1757 Battle of Bobbili, celebrated in Telugu folk ballads.",
    description:
      "Known as the 'Home of the Bobbili Veena', Bobbili preserves its royal fort complex and a solemn war memorial commemorating the courage of Raja Ranga Rao and his warriors.",
    image: FORT_IMG,
    tags: ["fort", "history", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.6,
    latitude: 18.5736,
    longitude: 83.3568,
  },

  // Kurnool (kurnool)
  {
    id: "kurnool-konda-reddy",
    districtId: "kurnool",
    name: "Konda Reddy Fort",
    shortDescription:
      "16th-century Vijayanagara stronghold standing in the historic heart of Kurnool.",
    description:
      "Constructed during the reign of Vijayanagara emperor Achyuta Deva Raya, this imposing semicircular bastion remembers Konda Reddy, the last ruler of Kurnool who defended it against the Golconda Sultanate.",
    image: FORT_IMG,
    tags: ["fort", "vijayanagara", "history"],
    category: "heritage",
    isHidden: false,
    rating: 4.5,
    latitude: 15.8337,
    longitude: 78.0468,
  },
  {
    id: "kurnool-oravakallu",
    districtId: "kurnool",
    name: "Oravakallu Rock Garden",
    shortDescription: "Surreal 1,000-acre landscape of ancient sculpted igneous rock formations.",
    description:
      "Carved by wind and rain over millions of years, Oravakallu's dramatic quartzite and silica rock arches surround mirror-like pools and quiet walking paths.",
    image: HILLS_IMG,
    tags: ["geology", "nature", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.6,
    latitude: 15.6946,
    longitude: 78.1282,
  },
  {
    id: "kurnool-yaganti",
    districtId: "kurnool",
    name: "Yaganti Uma Maheswara Temple",
    shortDescription:
      "Famous 15th-century cave temple with a living Nandi statue believed to grow slowly.",
    description:
      "Built by King Harihara Bukka Raya of the Sangama dynasty in the Erramala hills, Yaganti combines Vaishnava sculptural grace with a sacred cave spring (Pushkarini) and natural limestone caverns.",
    image: TEMPLE_IMG,
    tags: ["temple", "caves", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.8,
    latitude: 15.3496,
    longitude: 78.1333,
  },

  // Annamayya (annamayya)
  {
    id: "annamayya-tallapaka",
    districtId: "annamayya",
    name: "Tallapaka (Annamacharya Birthplace)",
    shortDescription: "Birth village of the 15th-century saint-poet who composed 32,000 keertanas.",
    description:
      "Tallapaka honors Sri Tallapaka Annamacharya, the father of Telugu Pada Kavitha who devoted his life to praising Lord Venkateswara of Tirumala. The village preserves heritage shrines and memorial mandapams.",
    image: HERITAGE_IMG,
    tags: ["heritage", "culture", "offbeat"],
    category: "heritage",
    isHidden: false,
    rating: 4.6,
    latitude: 14.2367,
    longitude: 79.1386,
  },
  {
    id: "annamayya-attirala",
    districtId: "annamayya",
    name: "Attirala Parasurama Temple",
    shortDescription:
      "Rare riverfront temple dedicated to Lord Parasurama beside the Cheyyeru River.",
    description:
      "One of the very few temples in South India dedicated to Parasurama, Attirala sits in a serene wooded bend of the Cheyyeru valley tied closely to Puranic legends and early Chola inscriptions.",
    image: TEMPLE_IMG,
    tags: ["temple", "river", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.5,
    latitude: 14.2134,
    longitude: 79.2345,
  },

  // Alluri Sitharama Raju — complete coverage
  {
    id: "asr-padmapuram-gardens",
    districtId: "alluri-sitharama-raju",
    name: "Padmapuram Gardens",
    shortDescription:
      "Historic 26-acre botanical garden established in 1942 in Araku Valley with hanging cottages.",
    description:
      "Originally created during World War II to supply fresh vegetables to soldiers, Padmapuram Gardens is now one of Araku Valley's most cherished heritage landmarks, featuring rare flora, tree-top hanging cottages, and seasonal tethered hot-air balloon views.",
    image: araku,
    tags: ["gardens", "heritage", "araku"],
    category: "nature",
    isHidden: false,
    rating: 4.5,
    latitude: 18.3292,
    longitude: 82.8712,
  },
  {
    id: "asr-sunkarametta-bridge",
    districtId: "alluri-sitharama-raju",
    name: "Sunkarametta Wooden Bridge (Canopy Walk)",
    shortDescription:
      "Elevated Forest Department canopy walk winding above silver oak and valley slopes.",
    description:
      "Located in the scenic Sunkarametta forest belt along the Araku ghat road, this elevated wooden bridge lets visitors walk high above tranquil woodland canopies with sweeping Eastern Ghats vistas.",
    image: lambasingi,
    tags: ["canopy walk", "forest", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.5,
    latitude: 18.2738,
    longitude: 82.9719,
  },
  {
    id: "asr-tajangi-reservoir",
    districtId: "alluri-sitharama-raju",
    name: "Tajangi Reservoir",
    shortDescription:
      "Misty high-altitude reservoir near Lambasingi surrounded by rolling green hills.",
    description:
      "A peaceful winter getaway just a short drive from Lambasingi, Tajangi Reservoir offers calm reflective waters framed by mist-draped Eastern Ghats ridges — open 24 hours and stunning at sunrise.",
    image: lambasingi,
    tags: ["reservoir", "sunrise", "offbeat"],
    category: "nature",
    isHidden: true,
    rating: 4.4,
    latitude: 17.8078,
    longitude: 82.5214,
  },
  {
    id: "asr-sokuleru-vagu",
    districtId: "alluri-sitharama-raju",
    name: "Sokuleru Vagu View Point",
    shortDescription:
      "Quiet river-and-forest ghat overlook along the Maredumilli–Chinturu stretch.",
    description:
      "Tucked deep along the dense forest ghat road in the Maredumilli belt, Sokuleru Vagu offers serene, uncrowded views of winding hill streams cutting through emerald woodland. Open 24 hours (basic nature stop — no shops or restrooms on-site).",
    image: papikondalu,
    tags: ["viewpoint", "forest", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.6,
    latitude: 17.6489,
    longitude: 81.7412,
  },
  {
    id: "asr-samadhi-koyyuru",
    districtId: "alluri-sitharama-raju",
    name: "Alluri Sitarama Raju Samadhi, Koyyuru",
    shortDescription:
      "Historic memorial honoring legendary freedom fighter Alluri Sitarama Raju (Manyam Veerudu).",
    description:
      "Located in Koyyuru where the 1922–1924 Rampa Rebellion leader was martyred, this revered memorial preserves the inspiring history of Alluri Sitarama Raju and the tribal freedom struggle against British colonial rule.",
    image: HERITAGE_IMG,
    tags: ["history", "memorial", "freedom fighter"],
    category: "heritage",
    isHidden: false,
    rating: 4.7,
    latitude: 17.6697,
    longitude: 82.2266,
  },
  {
    id: "asr-kothapalli-waterfalls",
    districtId: "alluri-sitharama-raju",
    name: "Kothapalli Waterfalls",
    shortDescription:
      "Multi-level forest cascade near Lambasingi and G. Madugula (8:30 AM – 5:30 PM).",
    description:
      "Surrounded by rocky Eastern Ghats slopes and lush jungle greenery, Kothapalli Waterfalls drops across multiple natural tiers near G. Madugula — a refreshing offbeat companion to a Lambasingi winter trip.",
    image: talakona,
    tags: ["waterfall", "offbeat", "lambasingi"],
    category: "waterfalls",
    isHidden: true,
    rating: 4.4,
    latitude: 17.9912,
    longitude: 82.5835,
  },
  {
    id: "asr-polluru-waterfalls",
    districtId: "alluri-sitharama-raju",
    name: "Polluru Waterfalls",
    shortDescription: "Secluded forested waterfall escape on the Maredumilli–Donkarayi route.",
    description:
      "Hidden deep within dense Eastern Ghats forest near Donkarayi, Polluru Waterfalls rewards travellers who venture off the main ghat highway with roaring cascades and untouched valley scenery.",
    image: kailasakona,
    tags: ["waterfall", "forest", "offbeat"],
    category: "waterfalls",
    isHidden: true,
    rating: 4.5,
    latitude: 17.8756,
    longitude: 81.7924,
  },
  {
    id: "asr-dharamattam-waterfalls",
    districtId: "alluri-sitharama-raju",
    name: "Dharamattam Waterfalls",
    shortDescription:
      "Tiered rock pools with devotional surroundings in the quiet Eastern Ghats foothills.",
    description:
      "Known for its serene tiered pools and sacred local atmosphere, Dharamattam Waterfalls is an underrated nature stop open 24 hours. Visitors should wear sturdy footwear and take care on sloped rocks.",
    image: talakona,
    tags: ["waterfall", "spiritual", "offbeat"],
    category: "waterfalls",
    isHidden: true,
    rating: 4.4,
    latitude: 17.7852,
    longitude: 82.1268,
  },

  // Anakapalli — complete heritage, temples, lakes, reservoirs, waterfalls & beaches
  {
    id: "anp-nookambika-temple",
    districtId: "anakapalli",
    name: "Nookambika Temple, Anakapalle",
    shortDescription:
      "Revered Shakti shrine and historic spiritual centerpiece of Anakapalli town.",
    description:
      "Deeply rooted in local Telugu tradition, Sri Nookambika Ammavari Temple is the most prominent pilgrimage landmark in Anakapalli. Its grand annual Kotha Amavasya jatara draws lakhs of devotees from across coastal Andhra.",
    image: TEMPLE_IMG,
    tags: ["temple", "shakti", "famous"],
    category: "temples",
    isHidden: false,
    rating: 4.7,
    latitude: 17.6897,
    longitude: 83.0052,
  },
  {
    id: "anp-panchadarla-dharmalingeswara",
    districtId: "anakapalli",
    name: "Sri Dharmalingeswara Temple, Panchadarla",
    shortDescription:
      "Ancient Chalukya-era Shiva temple famous for five perennial natural spring streams.",
    description:
      "Located in Panchadarla, this historic stone temple dates back to the Eastern Chalukya and Chola periods with royal Telugu inscriptions. Five sacred natural streams (pancha-dharalu) flow perennially through the sculpted mandapam courtyard.",
    image: TEMPLE_IMG,
    tags: ["temple", "chalukya", "offbeat"],
    category: "temples",
    isHidden: true,
    rating: 4.6,
    latitude: 17.5427,
    longitude: 82.9278,
  },
  {
    id: "anp-balighattam-brahmalingeswara",
    districtId: "anakapalli",
    name: "Sri Brahmalingeswara Temple, Balighattam",
    shortDescription:
      "Rare west-facing ancient Shiva shrine on the sacred north-flowing Varaha River.",
    description:
      "Revered as a Uttara Vahini pilgrimage site where the Varaha River bends northward, Balighattam's Brahmalingeswara Temple carries rich Puranic legends linking it to Lord Brahma and draws pilgrims especially on Maha Shivaratri.",
    image: TEMPLE_IMG,
    tags: ["temple", "river", "offbeat"],
    category: "temples",
    isHidden: true,
    rating: 4.5,
    latitude: 17.6551,
    longitude: 82.6164,
  },
  {
    id: "anp-upmaka-venkateswara",
    districtId: "anakapalli",
    name: "Sri Venkateswara Swamy Temple, Upmaka",
    shortDescription:
      "Ancient Garudachalam hilltop shrine worshipped as one of North Coastal Andhra's oldest Vaishnava temples.",
    description:
      "Perched on Garudachalam hill near Nakkapalli, Sri Upmaka Venkateswara Swamy Temple is associated with the legend of Garuda and features striking centuries-old hilltop stone architecture with peaceful panoramic views.",
    image: TEMPLE_IMG,
    tags: ["temple", "hilltop", "heritage"],
    category: "temples",
    isHidden: false,
    rating: 4.6,
    latitude: 17.4198,
    longitude: 82.7224,
  },
  {
    id: "anp-vaadrapalli-lake",
    districtId: "anakapalli",
    name: "Vaadrapalli Lake",
    shortDescription:
      "Quiet freshwater lake surrounded by green hills and rural coastal Andhra scenery.",
    description:
      "An uncrowded lakeside escape in Anakapalli district offering tranquil water views, birdwatching moments, and peaceful sunset light away from tourist crowds.",
    image: pulicat,
    tags: ["lake", "nature", "offbeat"],
    category: "nature",
    isHidden: true,
    rating: 4.4,
    latitude: 17.6245,
    longitude: 82.8912,
  },
  {
    id: "anp-bheemavaram-waterfalls",
    districtId: "anakapalli",
    name: "Bheemavaram Waterfalls (Gurugu Bheemavaram)",
    shortDescription:
      "Seasonal forest cascade hidden in the wooded slopes near Gurugu Bheemavaram.",
    description:
      "A lesser-known Eastern Ghats waterfall best experienced during and right after the monsoon, offering cool rock pools and quiet trekking paths surrounded by dense greenery.",
    image: kailasakona,
    tags: ["waterfall", "monsoon", "offbeat"],
    category: "waterfalls",
    isHidden: true,
    rating: 4.4,
    latitude: 17.7112,
    longitude: 82.7521,
  },
  {
    id: "anp-kalyanapu-lova",
    districtId: "anakapalli",
    name: "Kalyanapu Lova Reservoir, Cheemalapadu",
    shortDescription:
      "Scenic hill-ringed reservoir nestled in the lush forested valley of Cheemalapadu.",
    description:
      "Built amid rolling Eastern Ghats foothills, Kalyanapu Lova Reservoir offers expansive turquoise waters framed by tranquil forest hills — an underrated nature viewpoint for morning drives.",
    image: papikondalu,
    tags: ["reservoir", "hills", "offbeat"],
    category: "nature",
    isHidden: true,
    rating: 4.5,
    latitude: 17.7812,
    longitude: 82.5964,
  },
  {
    id: "anp-thandava-reservoir",
    districtId: "anakapalli",
    name: "Thandava Reservoir, Nathavaram",
    shortDescription:
      "Expansive dam reservoir across the Thandava River framed by misty valley ridges.",
    description:
      "Located in Nathavaram mandal along the foothills bordering ASR district, Thandava Reservoir is an impressive scenic expanse known for peaceful dusk reflections and dramatic surrounding hills.",
    image: papikondalu,
    tags: ["reservoir", "dam", "offbeat"],
    category: "nature",
    isHidden: true,
    rating: 4.5,
    latitude: 17.5963,
    longitude: 82.3887,
  },
  {
    id: "anp-thumpala-reservoir",
    districtId: "anakapalli",
    name: "Thumpala Reservoir",
    shortDescription:
      "Peaceful rural reservoir near Tummapala ideal for quiet evening walks and photography.",
    description:
      "A serene local waterbody ringed by green agricultural plains and low hills near Anakapalli, offering calm reflections at sunrise and sunset.",
    image: pulicat,
    tags: ["reservoir", "offbeat", "sunset"],
    category: "nature",
    isHidden: true,
    rating: 4.3,
    latitude: 17.7061,
    longitude: 82.9762,
  },
  {
    id: "anp-seethapalem-cave-beach",
    districtId: "anakapalli",
    name: "Seethapalem Cave Beach",
    shortDescription:
      "Dramatic coastal rock formations and sea caves along a hidden stretch of shoreline.",
    description:
      "One of coastal Andhra's most striking underrated beaches, Seethapalem features eroded rocky cliffs, natural coastal cave arches, and uncrowded golden sands meeting turquoise waves.",
    image: borra,
    tags: ["beach", "caves", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.6,
    latitude: 17.5016,
    longitude: 83.0748,
  },
  {
    id: "anp-pudimadaka-beach",
    districtId: "anakapalli",
    name: "Pudimadaka Beach",
    shortDescription:
      "Quiet crescent coastline framed by rocky outcrops and traditional coastal heritage.",
    description:
      "An uncrowded bay south of Visakhapatnam, Pudimadaka Beach is loved for its wide sandy shore, calm early-morning waves, and untouched fishing-village horizon.",
    image: COAST_IMG,
    tags: ["beach", "coast", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.5,
    latitude: 17.4841,
    longitude: 83.0059,
  },
  {
    id: "anp-tikkavanipalem-beach",
    districtId: "anakapalli",
    name: "Tikkavanipalem Beach",
    shortDescription:
      "Serene, lesser-known coastal beach stretch offering quiet Bay of Bengal sunrises.",
    description:
      "Tucked away along the Anakapalli coast, Tikkavanipalem Beach remains free of heavy tourist crowds — ideal for travellers seeking raw coastal calm and golden dawn skies.",
    image: COAST_IMG,
    tags: ["beach", "sunrise", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.4,
    latitude: 17.5198,
    longitude: 83.0912,
  },

  // Anantapur — complete heritage, temples, lakes & waterfalls
  {
    id: "atp-shilparamam",
    districtId: "anantapur",
    name: "Shilparamam Anantapuramu",
    shortDescription:
      "Cultural arts & crafts village celebrating Rayalaseema heritage and traditional architecture.",
    description:
      "Showcasing the living arts, folk traditions, and craftsmanship of Rayalaseema and Andhra Pradesh, Shilparamam Anantapuramu hosts cultural performances, sculpture displays, and heritage exhibitions.",
    image: HERITAGE_IMG,
    tags: ["culture", "heritage", "crafts"],
    category: "culture",
    isHidden: false,
    rating: 4.4,
    latitude: 14.6612,
    longitude: 77.6015,
  },
  {
    id: "atp-jatayu-theme-park",
    districtId: "anantapur",
    name: "Jataayu Theme Park, Lepakshi",
    shortDescription:
      "Mythological heritage landmark dedicated to Jatayu right beside Lepakshi Temple.",
    description:
      "Situated near the iconic Veerabhadra Temple in Lepakshi (bordering Sri Sathya Sai district), this landmark commemorates the Ramayana legend where the giant bird Jatayu fell after confronting Ravana — famously inspiring the name 'Le Pakshi' (Rise, Bird).",
    image: lepakshi,
    tags: ["heritage", "ramayana", "lepakshi"],
    category: "heritage",
    isHidden: false,
    rating: 4.5,
    latitude: 13.8032,
    longitude: 77.6064,
  },
  {
    id: "atp-penna-ahobilam",
    districtId: "anantapur",
    name: "Penna Ahobilam Lakshmi Narasimha Swamy Temple",
    shortDescription:
      "Revered hilltop temple overlooking the Penna River valley with ancient stone carvings.",
    description:
      "Located near Uravakonda, Sri Lakshmi Narasimha Swamy Temple at Penna Ahobilam is celebrated for its sacred footprint shrine (Padam), serene river valley views, and deep Vijayanagara-era devotional history.",
    image: ahobilam,
    tags: ["temple", "narasimha", "heritage"],
    category: "temples",
    isHidden: false,
    rating: 4.6,
    latitude: 14.8895,
    longitude: 77.3179,
  },
  {
    id: "atp-kasapuram-anjaneya",
    districtId: "anantapur",
    name: "Kasapuram Nettikanti Anjaneya Swamy Temple",
    shortDescription:
      "Famous 15th-century Hanuman pilgrimage shrine near Guntakal with Vijayanagara roots.",
    description:
      "Consecrated by the saint Sri Vyasaraya during the Vijayanagara empire, Kasapuram's Nettikanti Anjaneya Swamy Temple is one of Rayalaseema's most revered Hanuman shrines, drawing pilgrims from across Andhra and Karnataka.",
    image: TEMPLE_IMG,
    tags: ["temple", "vijayanagara", "famous"],
    category: "temples",
    isHidden: false,
    rating: 4.7,
    latitude: 15.1462,
    longitude: 77.3679,
  },
  {
    id: "atp-tadipatri-chintala-venkataramana",
    districtId: "anantapur",
    name: "Chintala Venkataramana Temple, Tadipatri",
    shortDescription:
      "16th-century Vijayanagara masterpiece renowned for intricate black-granite Ramayana carvings.",
    description:
      "Built by Pemmasani Timma Nayudu in the mid-16th century, Chintala Venkataramana Swamy Temple is celebrated by architectural historians for its soaring gopuram, musical pillars, and finely carved episodes from the Ramayana and Bhagavata.",
    image: TEMPLE_IMG,
    tags: ["temple", "vijayanagara", "architecture"],
    category: "heritage",
    isHidden: true,
    rating: 4.7,
    latitude: 14.9094,
    longitude: 78.0067,
  },
  {
    id: "atp-chowdeshwari-old-town",
    districtId: "anantapur",
    name: "Sri Chowdeshwari Temple, Old Town Anantapur",
    shortDescription:
      "Historic guardian shrine in the old quarter of Anantapur rich in local community tradition.",
    description:
      "An enduring spiritual landmark in Old Town Anantapur, Sri Chowdeshwari Devi Temple anchors traditional festivals and reflects centuries of local heritage.",
    image: TEMPLE_IMG,
    tags: ["temple", "heritage", "old town"],
    category: "temples",
    isHidden: true,
    rating: 4.4,
    latitude: 14.6824,
    longitude: 77.6006,
  },
  {
    id: "atp-ananthapuram-cheruvu",
    districtId: "anantapur",
    name: "Ananthapuram Cheruvu",
    shortDescription:
      "Historic irrigation lake originally built under the Vijayanagara rulers that gave the city its name.",
    description:
      "Originally known as Anantasagaram after the wife of Bukka I of Vijayanagara, this historic waterbody sits beside the city and offers quiet evening reflections over Rayalaseema skies.",
    image: pulicat,
    tags: ["lake", "history", "vijayanagara"],
    category: "nature",
    isHidden: true,
    rating: 4.4,
    latitude: 14.6791,
    longitude: 77.5902,
  },
  {
    id: "atp-rapthadu-check-dam",
    districtId: "anantapur",
    name: "Rapthadu Lake Check Dam",
    shortDescription: "Tranquil offbeat check dam and lakeside stretch just south of Anantapur.",
    description:
      "A peaceful nature stop near Rapthadu surrounded by open Rayalaseema hills and seasonal waters, ideal for quiet sunrise or sunset visits.",
    image: pulicat,
    tags: ["lake", "dam", "offbeat"],
    category: "hidden gems",
    isHidden: true,
    rating: 4.3,
    latitude: 14.6025,
    longitude: 77.6194,
  },
  {
    id: "atp-penna-ahobilam-falls",
    districtId: "anantapur",
    name: "Penna Ahobilam Waterfalls",
    shortDescription:
      "Seasonal monsoon cascade nestled in the rocky hills beside Penna Ahobilam Temple.",
    description:
      "Best experienced right after seasonal rains, these rocky waterfalls near the sacred Penna Ahobilam shrine provide a striking green contrast in the arid Rayalaseema landscape.",
    image: kailasakona,
    tags: ["waterfall", "monsoon", "offbeat"],
    category: "waterfalls",
    isHidden: true,
    rating: 4.4,
    latitude: 14.8921,
    longitude: 77.3198,
  },
  {
    id: "atp-aluru-kona-falls",
    districtId: "anantapur",
    name: "Aluru Kona Waterfalls",
    shortDescription: "Hidden hill canyon waterfall and sacred Ranganatha shrine near Tadipatri.",
    description:
      "Tucked deep into a serene rocky gorge near Aluru, Aluru Kona combines a picturesque seasonal cascade with a quiet centuries-old cave temple worshipped by local pilgrims.",
    image: talakona,
    tags: ["waterfall", "canyon", "offbeat"],
    category: "waterfalls",
    isHidden: true,
    rating: 4.5,
    latitude: 14.8726,
    longitude: 77.9694,
  },
];
