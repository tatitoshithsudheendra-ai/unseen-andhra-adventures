import { Home, Compass, CalendarHeart, Heart, Landmark, Map } from "lucide-react";
import { useApp } from "@/lib/app-state";

const TABS = [
  { id: "home", label: "Home", Icon: Home },
  { id: "districts", label: "Districts", Icon: Map },
  { id: "explore", label: "Explore", Icon: Compass },
  { id: "heritage", label: "Heritage", Icon: Landmark },
  { id: "festivals", label: "Fests", Icon: CalendarHeart },
  { id: "favorites", label: "Saved", Icon: Heart },
] as const;

export function BottomNav() {
  const { screen, setScreen } = useApp();
  return (
    <nav className="sticky bottom-0 z-30 mt-auto border-t border-border/60 bg-[color:var(--card)]/90 px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 backdrop-blur-xl md:hidden">
      <ul className="mx-auto flex max-w-md items-stretch justify-between">
        {TABS.map(({ id, label, Icon }) => {
          const active =
            screen === id ||
            (id === "explore" && screen === "detail") ||
            (id === "districts" &&
              (screen === "district" || screen === "place" || screen === "about-andhra"));
          return (
            <li key={id} className="flex-1">
              <button
                onClick={() => setScreen(id)}
                className={`group relative flex w-full flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-medium transition-colors ${
                  active ? "text-[color:var(--saffron-deep)]" : "text-muted-foreground"
                }`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl transition-all ${
                    active
                      ? "bg-gradient-warm text-[color:var(--ink)] shadow-warm scale-105"
                      : "bg-transparent"
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 2} />
                </span>
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
