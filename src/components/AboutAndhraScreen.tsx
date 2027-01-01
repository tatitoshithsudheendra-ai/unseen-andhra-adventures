import { ArrowLeft, Music, Palette, Sparkles } from "lucide-react";
import { useApp } from "@/lib/app-state";
import { LazyImage } from "./LazyImage";

/**
 * AboutAndhraScreen — long-form cultural primer covering heritage, arts,
 * and traditions of Andhra Pradesh.
 */
export function AboutAndhraScreen() {
  const { setScreen } = useApp();

  return (
    <div className="pb-8">
      <div className="relative h-60 w-full overflow-hidden md:h-80 md:rounded-b-3xl">
        <LazyImage
          src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=70"
          alt="Andhra Pradesh culture"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/85" />
        <button
          onClick={() => setScreen("districts")}
          aria-label="Back"
          className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-soft backdrop-blur"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/80">Culture</p>
          <h1 className="font-display text-3xl font-semibold">About Andhra Pradesh</h1>
        </div>
      </div>

      <div className="space-y-5 px-5 pt-5">
        <p className="text-sm leading-relaxed text-foreground/85">
          Stretching from the Eastern Ghats to a 974-km Bay of Bengal coastline, Andhra Pradesh is a
          land where Telugu — one of India&apos;s oldest classical languages — has shaped temple
          architecture, court poetry and screen drama for more than a thousand years.
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Section
            icon={<Sparkles className="h-4 w-4" />}
            title="Heritage"
            text="From the Satavahanas at Amaravathi to the Vijayanagara emperors at Lepakshi and Penukonda, Andhra has been a cradle of dynasties whose temples, forts and stupas still anchor everyday life."
          />
          <Section
            icon={<Music className="h-4 w-4" />}
            title="Performing Arts"
            text="Kuchipudi — the only Indian classical dance to retain its theatrical, dance-drama lineage — was born in a Krishna-district village of the same name. Burra Katha balladeers and Harikatha storytellers still tour rural fairs."
          />
          <Section
            icon={<Palette className="h-4 w-4" />}
            title="Crafts"
            text="GI-tagged Kondapalli wooden toys, Etikoppaka lacquerware, Mangalagiri cotton sarees and Kalamkari hand-painted textiles each carry centuries of village-led innovation."
          />
        </div>
      </div>
    </div>
  );
}

function Section({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <section className="rounded-3xl border border-border bg-card p-4 shadow-soft">
      <div className="mb-2 flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-warm text-[color:var(--ink)]">
          {icon}
        </span>
        <h3 className="font-display text-base font-semibold">{title}</h3>
      </div>
      <p className="text-sm leading-relaxed text-foreground/80">{text}</p>
    </section>
  );
}
