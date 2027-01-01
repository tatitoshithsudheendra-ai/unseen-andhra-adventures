import { useState } from "react";
import {
  Landmark,
  Mountain,
  Waves,
  Castle,
  TreePine,
  Search,
  Map,
  ChevronRight,
  MapPin,
  Volume2,
  Navigation,
  BookOpen,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { CATEGORIES, DESTINATIONS } from "@/data/destinations";
import { DestinationCard } from "./DestinationCard";
import { LazyImage } from "./LazyImage";
import { useApp } from "@/lib/app-state";
import { useDistricts } from "@/hooks/useDistricts";
import authBg from "@/assets/auth-bg.jpg";

const ICONS: Record<string, LucideIcon> = {
  Landmark,
  Mountain,
  Waves,
  Castle,
  TreePine,
};

export function HomeScreen() {
  const { setScreen, setCategory, setSearchQuery, setActiveDistrictId } = useApp();
  const { data: districts = [] } = useDistricts();
  const [heroInput, setHeroInput] = useState("");

  const featured = DESTINATIONS.filter((d) => d.featured);
  const totalPlaces = districts.reduce((n, d) => n + d.places.length, 0);
  const SPOTLIGHT_ORDER = [
    "tirupati",
    "vizag",
    "ysr-kadapa",
    "alluri-sitharama-raju",
    "anantapur",
    "krishna",
  ];
  const spotlightDistricts = SPOTLIGHT_ORDER.map((id) => districts.find((d) => d.id === id)).filter(
    (d): d is NonNullable<typeof d> => Boolean(d),
  );
  if (spotlightDistricts.length < 6) {
    for (const d of districts) {
      if (spotlightDistricts.length >= 6) break;
      if (!spotlightDistricts.some((s) => s.id === d.id)) spotlightDistricts.push(d);
    }
  }

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCategory(null);
    setSearchQuery(heroInput.trim());
    setScreen("explore");
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToTop = () => {
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col">
      {/* Full-Width Website Hero */}
      <section className="relative flex min-h-[520px] w-full items-center overflow-hidden md:min-h-[600px]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/auth-bg.mp4"
          poster={authBg}
          preload="metadata"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/80" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start px-5 py-16 text-white md:px-10 md:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--saffron)] backdrop-blur-md">
            History · Heritage · Underrated Gems Nearby
          </span>

          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            History of Famous Places &amp; the{" "}
            <span className="text-[color:var(--saffron)]">Hidden Gems</span> Nearby
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base md:text-lg">
            Read the real history behind Andhra Pradesh&apos;s iconic landmarks — and immediately
            discover underrated temples, caves, forts, and waterfalls just kilometers away.
          </p>

          {/* Hero Search Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="mt-8 flex w-full max-w-2xl flex-col gap-2 rounded-2xl border border-white/20 bg-white/95 p-2 shadow-2xl backdrop-blur sm:flex-row sm:items-center sm:rounded-full"
          >
            <label className="flex flex-1 items-center gap-2.5 px-3 py-2 text-[color:var(--ink)]">
              <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
              <input
                type="text"
                value={heroInput}
                onChange={(e) => setHeroInput(e.target.value)}
                placeholder="Search destinations, temples, hill stations, or districts…"
                className="w-full bg-transparent text-sm text-[color:var(--ink)] placeholder:text-muted-foreground focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-warm px-6 py-3 text-sm font-semibold text-[color:var(--ink)] shadow-warm transition hover:opacity-95 sm:rounded-full"
            >
              Explore
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Quick CTAs */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                setCategory("hills");
                setSearchQuery("");
                setScreen("explore");
                scrollToTop();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/25"
            >
              Misty Hill Stations →
            </button>
            <button
              onClick={() => {
                setScreen("districts");
                scrollToTop();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/25"
            >
              <Map className="h-3.5 w-3.5" />
              Browse {districts.length || 26} Districts
            </button>
          </div>

          {/* Stats strip */}
          <div className="mt-10 grid w-full max-w-2xl grid-cols-3 gap-4 border-t border-white/20 pt-6">
            <Stat value={String(districts.length || 26)} label="Districts" />
            <Stat value={String(totalPlaces || 201)} label="Major Places" />
            <Stat value={String(DESTINATIONS.length)} label="Curated Guides" />
          </div>
        </div>
      </section>

      {/* Featured Hidden Gems */}
      <section className="mx-auto w-full max-w-7xl px-5 pt-14 md:px-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--saffron-deep)]">
              Start with History
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold md:text-3xl">
              Famous Places &amp; Their Stories
            </h2>
          </div>
          <button
            onClick={() => {
              setCategory(null);
              setSearchQuery("");
              setScreen("explore");
              scrollToTop();
            }}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[color:var(--saffron-deep)] hover:underline"
          >
            View all destinations
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {featured.map((d) => (
            <div key={d.id} className="[&>div]:h-72 [&>div]:w-full">
              <DestinationCard destination={d} variant="featured" />
            </div>
          ))}
        </div>
      </section>

      {/* Explore by Category */}
      <section className="mx-auto w-full max-w-7xl px-5 pt-14 md:px-10">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--teal-deep)]">
            Curated Themes
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold md:text-3xl">
            Explore by Category
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => {
            const Icon = ICONS[c.icon];
            const isTeal = c.tint === "teal";
            return (
              <button
                key={c.id}
                onClick={() => {
                  setCategory(c.id);
                  setSearchQuery("");
                  setScreen("explore");
                  scrollToTop();
                }}
                className="group flex flex-col items-start gap-3 rounded-2xl border border-border/70 bg-card p-5 text-left shadow-soft transition-all hover:-translate-y-0.5 hover:border-[color:var(--saffron)]"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-soft ${
                    isTeal ? "bg-[color:var(--teal-deep)]" : "bg-gradient-warm"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold leading-tight">{c.label}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {DESTINATIONS.filter((d) => d.category === c.id).length} curated guides
                  </p>
                </div>
              </button>
            );
          })}

          <button
            onClick={() => {
              setScreen("festivals");
              scrollToTop();
            }}
            className="flex flex-col items-start gap-3 rounded-2xl bg-[color:var(--ink)] p-5 text-left text-white shadow-warm transition-transform hover:-translate-y-0.5"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--saffron)] text-lg text-[color:var(--ink)]">
              ✦
            </span>
            <div>
              <h3 className="font-display text-base font-semibold leading-tight">
                Festivals &amp; Jatharas
              </h3>
              <p className="mt-1 text-xs text-white/70">Live cultural calendar</p>
            </div>
          </button>
        </div>
      </section>

      {/* Districts Spotlight */}
      {spotlightDistricts.length > 0 && (
        <section className="mx-auto w-full max-w-7xl px-5 pt-14 md:px-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--saffron-deep)]">
                Regional Guide
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold md:text-3xl">
                Explore by District
              </h2>
            </div>
            <button
              onClick={() => {
                setScreen("districts");
                scrollToTop();
              }}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[color:var(--saffron-deep)] hover:underline"
            >
              See all {districts.length} districts
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {spotlightDistricts.map((d) => (
              <button
                key={d.id}
                onClick={() => {
                  setActiveDistrictId(d.id);
                  setScreen("district");
                  scrollToTop();
                }}
                className="group relative h-56 overflow-hidden rounded-3xl text-left shadow-soft transition-transform hover:-translate-y-0.5"
              >
                <LazyImage src={d.cover} alt={d.name} className="absolute inset-0 h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                  <div>
                    <p className="flex items-center gap-1 text-[11px] uppercase tracking-[0.15em] text-white/80">
                      <MapPin className="h-3 w-3" />
                      {d.places.length} spots
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold leading-tight">
                      {d.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-white/85">{d.tagline}</p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--saffron)] text-[color:var(--ink)] shadow-warm transition-transform group-hover:translate-x-0.5">
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Value Proposition Strip */}
      <section className="mx-auto w-full max-w-7xl px-5 pt-14 md:px-10">
        <div className="rounded-3xl border border-border/70 bg-[color:var(--canvas-warm)] p-6 md:p-10">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--teal-deep)]">
              Why Unseen Andhra
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold md:text-3xl">
              Built for meaningful, story-first travel
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Feature
              icon={<BookOpen className="h-5 w-5" />}
              title="History of Famous Places"
              text="Read verified historical depth, royal patronage, legends, and cultural significance behind iconic Andhra landmarks."
            />
            <Feature
              icon={<Navigation className="h-5 w-5" />}
              title="Underrated Places Nearby"
              text="Every famous place automatically highlights lesser-known temples, forts, caves, and valleys nearby with exact distance in km."
            />
            <Feature
              icon={<Volume2 className="h-5 w-5" />}
              title="Maps, Routes & Voice Guide"
              text="Open turn-by-turn Google Maps directions and listen to spoken history narration as you explore."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-2xl font-semibold text-white sm:text-3xl">{value}</p>
      <p className="text-xs uppercase tracking-[0.14em] text-white/70">{label}</p>
    </div>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-soft">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-warm text-[color:var(--ink)] shadow-warm">
        {icon}
      </span>
      <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}
