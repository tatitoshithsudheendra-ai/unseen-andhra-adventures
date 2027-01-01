import { ArrowLeft, Heart, MapPin, Share2, Clock, BookOpen, Sparkles, Users } from "lucide-react";
import { toast } from "sonner";
import { DESTINATIONS, CATEGORIES } from "@/data/destinations";
import { useApp } from "@/lib/app-state";
import { RouteCard } from "./InteractiveMap";
import { NearbyGemsSection } from "./NearbyGemsSection";
import { sharePlace } from "@/lib/share";

export function DetailScreen() {
  const { activeDestinationId, closeDestination, favorites, toggleFavorite } = useApp();
  const d = DESTINATIONS.find((x) => x.id === activeDestinationId);
  if (!d) return null;
  const isFav = favorites.includes(d.id);
  const cat = CATEGORIES.find((c) => c.id === d.category);

  const handleToggleFav = async () => {
    await toggleFavorite(d.id);
    toast.success(isFav ? `Removed ${d.name} from saved` : `Saved ${d.name}`);
  };

  return (
    <div className="pb-8">
      {/* Hero */}
      <div className="relative h-72 w-full overflow-hidden md:h-96 md:rounded-b-3xl">
        <img src={d.image} alt={d.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <button
            onClick={closeDestination}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/85 backdrop-blur shadow-soft transition hover:bg-white"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            <button
              onClick={handleToggleFav}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/85 backdrop-blur shadow-soft transition hover:bg-white"
              aria-label="Save"
            >
              <Heart
                className={`h-5 w-5 ${
                  isFav ? "fill-[color:var(--saffron-deep)] text-[color:var(--saffron-deep)]" : ""
                }`}
              />
            </button>
            <button
              onClick={() =>
                void sharePlace({
                  name: d.name,
                  description: d.shortDescription,
                  lat: d.coordinates.lat,
                  lng: d.coordinates.lng,
                })
              }
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/85 backdrop-blur shadow-soft transition hover:bg-white"
              aria-label="Share"
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-8">
          <span className="inline-flex rounded-full bg-[color:var(--saffron)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ink)]">
            {cat?.label}
          </span>
          <h1 className="mt-2 font-display text-3xl font-semibold leading-tight md:text-4xl">
            {d.name}
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-white/90">
            <MapPin className="h-4 w-4" />
            {d.region}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 px-5 pt-5 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <p className="text-sm leading-relaxed text-foreground/85 md:text-base">{d.description}</p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <Section
              icon={<BookOpen className="h-4 w-4" />}
              title="Historical Depth"
              text={d.historicalDepth}
              accent="saffron"
            />
            <Section
              icon={<Sparkles className="h-4 w-4" />}
              title="Cultural Significance"
              text={d.culturalSignificance}
              accent="teal"
            />
            <Section
              icon={<Users className="h-4 w-4" />}
              title="Local Traditions"
              text={d.localTraditions}
              accent="saffron"
            />
            <Section
              icon={<Clock className="h-4 w-4" />}
              title="Best Visiting Times"
              text={d.bestVisitingTimes}
              accent="teal"
            />
          </div>
        </div>

        {/* Interactive Map */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <RouteCard
              lat={d.coordinates.lat}
              lng={d.coordinates.lng}
              name={d.name}
              region={d.region}
            />
          </div>
        </div>
      </div>

      <NearbyGemsSection
        lat={d.coordinates.lat}
        lng={d.coordinates.lng}
        currentId={d.id}
        currentName={d.name}
      />
    </div>
  );
}

function Section({
  icon,
  title,
  text,
  accent,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  accent: "saffron" | "teal";
}) {
  return (
    <section className="rounded-3xl border border-border bg-card p-4 shadow-soft">
      <div className="mb-2 flex items-center gap-2">
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full text-white ${
            accent === "teal"
              ? "bg-[color:var(--teal-deep)]"
              : "bg-gradient-warm text-[color:var(--ink)]"
          }`}
        >
          {icon}
        </span>
        <h3 className="font-display text-base font-semibold">{title}</h3>
      </div>
      <p className="text-sm leading-relaxed text-foreground/80">{text}</p>
    </section>
  );
}
