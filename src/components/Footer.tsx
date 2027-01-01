import { MapPin, Compass, Heart, CalendarHeart, Landmark, Map } from "lucide-react";
import { useApp } from "@/lib/app-state";
import { CATEGORIES } from "@/data/destinations";
import logo from "@/assets/logo.png";

export function Footer() {
  const { setScreen, setCategory, setSearchQuery } = useApp();

  const go = (screen: Parameters<typeof setScreen>[0]) => {
    setScreen(screen);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-12 border-t border-border/70 bg-[color:var(--ink)] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-12 md:px-10">
        {/* Brand */}
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Unseen Andhra"
              className="h-11 w-11 rounded-xl object-cover ring-1 ring-white/20"
            />
            <div>
              <p className="font-display text-xl font-semibold leading-none">
                Unseen <span className="text-[color:var(--saffron)]">Andhra</span>
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/60">
                Andhra Pradesh Heritage & Travel Guide
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
            Discover hidden temples, misty Eastern Ghats hill stations, ancient forts, sacred
            jatharas, and living tribal traditions across all 26 districts of Andhra Pradesh.
          </p>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-[color:var(--saffron)]">
            <MapPin className="h-3.5 w-3.5" />
            Andhra Pradesh, India · 26 Districts · 201 Major Places
          </p>
        </div>

        {/* Navigation */}
        <div className="md:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            <li>
              <button
                onClick={() => go("home")}
                className="inline-flex items-center gap-2 hover:text-[color:var(--saffron)]"
              >
                <Compass className="h-3.5 w-3.5" /> Home
              </button>
            </li>
            <li>
              <button
                onClick={() => go("districts")}
                className="inline-flex items-center gap-2 hover:text-[color:var(--saffron)]"
              >
                <Map className="h-3.5 w-3.5" /> All 26 Districts
              </button>
            </li>
            <li>
              <button
                onClick={() => go("explore")}
                className="inline-flex items-center gap-2 hover:text-[color:var(--saffron)]"
              >
                <Compass className="h-3.5 w-3.5" /> Destinations
              </button>
            </li>
            <li>
              <button
                onClick={() => go("heritage")}
                className="inline-flex items-center gap-2 hover:text-[color:var(--saffron)]"
              >
                <Landmark className="h-3.5 w-3.5" /> Heritage Explorer
              </button>
            </li>
            <li>
              <button
                onClick={() => go("festivals")}
                className="inline-flex items-center gap-2 hover:text-[color:var(--saffron)]"
              >
                <CalendarHeart className="h-3.5 w-3.5" /> Festivals & Jatharas
              </button>
            </li>
            <li>
              <button
                onClick={() => go("favorites")}
                className="inline-flex items-center gap-2 hover:text-[color:var(--saffron)]"
              >
                <Heart className="h-3.5 w-3.5" /> Saved Places
              </button>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div className="md:col-span-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
            Categories
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-white/80 sm:grid-cols-2 md:grid-cols-1">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => {
                    setCategory(c.id);
                    setSearchQuery("");
                    go("explore");
                  }}
                  className="hover:text-[color:var(--saffron)]"
                >
                  {c.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => go("about-andhra")}
                className="hover:text-[color:var(--saffron)]"
              >
                About Andhra Pradesh
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-4 text-xs text-white/55 sm:flex-row md:px-10">
          <p>© {new Date().getFullYear()} Unseen Andhra. All rights reserved.</p>
          <p>Responsible Cultural &amp; Eco-Tourism Platform</p>
        </div>
      </div>
    </footer>
  );
}
