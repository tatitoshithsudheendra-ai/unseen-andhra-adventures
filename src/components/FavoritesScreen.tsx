import { Heart, Compass, MapPin } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { useDistricts } from "@/hooks/useDistricts";
import { useApp } from "@/lib/app-state";
import { DestinationCard } from "./DestinationCard";
import { LazyImage } from "./LazyImage";

export function FavoritesScreen() {
  const { favorites, setScreen, openPlace, toggleFavorite } = useApp();
  const { data: districts = [] } = useDistricts();

  const savedDestinations = DESTINATIONS.filter((d) => favorites.includes(d.id));
  const curatedIds = new Set(savedDestinations.map((d) => d.id));

  const savedPlaces = districts.flatMap((dist) =>
    dist.places
      .filter((p) => favorites.includes(p.id) && !curatedIds.has(p.id))
      .map((p) => ({ place: p, districtName: dist.name })),
  );

  const totalSaved = savedDestinations.length + savedPlaces.length;

  return (
    <div className="flex flex-col gap-5 pb-8">
      <header className="px-5 pt-6">
        <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">Your collection</p>
        <h1 className="font-display text-2xl font-semibold md:text-3xl">Saved Gems</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {totalSaved} {totalSaved === 1 ? "place" : "places"} bookmarked for your journey.
        </p>
      </header>

      {totalSaved === 0 ? (
        <div className="mx-5 flex flex-col items-center gap-4 rounded-3xl border border-dashed border-border bg-card p-10 text-center shadow-soft">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-warm shadow-warm">
            <Heart className="h-6 w-6 text-[color:var(--ink)]" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold">No saved gems yet</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tap the heart on any destination or district spot to keep it close.
            </p>
          </div>
          <button
            onClick={() => setScreen("explore")}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-warm px-4 py-2 text-xs font-semibold text-[color:var(--ink)] shadow-warm"
          >
            <Compass className="h-4 w-4" /> Start exploring
          </button>
        </div>
      ) : (
        <div className="space-y-6 px-5">
          {savedDestinations.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {savedDestinations.map((d) => (
                <DestinationCard key={d.id} destination={d} />
              ))}
            </div>
          )}

          {savedPlaces.length > 0 && (
            <div>
              <h2 className="mb-3 font-display text-lg font-semibold">Saved District Spots</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {savedPlaces.map(({ place, districtName }) => (
                  <div
                    key={place.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => openPlace(place.districtId, place.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openPlace(place.districtId, place.id);
                      }
                    }}
                    className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/60 bg-card text-left shadow-soft transition-transform active:scale-[0.98]"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <LazyImage src={place.image} alt={place.name} className="h-full w-full" />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          void toggleFavorite(place.id);
                        }}
                        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur transition hover:bg-white"
                        aria-label="Remove from saved"
                      >
                        <Heart className="h-4 w-4 fill-[color:var(--saffron-deep)] text-[color:var(--saffron-deep)]" />
                      </button>
                    </div>
                    <div className="flex flex-1 flex-col gap-1 p-3">
                      <h3 className="font-display text-base font-semibold leading-tight">
                        {place.name}
                      </h3>
                      <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {districtName}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                        {place.shortDescription}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
