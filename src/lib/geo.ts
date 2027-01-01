import type { District, Place } from "@/data/districts";

const EARTH_RADIUS_KM = 6371;

export function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

export function formatDistance(km: number | null): string {
  if (km == null || !Number.isFinite(km)) return "Nearby";
  if (km < 1) return `${Math.round(km * 1000)} m away`;
  if (km < 10) return `${km.toFixed(1)} km away`;
  return `${Math.round(km)} km away`;
}

export interface NearbyPlace {
  place: Place;
  districtName: string;
  distanceKm: number | null;
}

export function findNearbyUnderratedPlaces({
  districts,
  lat,
  lng,
  excludeId,
  districtId,
  limit = 6,
}: {
  districts: District[];
  lat: number | null;
  lng: number | null;
  excludeId: string;
  districtId?: string;
  limit?: number;
}): NearbyPlace[] {
  const candidates: NearbyPlace[] = [];

  for (const dist of districts) {
    for (const place of dist.places) {
      if (place.id === excludeId) continue;

      const hasCoords =
        lat != null && lng != null && place.latitude != null && place.longitude != null;
      const distKm = hasCoords
        ? distanceKm(lat, lng, place.latitude as number, place.longitude as number)
        : null;

      // Skip identical coordinates (same exact spot under a duplicate ID).
      if (distKm != null && distKm < 0.05) continue;

      candidates.push({
        place,
        districtName: dist.name,
        distanceKm: distKm,
      });
    }
  }

  const isUnderrated = (p: Place) =>
    p.isHidden ||
    /hidden|offbeat/i.test(p.category) ||
    (p.tags ?? []).some((t) => /hidden|offbeat/i.test(t));

  // Prefer underrated/hidden places within 120 km (or same district if no coords).
  candidates.sort((a, b) => {
    const aHidden = isUnderrated(a.place) ? 1 : 0;
    const bHidden = isUnderrated(b.place) ? 1 : 0;
    const aSameDist = districtId && a.place.districtId === districtId ? 1 : 0;
    const bSameDist = districtId && b.place.districtId === districtId ? 1 : 0;

    if (a.distanceKm != null && b.distanceKm != null) {
      const aClose = a.distanceKm <= 120 ? 1 : 0;
      const bClose = b.distanceKm <= 120 ? 1 : 0;
      if (aClose !== bClose) return bClose - aClose;
      if (aClose && aHidden !== bHidden) return bHidden - aHidden;
      return a.distanceKm - b.distanceKm;
    }

    if (aSameDist !== bSameDist) return bSameDist - aSameDist;
    if (aHidden !== bHidden) return bHidden - aHidden;
    return 0;
  });

  return candidates.slice(0, limit);
}
