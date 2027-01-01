import gandikota from "@/assets/gandikota.jpg";
import ahobilam from "@/assets/ahobilam.jpg";
import lambasingi from "@/assets/lambasingi.jpg";
import belum from "@/assets/belum.jpg";
import talakona from "@/assets/talakona.jpg";
import lepakshi from "@/assets/lepakshi.jpg";
import araku from "@/assets/araku.jpg";
import borra from "@/assets/borra.jpg";
import srisailam from "@/assets/srisailam.jpg";
import horsley from "@/assets/horsley.jpg";
import papikondalu from "@/assets/papikondalu.jpg";
import srikalahasti from "@/assets/srikalahasti.jpg";
import kanipakam from "@/assets/kanipakam.jpg";
import chandragiri from "@/assets/chandragiri.jpg";
import kailasakona from "@/assets/kailasakona.jpg";
import nelapattu from "@/assets/nelapattu.jpg";
import pulicat from "@/assets/pulicat.jpg";

export type Category = "temples" | "hills" | "water" | "heritage" | "eco";

export const CATEGORIES: { id: Category; label: string; icon: string; tint: string }[] = [
  { id: "temples", label: "Temples & Spiritual", icon: "Landmark", tint: "saffron" },
  { id: "hills", label: "Hill Stations", icon: "Mountain", tint: "teal" },
  { id: "water", label: "Water Bodies", icon: "Waves", tint: "teal" },
  { id: "heritage", label: "Heritage Sites", icon: "Castle", tint: "saffron" },
  { id: "eco", label: "Eco-Tourism", icon: "TreePine", tint: "teal" },
];

export interface Destination {
  id: string;
  name: string;
  region: string;
  category: Category;
  image: string;
  shortDescription: string;
  description: string;
  historicalDepth: string;
  culturalSignificance: string;
  localTraditions: string;
  bestVisitingTimes: string;
  coordinates: { lat: number; lng: number };
  featured?: boolean;
}

export const DESTINATIONS: Destination[] = [
  {
    id: "ahobilam",
    name: "Ahobilam",
    region: "Nallamala Hills, Kurnool",
    category: "temples",
    image: ahobilam,
    shortDescription: "Nine sacred Narasimha shrines hidden within mystical Nallamala forests.",
    description:
      "Ahobilam is a remote pilgrimage cluster of nine Narasimha temples scattered across the dense Nallamala forest, each marking a moment from the deity's legend.",
    historicalDepth:
      "References to Ahobilam appear in Brahmanda and Vishnu Puranas. The shrines were patronised by the Vijayanagara emperors in the 14th–16th centuries, who endowed land grants still visible in stone inscriptions.",
    culturalSignificance:
      "Considered the only Divya Desam dedicated to the Narasimha avatar, Ahobilam is the seat of the Ahobila Mutt, a centuries-old Sri Vaishnava institution that has shaped South Indian temple worship.",
    localTraditions:
      "Pilgrims undertake the strenuous Ugra Sthambha trek barefoot. The annual Brahmotsavam features tribal Chenchu communities, who are believed to be the deity's in-laws, leading processions.",
    bestVisitingTimes: "October to February. Brahmotsavam falls in Phalguna (Feb–Mar).",
    coordinates: { lat: 15.1372, lng: 78.7186 },
    featured: true,
  },
  {
    id: "gandikota",
    name: "Gandikota",
    region: "Kadapa District",
    category: "heritage",
    image: gandikota,
    shortDescription: "The 'Grand Canyon of India' carved by the Pennar through red sandstone.",
    description:
      "A dramatic gorge where the Pennar river slices through the Erramala range, framed by a 13th-century fort built by the Kakatiyas and expanded by the Pemmasani Nayakas.",
    historicalDepth:
      "Built in 1123 CE by Kapa Raja of the Kalyani Chalukyas, Gandikota fort served as a stronghold for over five centuries. Its Jamia Masjid and Madhavaraya temple reflect a rare Hindu–Islamic synthesis.",
    culturalSignificance:
      "Once a centre of diamond trade — the Golconda diamonds passed through here — Gandikota's ruins symbolise the layered Deccani heritage of Andhra.",
    localTraditions:
      "Local Telugu folk songs still recall the bravery of Pemmasani warriors. Villagers gather at the canyon edge for sunrise prayers facing the Pennar.",
    bestVisitingTimes: "November to February for cool gorge treks.",
    coordinates: { lat: 14.8147, lng: 78.2829 },
    featured: true,
  },
  {
    id: "lambasingi",
    name: "Lambasingi",
    region: "Alluri Sitharama Raju District",
    category: "hills",
    image: lambasingi,
    shortDescription: "The 'Kashmir of Andhra' — South India's only place that touches 0°C.",
    description:
      "A misty tribal hamlet at 1,000 m in the Eastern Ghats, surrounded by apple orchards, coffee plantations and silver oaks.",
    historicalDepth:
      "Inhabited by the Konda Reddi and Bagatha tribes for centuries, Lambasingi gained prominence in the colonial era when British planters introduced coffee cultivation.",
    culturalSignificance:
      "The village preserves Adivasi customs, weekly tribal markets (santhas), and traditional bamboo crafts unique to the Araku belt.",
    localTraditions:
      "The Dhimsa dance is performed around bonfires during winter. Locals still navigate the forest by reading bird calls and tree markings.",
    bestVisitingTimes: "November to January — pre-dawn for the famous frost.",
    coordinates: { lat: 17.7833, lng: 82.4833 },
    featured: true,
  },
  {
    id: "belum",
    name: "Belum Caves",
    region: "Kolimigundla, Nandyal",
    category: "eco",
    image: belum,
    shortDescription: "India's second-longest cave system — a 3.2 km underground river world.",
    description:
      "Sculpted over millennia by an underground river, Belum's limestone galleries plunge 46 m below the Erramala plateau, revealing chambers, sinkholes and a meditation hall.",
    historicalDepth:
      "Jain and Buddhist monks meditated in these caves between the 4th–6th century CE. Relics and vessels recovered here are housed at the Ananthapur museum.",
    culturalSignificance:
      "Locals revere the 'Patalaganga' chamber, where a perennial stream is believed to merge with the sacred Krishna river underground.",
    localTraditions:
      "Nearby Kolimigundla villagers narrate cave legends to children as part of oral tradition during Sankranti.",
    bestVisitingTimes: "November to February. Visit before noon for cooler interiors.",
    coordinates: { lat: 15.0964, lng: 78.1147 },
    featured: true,
  },
  {
    id: "lepakshi",
    name: "Lepakshi",
    region: "Sri Sathya Sai District",
    category: "heritage",
    image: lepakshi,
    shortDescription: "Vijayanagara masterpiece with a famously hanging pillar.",
    description:
      "The 16th-century Veerabhadra temple is a treasury of Vijayanagara murals, monolithic Nandi, and the gravity-defying Akasha Stambha that hovers off the floor.",
    historicalDepth:
      "Built in 1538 by the brothers Virupanna and Viranna, treasurers of King Achutaraya, Lepakshi's frescoes are among the finest surviving examples of Vijayanagara painting.",
    culturalSignificance:
      "The Ramayana mural of Sita's abduction here is the largest of its kind. The site is woven into the legend of Jatayu, who reputedly fell ('le pakshi' — rise, O bird) on this hill.",
    localTraditions:
      "Devotees pass a cloth beneath the hanging pillar for blessings. Tamil and Telugu poets compose verses at the courtyard during Kartika Pournami.",
    bestVisitingTimes: "October to March.",
    coordinates: { lat: 13.8084, lng: 77.6051 },
  },
  {
    id: "araku",
    name: "Araku Valley",
    region: "Eastern Ghats, Visakhapatnam",
    category: "hills",
    image: araku,
    shortDescription: "Coffee-scented valley of tribal art and verdant terraces.",
    description:
      "A high valley framed by the Galikonda and Raktakonda ranges, home to 19 tribal communities and India's only tribal-grown organic coffee.",
    historicalDepth:
      "Once a refuge of the Bhakta and Konda Dora tribes, Araku was opened up by the Kothavalasa–Kirandul railway in the 1960s, one of the steepest broad-gauge lines in the world.",
    culturalSignificance:
      "The Dhimsa and Mayuri dances, bamboo flute music, and Padmapuram botanical garden showcase the region's eco-cultural identity.",
    localTraditions:
      "The annual Itika Pongal celebrates the hunt, while weekly shandies trade millets, terracotta and tribal jewellery.",
    bestVisitingTimes: "October to March.",
    coordinates: { lat: 18.3273, lng: 82.8739 },
  },
  {
    id: "borra",
    name: "Borra Caves",
    region: "Anantagiri Hills, Visakhapatnam",
    category: "eco",
    image: borra,
    shortDescription: "Million-year-old karst caves discovered by William King in 1807.",
    description:
      "Glittering stalactite and stalagmite formations fill a chamber 80 m deep, illuminated by colour-changing lights that animate the rock.",
    historicalDepth:
      "Borra's caves are estimated to be a million years old, formed by the Gosthani river. Stone Age implements unearthed here are among the earliest tribal evidence in coastal Andhra.",
    culturalSignificance:
      "Local Jatapu and Porja tribes worship a natural Shivalingam formation within the cave, lighting lamps every Maha Shivaratri.",
    localTraditions:
      "Tribal communities perform the Sankranti procession beginning at the cave mouth, carrying offerings of millet and honey.",
    bestVisitingTimes: "November to February.",
    coordinates: { lat: 18.2796, lng: 83.0394 },
  },
  {
    id: "srisailam",
    name: "Srisailam",
    region: "Nallamala Hills, Nandyal",
    category: "temples",
    image: srisailam,
    shortDescription: "Jyotirlinga and Shakti Peetha overlooking the Krishna gorge.",
    description:
      "Mallikarjuna Swamy temple is a rare site where both a Jyotirlinga and a Shakti Peetha coexist, perched above the Krishna river in dense forest.",
    historicalDepth:
      "Mentioned in the Skanda Purana and Mahabharata, the temple was rebuilt by the Reddy kings of Kondaveedu in the 14th century. Adi Shankaracharya composed the Sivanandalahari here.",
    culturalSignificance:
      "One of the twelve Jyotirlingas of Shiva and eighteen Shakti Peethas, drawing pilgrims from across the subcontinent.",
    localTraditions:
      "Chenchu tribals traditionally serve as priests on certain days, reflecting Shiva's marriage to a Chenchu princess in local legend.",
    bestVisitingTimes: "October to March. Maha Shivaratri Brahmotsavam is the main festival.",
    coordinates: { lat: 16.0734, lng: 78.8682 },
  },
  {
    id: "horsley",
    name: "Horsley Hills",
    region: "Chittoor District",
    category: "hills",
    image: horsley,
    shortDescription: "A breezy 1,265 m plateau of jamun, eucalyptus and rare wildlife.",
    description:
      "Named after the British collector W.D. Horsley, this hill retreat houses a slow-moving microclimate, an Environmental Park and the Mallamma temple.",
    historicalDepth:
      "Originally called Yenugu Mallamma Konda after the local protector goddess, the hill became a sanatorium in 1870 and retains colonial bungalows.",
    culturalSignificance:
      "Annual Mallamma jathara brings thousands of pilgrims who believe the goddess once tamed wild elephants here.",
    localTraditions:
      "Locals offer the first harvest of millets to Mallamma. Tribal medicinal-plant knowledge from these hills still informs Ayurveda practitioners.",
    bestVisitingTimes: "March to June and September to December.",
    coordinates: { lat: 13.6612, lng: 78.3987 },
  },
  {
    id: "papikondalu",
    name: "Papikondalu",
    region: "Godavari Gorge",
    category: "water",
    image: papikondalu,
    shortDescription: "A serene Godavari cruise through forested gorges and tribal villages.",
    description:
      "The Papi Hills cradle the Godavari into a narrow gorge dotted with Koya tribal hamlets, accessible only by boat from Rajahmundry or Bhadrachalam.",
    historicalDepth:
      "Sage Vyasa is believed to have meditated on these banks. The Polavaram and Pattiseema legends place the hills at the heart of the Ramayana's forest exile.",
    culturalSignificance:
      "Koya tribes preserve a unique river-based ecology, including coracle fishing and bamboo crafts seen nowhere else in Andhra.",
    localTraditions:
      "Pushkaram festival, held every twelve years on the Godavari, transforms the entire gorge into a moving carpet of lamps.",
    bestVisitingTimes: "October to February for boat cruises.",
    coordinates: { lat: 17.3068, lng: 81.4515 },
  },
  {
    id: "talakona",
    name: "Talakona Waterfall",
    region: "Seshachalam Hills, Tirupati",
    category: "water",
    image: talakona,
    shortDescription: "Andhra's tallest waterfall, 270 ft, hidden in a UNESCO biosphere.",
    description:
      "Tucked into the Sri Venkateswara National Park, Talakona plunges from the Seshachalam range into a forest pool said to have medicinal Ayurvedic properties.",
    historicalDepth:
      "Mentioned in the Sthala Purana of Tirupati as the 'head of the hills' (tala-kona), the falls are linked to Lord Venkateswara's penance.",
    culturalSignificance:
      "The surrounding Seshachalam biosphere shelters the rare red sanders tree and slender loris, sacred to the local Yanadi community.",
    localTraditions:
      "Yanadi tribal healers harvest herbs along the trek path. A small Shiva shrine at the base receives offerings of forest flowers.",
    bestVisitingTimes: "Post-monsoon, September to January.",
    coordinates: { lat: 13.7236, lng: 79.1825 },
  },
  {
    id: "srikalahasti",
    name: "Srikalahasti",
    region: "Tirupati District (~36 km from Tirupati)",
    category: "temples",
    image: srikalahasti,
    shortDescription: "Vayu Lingam shrine on the Swarnamukhi, famed for Rahu–Ketu pujas.",
    description:
      "One of the Pancha Bhoota Sthalas representing the wind element, Srikalahasti's lingam flickers without breeze inside an 11th-century Chola–Vijayanagara temple beside the Swarnamukhi river.",
    historicalDepth:
      "Built by the Cholas in the 5th century and expanded by Rajendra Chola I and Krishnadevaraya, the 36 m tall Rajagopuram was reconstructed after collapsing in 2010.",
    culturalSignificance:
      "The only Vayu Sthalam among Shiva's five elemental temples and the most important kshetra for Rahu–Ketu Sarpa Dosha remedial rituals in South India.",
    localTraditions:
      "Pilgrims commission Kalamkari cloth paintings — a 23-step natural-dye craft that originated in this town — as temple offerings.",
    bestVisitingTimes: "October to March. Maha Shivaratri Brahmotsavam is the marquee event.",
    coordinates: { lat: 13.7497, lng: 79.7036 },
    featured: true,
  },
  {
    id: "kanipakam",
    name: "Kanipakam",
    region: "Chittoor District (~75 km from Tirupati)",
    category: "temples",
    image: kanipakam,
    shortDescription: "Self-manifested Varasiddhi Vinayaka idol that grows every year.",
    description:
      "The svayambhu Ganesha emerged from a well dug by three disabled brothers in the 11th century; the idol is said to keep growing, with armours offered centuries ago no longer fitting.",
    historicalDepth:
      "Originally consecrated by the Chola king Kulothunga Chola I in 1336 and expanded by the Vijayanagara rulers, the temple's sacred well never runs dry.",
    culturalSignificance:
      "Considered a court of justice — disputes are settled by oaths taken before the deity, a practice honoured even by district courts.",
    localTraditions:
      "The 21-day Brahmotsavam features the Hamsa, Mayura and Pushpaka vahana sevas. Devotees float oil lamps on the temple tank at dusk.",
    bestVisitingTimes: "September Brahmotsavam season; cool weather October–February.",
    coordinates: { lat: 13.2333, lng: 79.0167 },
  },
  {
    id: "chandragiri",
    name: "Chandragiri Fort",
    region: "Tirupati District (~15 km from Tirupati)",
    category: "heritage",
    image: chandragiri,
    shortDescription: "Last Vijayanagara capital with twin palaces of Raja and Rani Mahal.",
    description:
      "Perched on a 358 m granite hill, Chandragiri became the fourth and final Vijayanagara capital in 1604 — where Sri Ranga Raya granted Madras to the East India Company.",
    historicalDepth:
      "Founded in the 11th century by the Yadava kings, fortified in 1367 under Vijayanagara, and witness to Venkata II's reign. The Raja Mahal hosts a daily sound-and-light show.",
    culturalSignificance:
      "The Indo-Saracenic Raja Mahal and Rani Mahal are among the earliest Hindu palaces built without mortar or timber, using only lime and brick.",
    localTraditions:
      "Local Telugu folk troupes perform Burrakatha narrating the fall of Vijayanagara on weekend evenings at the fort grounds.",
    bestVisitingTimes: "October to March. Sound-and-light show daily after sunset.",
    coordinates: { lat: 13.5847, lng: 79.3206 },
  },
  {
    id: "kailasakona",
    name: "Kailasakona Falls",
    region: "Nagari Hills, Chittoor (~70 km from Tirupati)",
    category: "water",
    image: kailasakona,
    shortDescription: "Year-round perennial falls inside a hidden valley sacred to Shiva.",
    description:
      "A rare perennial cascade in the Eastern Ghats, fed by aquifers that keep mineral-rich water flowing even in peak summer.",
    historicalDepth:
      "Sage Bhairava is said to have meditated here; a small Kailasanathaswamy temple at the base predates the Pallava era.",
    culturalSignificance:
      "Locals believe a dip in the falls cures skin ailments and joint pain due to the mineral composition picked up through Seshachalam rock layers.",
    localTraditions:
      "On Karthika Pournami devotees light camphor at the cliff base and circumambulate the shrine three times before bathing.",
    bestVisitingTimes: "July to February.",
    coordinates: { lat: 13.3667, lng: 79.5833 },
  },
  {
    id: "nelapattu",
    name: "Nelapattu Bird Sanctuary",
    region: "Tirupati District (~80 km from Tirupati)",
    category: "eco",
    image: nelapattu,
    shortDescription: "South India's largest pelicanry, host to 189 migratory bird species.",
    description:
      "A 459 hectare sanctuary around a shallow tank where spot-billed pelicans and painted storks nest on barringtonia trees from October to March.",
    historicalDepth:
      "Protected since 1976, the sanctuary is part of the broader Pulicat–Nelapattu wetland complex, an ancient flight path identified in Sangam-era Tamil poetry.",
    culturalSignificance:
      "Local villages run the rare 'community conservation' model — farmers protect roost trees in exchange for nutrient-rich guano for their fields.",
    localTraditions:
      "An annual Flamingo Festival each January brings birders, kuchipudi performances and traditional Karanam Telugu cuisine to the sanctuary.",
    bestVisitingTimes: "October to March; peak nesting November–January.",
    coordinates: { lat: 13.8047, lng: 79.9078 },
  },
  {
    id: "pulicat",
    name: "Pulicat Lake",
    region: "SPSR Nellore (~110 km from Tirupati)",
    category: "water",
    image: pulicat,
    shortDescription: "India's second-largest brackish lagoon, winter home of flamingos.",
    description:
      "A 759 sq km coastal lagoon separated from the Bay of Bengal by Sriharikota island, supporting fishing hamlets that still use catamarans and stake nets.",
    historicalDepth:
      "A Dutch and Portuguese trading port in the 16th–17th centuries, Pulicat was the first Dutch settlement in India (1606). Remains of a Dutch cemetery survive on the shore.",
    culturalSignificance:
      "The lagoon is sacred to local Yanadi fisherfolk who perform the Gangamma Talli boat puja before each fishing season.",
    localTraditions:
      "Annual Flamingo migration coincides with the Sankranti boat decorations — fishermen paint coracles with kolam motifs.",
    bestVisitingTimes: "November to March for flamingo viewing.",
    coordinates: { lat: 13.6667, lng: 80.1833 },
  },
];

export interface Festival {
  id: string;
  name: string;
  location: string;
  month: string;
  approximate: string;
  description: string;
  history: string;
  category: "jathara" | "festival" | "fair";
}

export const FESTIVALS: Festival[] = [
  {
    id: "medaram",
    name: "Sammakka–Saralamma Jathara",
    location: "Bordering Telangana, drawing Andhra tribes",
    month: "Magha (Feb)",
    approximate: "Biennial — next 2026",
    description:
      "Asia's largest tribal gathering, where Koya communities honour mother–daughter goddesses who resisted the Kakatiyas.",
    history:
      "Originating in the 13th century, the jathara commemorates Sammakka's last stand on the banks of Jampanna Vagu. Devotees offer jaggery equal to their body weight.",
    category: "jathara",
  },
  {
    id: "rathasapthami",
    name: "Ratha Saptami at Tirumala",
    location: "Tirumala, Tirupati",
    month: "Magha Shukla Saptami (Feb)",
    approximate: "February",
    description:
      "Lord Venkateswara is carried through Tirumala on seven different vahanams from dawn to night in a single day.",
    history:
      "Codified by the Pallavas and elaborated under the Vijayanagara empire, the ritual celebrates the sun's northward turn (Uttarayana).",
    category: "festival",
  },
  {
    id: "ugadi",
    name: "Ugadi",
    location: "Statewide",
    month: "Chaitra Shukla Pratipada",
    approximate: "March–April",
    description:
      "The Telugu New Year, marked by Ugadi pachadi — six tastes symbolising the flavours of the year ahead.",
    history:
      "References date to Shalivahana Shaka (78 CE). Panchanga sravanam, the listening of the year's almanac, is performed in every village.",
    category: "festival",
  },
  {
    id: "brahmotsavam",
    name: "Tirumala Brahmotsavam",
    location: "Tirumala",
    month: "Aswayuja (Sep–Oct)",
    approximate: "Nine days, October",
    description:
      "Nine days and nights of vahana sevas, processions and Garuda Seva drawing over two million pilgrims.",
    history:
      "Begun by Brahma himself in legend, formally instituted under the Pallavas in the 9th century and expanded by Sri Krishnadevaraya in 1517.",
    category: "festival",
  },
  {
    id: "lumbini",
    name: "Lumbini Mahotsavam",
    location: "Nagarjunakonda",
    month: "December",
    approximate: "Late December",
    description:
      "A cultural festival celebrating Andhra's Buddhist heritage with Theravada chants, dance and craft fairs.",
    history:
      "Nagarjunakonda was a flourishing 3rd-century Buddhist university. The festival, restarted in 2003, revives this Mahayana–Theravada confluence.",
    category: "festival",
  },
  {
    id: "pushkaram",
    name: "Godavari Pushkaram",
    location: "Rajahmundry and along the Godavari",
    month: "Jyeshtha (Jul)",
    approximate: "Every 12 years",
    description:
      "A twelve-day river festival when the planet Jupiter enters Leo. Pilgrims bathe at the 'pushkar' ghats for ancestral blessings.",
    history:
      "Tradition rooted in the Mahabharata; modern Pushkarams date from the 11th century reign of the Eastern Chalukyas.",
    category: "festival",
  },
  {
    id: "bhavani",
    name: "Bhavani Deeksha Viramana",
    location: "Vijayawada — Kanaka Durga temple",
    month: "Margashira (Nov–Dec)",
    approximate: "41-day vow ending Nov–Dec",
    description:
      "Devotees in black attire complete a 41-day vow and release their malas at the Indrakeeladri hill of Kanaka Durga.",
    history:
      "A relatively young tradition formalised in the 1970s, drawing on older Shakti worship traced to the 8th-century temple.",
    category: "jathara",
  },
  {
    id: "chenchu",
    name: "Chenchu Lakshmi Kalyanam",
    location: "Srisailam — Ahobilam belt",
    month: "Phalguna (Mar)",
    approximate: "March",
    description:
      "Ritual re-enactment of Lord Narasimha's marriage to a Chenchu tribal princess, performed by Chenchu communities themselves.",
    history:
      "A unique bridge between forest-dwelling tribal worship and orthodox Vaishnavism, possibly dating to the early Vijayanagara period.",
    category: "jathara",
  },
  {
    id: "gangamma",
    name: "Tataiahgunta Gangamma Jatara",
    location: "Tirupati town",
    month: "Vaishakha (May)",
    approximate: "Seven days, May",
    description:
      "A week-long folk jatara where devotees adopt elaborate veshams (disguises) — bandit, sage, snake-charmer — to honour the village goddess Gangamma.",
    history:
      "Rooted in a 16th-century legend of Gangamma defeating a tyrant Palegadu, the jatara is one of South India's oldest surviving grama-devata festivals.",
    category: "jathara",
  },
  {
    id: "srikalahasti-shivaratri",
    name: "Srikalahasti Maha Shivaratri Brahmotsavam",
    location: "Srikalahasti (~36 km from Tirupati)",
    month: "Magha–Phalguna (Feb–Mar)",
    approximate: "Twelve nights, February–March",
    description:
      "Twelve nights of Lingodbhava abhishekas, Teppotsavam float festival on the Swarnamukhi and the iconic Prabha Utsavam procession.",
    history:
      "Patronised by the Chola, Pandya and Vijayanagara dynasties, the brahmotsavam dates to inscriptions of Rajendra Chola I (11th century).",
    category: "festival",
  },
  {
    id: "kanipakam-brahmotsavam",
    name: "Kanipakam Brahmotsavam",
    location: "Kanipakam, Chittoor (~75 km from Tirupati)",
    month: "Bhadrapada (Sep)",
    approximate: "Twenty-one days, September",
    description:
      "Three weeks of vahana sevas culminating in the Garuda and Hamsa processions for Sri Varasiddhi Vinayaka.",
    history:
      "Instituted soon after the temple's 14th-century expansion by the Vijayanagara rulers, the festival is the largest Ganesha utsavam in Andhra.",
    category: "festival",
  },
  {
    id: "narayanavanam",
    name: "Sri Kalyana Venkateswara Kalyanotsavam",
    location: "Narayanavanam (~40 km from Tirupati)",
    month: "Vaishakha (May)",
    approximate: "Annually, May",
    description:
      "Re-enactment of the celestial wedding of Lord Venkateswara and Padmavathi at the very spot the legend places the marriage.",
    history:
      "The temple was built in the 11th century by Tondaman Chakravarthy; the kalyanotsavam ritual has been performed continuously since the Vijayanagara era.",
    category: "festival",
  },
  {
    id: "padmavathi-karthika",
    name: "Padmavathi Ammavari Karthika Brahmotsavam",
    location: "Tiruchanur (~5 km from Tirupati)",
    month: "Karthika (Nov)",
    approximate: "Nine days, November",
    description:
      "Nine nights ending with Panchami Teertham, when Goddess Padmavathi appears in the temple's lotus tank — a sight believed to bestow Lakshmi's grace.",
    history:
      "Documented in Tirumala inscriptions from the 12th century; Sri Krishnadevaraya endowed the gold vahanams still in use today.",
    category: "festival",
  },
  {
    id: "chandragiri-utsav",
    name: "Chandragiri Heritage Utsav",
    location: "Chandragiri Fort (~15 km from Tirupati)",
    month: "January",
    approximate: "Three days, January",
    description:
      "A state-tourism heritage fest with Burrakatha, Kuchipudi, Harikatha and a sound-and-light retelling of Vijayanagara's last days.",
    history:
      "Revived in 2014 to mark the 410th anniversary of Chandragiri becoming the Vijayanagara capital in 1604.",
    category: "fair",
  },
  {
    id: "nelapattu-flamingo",
    name: "Flamingo Festival",
    location: "Nelapattu & Pulicat (~80–110 km from Tirupati)",
    month: "January",
    approximate: "Two days, mid-January",
    description:
      "A birding and conservation festival timed with peak migration, featuring guided boat trips, tribal Yanadi music and local cuisine stalls.",
    history:
      "Started in 2010 by AP Tourism to promote the Pulicat–Nelapattu wetland complex; now draws over 20,000 visitors each January.",
    category: "fair",
  },
];
