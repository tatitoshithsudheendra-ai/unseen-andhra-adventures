import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { District, Place } from "@/data/districts";
import { ADDITIONAL_PLACES } from "@/data/additionalPlaces";
import ahobilamImg from "@/assets/ahobilam.jpg";
import arakuImg from "@/assets/araku.jpg";
import belumImg from "@/assets/belum.jpg";
import borraImg from "@/assets/borra.jpg";
import chandragiriImg from "@/assets/chandragiri.jpg";
import gandikotaImg from "@/assets/gandikota.jpg";
import horsleyImg from "@/assets/horsley.jpg";
import kailasakonaImg from "@/assets/kailasakona.jpg";
import kanipakamImg from "@/assets/kanipakam.jpg";
import lambasingiImg from "@/assets/lambasingi.jpg";
import lepakshiImg from "@/assets/lepakshi.jpg";
import nelapattuImg from "@/assets/nelapattu.jpg";
import papikondaluImg from "@/assets/papikondalu.jpg";
import pulicatImg from "@/assets/pulicat.jpg";
import srikalahastiImg from "@/assets/srikalahasti.jpg";
import srisailamImg from "@/assets/srisailam.jpg";
import talakonaImg from "@/assets/talakona.jpg";

const LOCAL_ASSET_MATCHERS: Array<[RegExp, string]> = [
  [/ahobilam/i, ahobilamImg],
  [/araku/i, arakuImg],
  [/belum/i, belumImg],
  [/borra/i, borraImg],
  [/chandragiri/i, chandragiriImg],
  [/gandikota/i, gandikotaImg],
  [/horsley/i, horsleyImg],
  [/kailasakona/i, kailasakonaImg],
  [/kanipakam/i, kanipakamImg],
  [/lambasingi/i, lambasingiImg],
  [/lepakshi/i, lepakshiImg],
  [/nelapattu/i, nelapattuImg],
  [/papikonda/i, papikondaluImg],
  [/pulicat/i, pulicatImg],
  [/srikalahasti|kalahast/i, srikalahastiImg],
  [/srisailam/i, srisailamImg],
  [/talakona/i, talakonaImg],
];

const GENERATED_PLACE_IMAGES = import.meta.glob<string>("../assets/places/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

function findGeneratedImage(id: string): string | null {
  for (const [path, url] of Object.entries(GENERATED_PLACE_IMAGES)) {
    const file = path.split("/").pop() ?? "";
    const stem = file.replace(/\.(jpg|jpeg|png|webp)$/i, "");
    if (stem === id) return url;
  }
  return null;
}

function resolvePlaceImage(row: PlaceRow): string {
  const generated = findGeneratedImage(row.id);
  if (generated) return generated;
  const raw = row.image?.trim();
  const isFallback = !raw || raw.includes("1518002171953-a080ee817e1f");
  if (!isFallback) return raw;
  const hay = `${row.id} ${row.name}`;
  for (const [re, img] of LOCAL_ASSET_MATCHERS) {
    if (re.test(hay)) return img;
  }
  return FALLBACK_IMG;
}

interface DistrictRow {
  id: string;
  name: string;
  tagline: string | null;
  description: string | null;
  cover_image: string | null;
  latitude: number | null;
  longitude: number | null;
}

interface PlaceRow {
  id: string;
  district_id: string;
  name: string;
  short_description: string | null;
  description: string | null;
  category: string;
  is_hidden: boolean;
  rating: number | null;
  latitude: number | null;
  longitude: number | null;
  image: string | null;
  tags: string[] | null;
}

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=1600&q=70";

// Exclude non-destination entries (cafes, food hubs, markets, trade zones, cinemas, minor activities).
const EXCLUDED_PLACE_IDS = new Set([
  "ntr-benz-circle-cafes",
  "kadapa-sadar-bazaar",
  "ntr-one-town-markets",
  "brodipet-arundalpet-guntur",
  "downtown-market-guntur",
  "ntr-besant-road-cinema",
  "tpt-deer-park",
  "tpt-ttd-gardens",
  "annamayya-horsley-zipline",
  "annamayya-gurramkonda-climb",
  "annamayya-talakona-trek",
  "chittoor-horsley-trails",
  "chittoor-forest-temples",
  "temple-inscriptions-guntur",
  "amaravathi-tanks-guntur",
  "nellore-juvvaladinne",
]);

const NON_PLACE_TAG_RE =
  /^(coffee|cafe|café|food|street food|seafood|shopping|market|bazaar|trade|cinema|restaurant|bakery|hotel|resort)$/i;

const NON_PLACE_NAME_RE =
  /\b(café|cafe|coffee shop|restaurant|bakery|biryani|bazaar|market|trade zone|cinema|mall|dhaba|canteen|mess|tiffin|hotel|zipline|rope course|rock climbing|deer park|ttd gardens)\b/i;

function normalizePlaceKey(name: string): string {
  return name
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/ (falls|waterfall|waterfalls|temple|swamy|fort|lake|bird sanctuary|gorge)$/, "");
}

function isAllowedPlace(row: PlaceRow): boolean {
  if (EXCLUDED_PLACE_IDS.has(row.id)) return false;
  if (NON_PLACE_NAME_RE.test(row.name)) return false;
  return true;
}

function cleanTags(tags: string[] | null): string[] {
  return (tags ?? []).filter((t) => !NON_PLACE_TAG_RE.test(t.trim()));
}

async function fetchDistricts(): Promise<District[]> {
  const [d, p] = await Promise.all([
    supabase.from("districts").select("*").order("name"),
    supabase.from("places").select("*").order("name"),
  ]);
  if (d.error) throw d.error;
  if (p.error) throw p.error;

  const districts = (d.data ?? []) as DistrictRow[];
  const allowed = ((p.data ?? []) as PlaceRow[]).filter(isAllowedPlace);

  // Keep only major places (rating >= 4.4) and deduplicate repeated landmarks across districts.
  const seen = new Set<string>();
  const kept: PlaceRow[] = [];
  const rawByDistrict = new Map<string, PlaceRow[]>();

  for (const row of allowed) {
    const arr = rawByDistrict.get(row.district_id) ?? [];
    arr.push(row);
    rawByDistrict.set(row.district_id, arr);
  }

  const ALWAYS_KEEP_IDS = new Set(["asr-tyda", "asr-chaparai"]);
  const sortedByQuality = [...allowed].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
  for (const row of sortedByQuality) {
    if ((row.rating ?? 0) < 4.4 && !ALWAYS_KEEP_IDS.has(row.id)) continue;
    const key = normalizePlaceKey(row.name);
    if (seen.has(key)) continue;
    seen.add(key);
    kept.push(row);
  }

  // Ensure every district retains at least its top 1–2 major places.
  for (const dist of districts) {
    if (kept.some((row) => row.district_id === dist.id)) continue;
    const fallback = [...(rawByDistrict.get(dist.id) ?? [])]
      .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
      .slice(0, 2);
    for (const row of fallback) {
      const key = normalizePlaceKey(row.name);
      if (seen.has(key)) continue;
      seen.add(key);
      kept.push(row);
    }
  }

  kept.sort((a, b) => a.name.localeCompare(b.name));

  const byDistrict = new Map<string, Place[]>();
  for (const row of kept) {
    const place: Place = {
      id: row.id,
      districtId: row.district_id,
      name: row.name,
      shortDescription: row.short_description ?? "",
      description: row.description ?? "",
      image: resolvePlaceImage(row),
      tags: cleanTags(row.tags),
      category: row.category,
      isHidden: row.is_hidden,
      rating: row.rating,
      latitude: row.latitude,
      longitude: row.longitude,
    };
    const arr = byDistrict.get(row.district_id) ?? [];
    arr.push(place);
    byDistrict.set(row.district_id, arr);
  }

  // Merge curated major landmarks & nearby underrated gems for sparse districts.
  for (const extra of ADDITIONAL_PLACES) {
    const key = normalizePlaceKey(extra.name);
    if (seen.has(key)) continue;
    seen.add(key);
    const arr = byDistrict.get(extra.districtId) ?? [];
    arr.push({
      ...extra,
      image: findGeneratedImage(extra.id) ?? extra.image,
    });
    byDistrict.set(extra.districtId, arr);
  }

  return districts.map((row) => {
    const distPlaces = byDistrict.get(row.id) ?? [];
    return {
      id: row.id,
      name: row.name,
      tagline: row.tagline ?? "",
      cover: resolveDistrictCover(row.id, distPlaces),
      blurb: row.description ?? "",
      latitude: row.latitude,
      longitude: row.longitude,
      places: distPlaces,
    };
  });
}

const DISTRICT_COVER_BY_ID: Record<string, string> = {
  "alluri-sitharama-raju": arakuImg,
  anakapalli: borraImg,
  anantapur: lepakshiImg,
  annamayya: horsleyImg,
  bapatla: "bapatla-vodarevu-estuary",
  chittoor: kanipakamImg,
  "east-godavari": papikondaluImg,
  eluru: nelapattuImg,
  guntur: "undavalli-caves-guntur",
  kakinada: "kakinada-draksharamam",
  konaseema: "konaseema-antarvedi",
  krishna: "krishna-kanaka-durga",
  kurnool: "kurnool-yaganti",
  nandyal: srisailamImg,
  nellore: pulicatImg,
  ntr: "krishna-kanaka-durga",
  palnadu: "amaravathi-stupa-guntur",
  "parvathipuram-manyam": lambasingiImg,
  prakasam: "bapatla-motupalli",
  "sri-sathya-sai": "penukonda",
  srikakulam: "kakinada-pithapuram",
  tirupati: "tpt-tirumala",
  vizag: "vizag-simhachalam",
  vizianagaram: "vzm-bobbili",
  "west-godavari": "wg-ksheerarama",
  "ysr-kadapa": gandikotaImg,
};

function resolveDistrictCover(districtId: string, places: Place[]): string {
  const mapped = DISTRICT_COVER_BY_ID[districtId];
  if (mapped) {
    // Either an imported asset URL (starts with http/data/slash) or a place-image stem.
    if (
      mapped.startsWith("/") ||
      mapped.startsWith("http") ||
      mapped.startsWith("data:") ||
      mapped.includes(".")
    ) {
      return mapped;
    }
    const gen = findGeneratedImage(mapped);
    if (gen) return gen;
  }
  const topPlace = [...places].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))[0];
  if (topPlace?.image && !topPlace.image.includes("1518002171953-a080ee817e1f")) {
    return topPlace.image;
  }
  return ahobilamImg;
}

export function useDistricts() {
  return useQuery({
    queryKey: ["districts"],
    queryFn: fetchDistricts,
    staleTime: 5 * 60_000,
  });
}

export function useAllPlaces() {
  const q = useDistricts();
  const places = (q.data ?? []).flatMap((d) => d.places);
  return { ...q, places };
}
