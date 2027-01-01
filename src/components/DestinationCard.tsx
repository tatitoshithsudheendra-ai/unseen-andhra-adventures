import { Heart, MapPin } from "lucide-react";
import type { Destination } from "@/data/destinations";
import { CATEGORIES } from "@/data/destinations";
import { useApp } from "@/lib/app-state";

export function DestinationCard({
  destination,
  variant = "grid",
}: {
  destination: Destination;
  variant?: "grid" | "featured";
}) {
  const { favorites, toggleFavorite, openDestination } = useApp();
  const isFav = favorites.includes(destination.id);
  const cat = CATEGORIES.find((c) => c.id === destination.category);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openDestination(destination.id);
    }
  };

  if (variant === "featured") {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={() => openDestination(destination.id)}
        onKeyDown={handleKeyDown}
        className="group relative h-56 w-64 shrink-0 cursor-pointer overflow-hidden rounded-3xl text-left shadow-soft transition-transform active:scale-[0.98]"
      >
        <img
          src={destination.image}
          alt={destination.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            void toggleFavorite(destination.id);
          }}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition hover:bg-white/30"
          aria-label="Save"
        >
          <Heart
            className={`h-4 w-4 ${isFav ? "fill-[color:var(--saffron)] text-[color:var(--saffron)]" : "text-white"}`}
          />
        </button>
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <div className="mb-1 inline-flex rounded-full bg-[color:var(--saffron)]/95 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ink)]">
            {cat?.label.split(" ")[0]}
          </div>
          <h3 className="font-display text-lg font-semibold leading-tight">{destination.name}</h3>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-white/85">
            <MapPin className="h-3 w-3" />
            {destination.region}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => openDestination(destination.id)}
      onKeyDown={handleKeyDown}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/60 bg-card text-left shadow-soft transition-transform active:scale-[0.98]"
    >
      <div className="relative h-36 overflow-hidden sm:h-44">
        <img
          src={destination.image}
          alt={destination.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            void toggleFavorite(destination.id);
          }}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 backdrop-blur transition hover:bg-white"
          aria-label="Save"
        >
          <Heart
            className={`h-4 w-4 ${isFav ? "fill-[color:var(--saffron-deep)] text-[color:var(--saffron-deep)]" : "text-[color:var(--ink)]"}`}
          />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="font-display text-base font-semibold leading-tight">{destination.name}</h3>
        <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
          <MapPin className="h-3 w-3" />
          {destination.region}
        </p>
        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
          {destination.shortDescription}
        </p>
      </div>
    </div>
  );
}
