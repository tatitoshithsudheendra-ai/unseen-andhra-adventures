import { ArrowLeft, ChevronRight, Crown, Heart, Sparkles, Star } from "lucide-react";
import { useDistricts } from "@/hooks/useDistricts";
import { useApp } from "@/lib/app-state";
import type { Place } from "@/data/districts";
import { LazyImage } from "./LazyImage";

function pickMajorPlace(places: Place[]): Place | null {
  if (places.length === 0) return null;
  const sorted = [...places].sort((a, b) => {
    // Prefer iconic (non-hidden) landmarks first, then highest rating.
    if (a.isHidden !== b.isHidden) return a.isHidden ? 1 : -1;
    return (b.rating ?? 0) - (a.rating ?? 0);
  });
  return sorted[0];
}

export function DistrictPlacesScreen() {
  const { activeDistrictId, setScreen, openPlace, favorites, toggleFavorite } = useApp();
  const { data: districts = [], isLoading } = useDistricts();
  const district = districts.find((d) => d.id === activeDistrictId);
  if (isLoading && !district)
    return <div className="p-6 text-sm text-muted-foreground">Loading district…</div>;
  if (!district) return null;

  const majorPlace = pickMajorPlace(district.places);
  const otherPlaces = majorPlace
    ? [...district.places]
        .filter((p) => p.id !== majorPlace.id)
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    : [];

  const isMajorFav = majorPlace ? favorites.includes(majorPlace.id) : false;

  return (
    <div className="flex flex-col gap-6 pb-10">
      {/* Hero */}
      <div className="relative h-56 w-full overflow-hidden md:h-72 md:rounded-b-3xl">
        <LazyImage
          src={district.cover}
          alt={district.name}
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/85" />

        <button
          onClick={() => setScreen("districts")}
          aria-label="Back to districts"
          className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-soft backdrop-blur transition hover:bg-white"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-8">
          <nav className="mb-2 text-[11px] uppercase tracking-[0.18em] text-white/75">
            <button onClick={() => setScreen("districts")} className="hover:underline">
              Districts
            </button>
            <span className="mx-1">/</span>
            <span className="text-white">{district.name}</span>
          </nav>
          <h1 className="font-display text-3xl font-semibold leading-tight md:text-4xl">
            {district.name}
          </h1>
          <p className="mt-1 max-w-xl text-sm text-white/85">{district.tagline}</p>
        </div>
      </div>

      <p className="max-w-3xl px-5 text-sm leading-relaxed text-foreground/85 md:text-base">
        {district.blurb}
      </p>

      {/* Highlighted Major Landmark Spotlight */}
      {majorPlace && (
        <section className="px-5">
          <div className="mb-3 flex items-center gap-2">
            <Crown className="h-4 w-4 text-[color:var(--saffron-deep)]" />
            <h2 className="font-display text-xl font-semibold">
              Major Landmark in {district.name}
            </h2>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => {
              openPlace(district.id, majorPlace.id);
              if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openPlace(district.id, majorPlace.id);
                if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="group relative grid cursor-pointer grid-cols-1 overflow-hidden rounded-3xl border-2 border-[color:var(--saffron)]/60 bg-card shadow-warm transition-all hover:border-[color:var(--saffron)] md:grid-cols-12"
          >
            <div className="relative h-64 overflow-hidden md:col-span-6 md:h-auto md:min-h-[290px]">
              <LazyImage
                src={majorPlace.image}
                alt={majorPlace.name}
                className="h-full w-full transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-warm px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[color:var(--ink)] shadow-warm">
                <Crown className="h-3.5 w-3.5" />
                Major Landmark
              </span>
              {majorPlace.rating != null && (
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-1 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                  <Star className="h-3.5 w-3.5 fill-[color:var(--saffron)] text-[color:var(--saffron)]" />
                  {majorPlace.rating.toFixed(1)}
                </span>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  void toggleFavorite(majorPlace.id);
                }}
                aria-label="Save"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-soft backdrop-blur transition hover:bg-white"
              >
                <Heart
                  className={`h-4 w-4 ${
                    isMajorFav
                      ? "fill-[color:var(--saffron-deep)] text-[color:var(--saffron-deep)]"
                      : "text-[color:var(--ink)]"
                  }`}
                />
              </button>
            </div>

            <div className="flex flex-col justify-center gap-3 p-6 md:col-span-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--saffron-deep)]">
                Must-Visit Highlight · {district.name}
              </p>
              <h3 className="font-display text-2xl font-semibold leading-tight md:text-3xl">
                {majorPlace.name}
              </h3>
              <p className="text-sm leading-relaxed text-foreground/80 md:text-base">
                {majorPlace.shortDescription || majorPlace.description}
              </p>
              {majorPlace.tags && majorPlace.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {majorPlace.tags.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[color:var(--saffron)]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--saffron-deep)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              <div className="pt-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-gradient-warm px-5 py-2.5 text-xs font-semibold text-[color:var(--ink)] shadow-warm transition group-hover:translate-x-0.5">
                  Read History &amp; Nearby Gems
                  <ChevronRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Remaining Places & Underrated Gems */}
      {otherPlaces.length > 0 && (
        <section className="px-5">
          <h2 className="mb-3 font-display text-lg font-semibold">
            More Major Places &amp; Underrated Gems ({otherPlaces.length})
          </h2>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {otherPlaces.map((p) => {
              const isFav = favorites.includes(p.id);
              return (
                <div
                  key={p.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    openPlace(district.id, p.id);
                    if (typeof window !== "undefined")
                      window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openPlace(district.id, p.id);
                      if (typeof window !== "undefined")
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  className="group relative flex cursor-pointer gap-3 overflow-hidden rounded-2xl border border-border/60 bg-card text-left shadow-soft transition-all hover:border-[color:var(--saffron)] active:scale-[0.99]"
                >
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden">
                    <LazyImage src={p.image} alt={p.name} className="h-full w-full" />
                    {p.isHidden && (
                      <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-0.5 rounded-full bg-[color:var(--teal-deep)]/95 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-white">
                        <Sparkles className="h-2.5 w-2.5" />
                        Hidden
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-center gap-1 py-2 pr-2">
                    <h3 className="font-display text-base font-semibold leading-tight">{p.name}</h3>
                    <p className="line-clamp-2 text-xs text-muted-foreground">
                      {p.shortDescription}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      {p.rating != null && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[color:var(--saffron-deep)]">
                          <Star className="h-3 w-3 fill-current" />
                          {p.rating.toFixed(1)}
                        </span>
                      )}
                      {p.tags?.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-[color:var(--saffron)]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--saffron-deep)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-between py-2.5 pr-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        void toggleFavorite(p.id);
                      }}
                      aria-label="Save"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-muted/60 transition hover:bg-muted"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isFav
                            ? "fill-[color:var(--saffron-deep)] text-[color:var(--saffron-deep)]"
                            : "text-muted-foreground"
                        }`}
                      />
                    </button>
                    <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
