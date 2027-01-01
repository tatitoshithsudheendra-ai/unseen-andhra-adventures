import { Heart, MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo } from "react";
import { CATEGORIES, DESTINATIONS } from "@/data/destinations";
import { useDistricts } from "@/hooks/useDistricts";
import { DestinationCard } from "./DestinationCard";
import { LazyImage } from "./LazyImage";
import { useApp } from "@/lib/app-state";

export function ExploreScreen() {
  const {
    category,
    setCategory,
    searchQuery: query,
    setSearchQuery: setQuery,
    openPlace,
    favorites,
    toggleFavorite,
  } = useApp();
  const { data: districts = [] } = useDistricts();

  const filteredCurated = useMemo(() => {
    return DESTINATIONS.filter((d) => {
      const matchCat = !category || d.category === category;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.shortDescription.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [category, query]);

  const filteredDistrictPlaces = useMemo(() => {
    const q = query.trim().toLowerCase();
    const curatedIds = new Set(DESTINATIONS.map((d) => d.id));
    const catMap: Record<string, string[]> = {
      temples: ["temples"],
      hills: ["hills"],
      water: ["waterfalls"],
      heritage: ["culture", "hidden gems"],
      eco: ["hidden gems", "hills", "waterfalls"],
    };
    const allowedCats = category ? (catMap[category] ?? []) : null;

    const results: Array<{
      id: string;
      districtId: string;
      districtName: string;
      name: string;
      shortDescription: string;
      image: string;
      category: string;
    }> = [];

    for (const dist of districts) {
      for (const p of dist.places) {
        if (curatedIds.has(p.id)) continue;
        if (allowedCats && !allowedCats.includes(p.category)) continue;
        const matchQ =
          !q ||
          p.name.toLowerCase().includes(q) ||
          dist.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          (p.tags ?? []).some((t) => t.toLowerCase().includes(q));
        if (matchQ) {
          results.push({
            id: p.id,
            districtId: dist.id,
            districtName: dist.name,
            name: p.name,
            shortDescription: p.shortDescription,
            image: p.image,
            category: p.category,
          });
        }
      }
    }
    return results;
  }, [category, districts, query]);

  const totalCount = filteredCurated.length + filteredDistrictPlaces.length;

  return (
    <div className="flex flex-col gap-5 pb-8">
      <header className="px-5 pt-6">
        <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">Discover</p>
        <h1 className="font-display text-2xl font-semibold md:text-3xl">Explore Andhra</h1>
      </header>

      <div className="px-5">
        <label className="flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3 shadow-soft focus-within:border-[color:var(--saffron)]">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search temples, hills, caves, or districts…"
            className="w-full bg-transparent text-sm focus:outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-muted-foreground" />
        </label>
      </div>

      {/* Category chips */}
      <div className="scrollbar-hide flex gap-2 overflow-x-auto px-5">
        <Chip active={!category} onClick={() => setCategory(null)} label="All" />
        {CATEGORIES.map((c) => (
          <Chip
            key={c.id}
            active={category === c.id}
            onClick={() => setCategory(c.id)}
            label={c.label}
          />
        ))}
      </div>

      <p className="px-5 text-xs text-muted-foreground">
        {totalCount} hidden {totalCount === 1 ? "gem" : "gems"} found
      </p>

      {filteredCurated.length > 0 && (
        <section className="px-5">
          <h2 className="mb-3 font-display text-lg font-semibold">Curated Heritage Guides</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {filteredCurated.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        </section>
      )}

      {filteredDistrictPlaces.length > 0 && (
        <section className="px-5">
          <h2 className="mb-3 font-display text-lg font-semibold">
            Across 26 Districts ({filteredDistrictPlaces.length})
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {filteredDistrictPlaces.slice(0, query.trim() || category ? 60 : 24).map((p) => {
              const isFav = favorites.includes(p.id);
              return (
                <div
                  key={p.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openPlace(p.districtId, p.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openPlace(p.districtId, p.id);
                    }
                  }}
                  className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/60 bg-card text-left shadow-soft transition-transform active:scale-[0.98]"
                >
                  <div className="relative h-36 overflow-hidden sm:h-44">
                    <LazyImage src={p.image} alt={p.name} className="h-full w-full" />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        void toggleFavorite(p.id);
                      }}
                      className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 backdrop-blur transition hover:bg-white"
                      aria-label="Save"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isFav
                            ? "fill-[color:var(--saffron-deep)] text-[color:var(--saffron-deep)]"
                            : "text-[color:var(--ink)]"
                        }`}
                      />
                    </button>
                  </div>
                  <div className="flex flex-1 flex-col gap-1 p-3">
                    <h3 className="font-display text-base font-semibold leading-tight">{p.name}</h3>
                    <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {p.districtName}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {p.shortDescription}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {totalCount === 0 && (
        <div className="mx-5 rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          No gems match your search yet.
        </div>
      )}
    </div>
  );
}

function Chip({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
        active
          ? "border-transparent bg-gradient-warm text-[color:var(--ink)] shadow-warm"
          : "border-border bg-card text-muted-foreground hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );
}
