import { useMemo } from "react";
import { Compass, Heart, MapPin, Sparkles } from "lucide-react";
import { useDistricts } from "@/hooks/useDistricts";
import { useApp } from "@/lib/app-state";
import { findNearbyUnderratedPlaces, formatDistance } from "@/lib/geo";
import { LazyImage } from "./LazyImage";

export function NearbyGemsSection({
  lat,
  lng,
  currentId,
  currentName,
  districtId,
  limit = 6,
}: {
  lat: number | null;
  lng: number | null;
  currentId: string;
  currentName: string;
  districtId?: string;
  limit?: number;
}) {
  const { data: districts = [], isLoading } = useDistricts();
  const { openPlace, favorites, toggleFavorite } = useApp();

  const nearby = useMemo(
    () =>
      findNearbyUnderratedPlaces({
        districts,
        lat,
        lng,
        excludeId: currentId,
        districtId,
        limit,
      }),
    [districts, lat, lng, currentId, districtId, limit],
  );

  if (isLoading || nearby.length === 0) return null;

  return (
    <section className="mt-10 border-t border-border/70 px-5 pt-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--teal-deep)]">
            <Sparkles className="h-3.5 w-3.5" />
            Hidden Nearby
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold">
            Underrated Places Near {currentName}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Go beyond the famous stop — discover lesser-known gems just a short drive away.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {nearby.map(({ place, districtName, distanceKm }) => {
          const isFav = favorites.includes(place.id);
          return (
            <div
              key={place.id}
              role="button"
              tabIndex={0}
              onClick={() => {
                openPlace(place.districtId, place.id);
                if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openPlace(place.districtId, place.id);
                  if (typeof window !== "undefined")
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/70 bg-card text-left shadow-soft transition-all hover:-translate-y-0.5 hover:border-[color:var(--saffron)]"
            >
              <div className="relative h-44 overflow-hidden">
                <LazyImage src={place.image} alt={place.name} className="h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[color:var(--teal-deep)]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-soft">
                  <Sparkles className="h-3 w-3" />
                  {place.isHidden ? "Underrated Gem" : "Nearby Place"}
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    void toggleFavorite(place.id);
                  }}
                  aria-label="Save"
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur transition hover:bg-white"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isFav
                        ? "fill-[color:var(--saffron-deep)] text-[color:var(--saffron-deep)]"
                        : "text-[color:var(--ink)]"
                    }`}
                  />
                </button>

                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  <Compass className="h-3 w-3 text-[color:var(--saffron)]" />
                  {formatDistance(distanceKm)}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-1 p-4">
                <h3 className="font-display text-lg font-semibold leading-tight group-hover:text-[color:var(--saffron-deep)]">
                  {place.name}
                </h3>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {districtName}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-foreground/75">
                  {place.shortDescription}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
