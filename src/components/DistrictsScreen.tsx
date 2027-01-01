import { ChevronRight, Crown, MapPin, Search, X } from "lucide-react";
import { useState } from "react";
import { useDistricts } from "@/hooks/useDistricts";
import { useApp } from "@/lib/app-state";
import { LazyImage } from "./LazyImage";

/**
 * DistrictsScreen — menu page that lets the traveller pick a district.
 * Cards use LazyImage so off-screen tiles never block the first paint.
 */
export function DistrictsScreen() {
  const { setScreen, setActiveDistrictId } = useApp();
  const { data: districts = [], isLoading } = useDistricts();
  const [query, setQuery] = useState("");

  const filtered = districts.filter((d) => d.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="flex flex-col gap-5 pb-6">
      <header className="px-5 pt-6">
        <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">Choose a region</p>
        <h1 className="font-display text-2xl font-semibold">Districts of Andhra</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isLoading
            ? "Loading…"
            : `${districts.length} districts · ${districts.reduce((n, d) => n + d.places.length, 0)} unseen spots`}
        </p>
        <div className="mt-3 flex items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2.5 shadow-soft focus-within:border-[color:var(--saffron)]">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search districts…"
            className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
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
        </div>
      </header>

      <div className="grid grid-cols-1 gap-3 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading &&
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-44 animate-pulse rounded-3xl bg-muted" />
          ))}
        {filtered.map((d) => {
          const highlight = [...d.places].sort((a, b) => {
            if (a.isHidden !== b.isHidden) return a.isHidden ? 1 : -1;
            return (b.rating ?? 0) - (a.rating ?? 0);
          })[0];
          return (
            <button
              key={d.id}
              onClick={() => {
                setActiveDistrictId(d.id);
                setScreen("district");
              }}
              className="group relative h-52 overflow-hidden rounded-3xl text-left shadow-soft transition-transform active:scale-[0.98]"
            >
              <LazyImage src={d.cover} alt={d.name} className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
              {highlight && (
                <span className="absolute left-3.5 top-3.5 inline-flex max-w-[85%] items-center gap-1 truncate rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-[color:var(--saffron)] backdrop-blur-sm">
                  <Crown className="h-3 w-3 shrink-0" />
                  <span className="truncate">{highlight.name}</span>
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-1 text-[11px] uppercase tracking-[0.15em] text-white/80">
                      <MapPin className="h-3 w-3" />
                      {d.places.length} spots
                    </p>
                    <h2 className="mt-1 font-display text-xl font-semibold leading-tight">
                      {d.name}
                    </h2>
                    <p className="mt-0.5 text-xs text-white/85">{d.tagline}</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[color:var(--saffron)] text-[color:var(--ink)] shadow-warm transition-transform group-hover:translate-x-0.5">
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
        {!isLoading && filtered.length === 0 && (
          <p className="col-span-full py-10 text-center text-sm text-muted-foreground">
            No districts match “{query}”
          </p>
        )}
      </div>

      <div className="px-5">
        <button
          onClick={() => setScreen("about-andhra")}
          className="flex w-full items-center justify-between rounded-2xl border border-border bg-card p-4 text-left shadow-soft transition hover:border-[color:var(--saffron)]"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
              Curious about the state?
            </p>
            <h3 className="font-display text-base font-semibold">About Andhra Pradesh</h3>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}
