import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Heart, Pause, Share2, Star, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { useDistricts } from "@/hooks/useDistricts";
import { useApp } from "@/lib/app-state";
import { LazyImage } from "./LazyImage";
import { RouteCard } from "./InteractiveMap";
import { NearbyGemsSection } from "./NearbyGemsSection";
import { sharePlace } from "@/lib/share";

export function PlaceDetailScreen() {
  const { activeDistrictId, activePlaceId, setScreen, favorites, toggleFavorite } = useApp();
  const { data: districts = [] } = useDistricts();
  const district = districts.find((d) => d.id === activeDistrictId);
  const place = district?.places.find((p) => p.id === activePlaceId);

  const [speaking, setSpeaking] = useState(false);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Stop any pending speech when navigating away.
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!district || !place) return null;

  const isFav = favorites.includes(place.id);

  const handleToggleFav = async () => {
    await toggleFavorite(place.id);
    toast.success(isFav ? `Removed ${place.name} from saved` : `Saved ${place.name}`);
  };

  const toggleSpeech = () => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      toast.error("Your browser does not support voice narration.");
      return;
    }
    const synth = window.speechSynthesis;

    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }

    synth.cancel();
    const text = `${place.name}. ${place.description}`;
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    u.pitch = 1;
    u.lang = "en-IN";
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    utterRef.current = u;
    synth.speak(u);
    setSpeaking(true);
  };

  return (
    <div className="pb-8">
      {/* Hero */}
      <div className="relative h-80 w-full overflow-hidden md:h-96 md:rounded-b-3xl">
        <LazyImage src={place.image} alt={place.name} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/85" />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <button
            onClick={() => setScreen("district")}
            aria-label="Back"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-soft backdrop-blur transition hover:bg-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            <button
              onClick={handleToggleFav}
              aria-label="Save"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-soft backdrop-blur transition hover:bg-white"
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
                  name: place.name,
                  description: place.shortDescription || place.description,
                  lat: place.latitude,
                  lng: place.longitude,
                })
              }
              aria-label="Share"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-soft backdrop-blur transition hover:bg-white"
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-8">
          {/* Breadcrumb */}
          <nav className="mb-2 text-[11px] uppercase tracking-[0.18em] text-white/75">
            <button onClick={() => setScreen("districts")} className="hover:underline">
              Districts
            </button>
            <span className="mx-1">/</span>
            <button onClick={() => setScreen("district")} className="hover:underline">
              {district.name}
            </button>
            <span className="mx-1">/</span>
            <span className="text-white">{place.name}</span>
          </nav>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-3xl font-semibold leading-tight md:text-4xl">
              {place.name}
            </h1>
            {place.rating != null && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[color:var(--saffron)] px-2.5 py-0.5 text-xs font-semibold text-[color:var(--ink)]">
                <Star className="h-3.5 w-3.5 fill-current" />
                {place.rating.toFixed(1)}
              </span>
            )}
          </div>
          <p className="mt-1 max-w-xl text-sm text-white/90">{place.shortDescription}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 px-5 pt-5 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          {/* AI Voice Guide CTA */}
          <button
            onClick={toggleSpeech}
            className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 shadow-soft transition ${
              speaking
                ? "border-[color:var(--teal-deep)] bg-[color:var(--teal-deep)] text-white"
                : "border-border bg-card hover:border-[color:var(--saffron)]"
            }`}
          >
            <span className="flex items-center gap-3">
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full ${
                  speaking ? "bg-white/20" : "bg-gradient-warm text-[color:var(--ink)]"
                }`}
              >
                {speaking ? <Pause className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </span>
              <span className="text-left">
                <span className="block font-display text-base font-semibold">
                  {speaking ? "Pause narration" : "Listen — AI Voice Guide"}
                </span>
                <span
                  className={`block text-xs ${speaking ? "text-white/80" : "text-muted-foreground"}`}
                >
                  {speaking ? "Tap to stop" : "Hear the story of this place"}
                </span>
              </span>
            </span>
            {speaking && (
              <span className="flex gap-0.5">
                <span className="h-4 w-1 animate-pulse rounded-full bg-white/90" />
                <span className="h-5 w-1 animate-pulse rounded-full bg-white/90 [animation-delay:120ms]" />
                <span className="h-3 w-1 animate-pulse rounded-full bg-white/90 [animation-delay:240ms]" />
              </span>
            )}
          </button>

          {/* Description */}
          <article className="rounded-3xl border border-border bg-card p-5 shadow-soft">
            <h2 className="mb-2 font-display text-lg font-semibold">History &amp; Story</h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/85 md:text-base">
              {place.description}
            </p>
            {place.tags && place.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {place.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-[color:var(--saffron)]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[color:var(--saffron-deep)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </article>

          <button
            onClick={() => setScreen("district")}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground shadow-soft transition hover:border-[color:var(--saffron)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {district.name}
          </button>
        </div>

        {place.latitude != null && place.longitude != null && (
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <RouteCard
                lat={place.latitude}
                lng={place.longitude}
                name={place.name}
                region={district.name}
              />
            </div>
          </div>
        )}
      </div>

      <NearbyGemsSection
        lat={place.latitude}
        lng={place.longitude}
        currentId={place.id}
        currentName={place.name}
        districtId={district.id}
      />
    </div>
  );
}
