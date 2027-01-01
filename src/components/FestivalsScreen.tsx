import { CalendarHeart, MapPin } from "lucide-react";
import { FESTIVALS } from "@/data/destinations";

export function FestivalsScreen() {
  return (
    <div className="flex flex-col gap-4 pb-6">
      <header className="px-5 pt-6">
        <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">Living calendar</p>
        <h1 className="font-display text-2xl font-semibold">Festivals & Jatharas</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Centuries-old gatherings, tribal rituals and temple processions across Andhra.
        </p>
      </header>

      <div className="relative mx-auto w-full max-w-3xl px-5">
        {/* Timeline line */}
        <div className="absolute left-9 top-2 bottom-2 w-px bg-gradient-to-b from-[color:var(--saffron)] via-[color:var(--saffron-deep)] to-[color:var(--teal-deep)]" />

        <ul className="space-y-4">
          {FESTIVALS.map((f, i) => (
            <li key={f.id} className="relative pl-12">
              <span
                className={`absolute left-6 top-5 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full text-white shadow-warm ${
                  i % 2 === 0
                    ? "bg-gradient-warm text-[color:var(--ink)]"
                    : "bg-[color:var(--teal-deep)]"
                }`}
              >
                <CalendarHeart className="h-3.5 w-3.5" />
              </span>
              <article className="rounded-2xl border border-border bg-card p-4 shadow-soft">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[color:var(--canvas-warm)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--saffron-deep)]">
                    {f.category}
                  </span>
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {f.approximate}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold leading-tight">{f.name}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {f.location} · {f.month}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/85">{f.description}</p>
                <p className="mt-2 border-l-2 border-[color:var(--saffron)] pl-3 text-xs italic text-muted-foreground">
                  {f.history}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
