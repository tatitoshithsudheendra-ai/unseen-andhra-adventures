import {
  Home,
  Compass,
  CalendarHeart,
  Heart,
  Landmark,
  Map,
  Download,
  LogOut,
  LogIn,
} from "lucide-react";
import { useApp } from "@/lib/app-state";
import { usePwaInstall } from "@/lib/pwa";
import logo from "@/assets/logo.png";

const TABS = [
  { id: "home", label: "Home", Icon: Home },
  { id: "districts", label: "Districts", Icon: Map },
  { id: "explore", label: "Explore", Icon: Compass },
  { id: "heritage", label: "Heritage", Icon: Landmark },
  { id: "festivals", label: "Festivals", Icon: CalendarHeart },
  { id: "favorites", label: "Saved", Icon: Heart },
] as const;

export function TopNav() {
  const { screen, setScreen, user, signOut, favorites } = useApp();
  const { canInstall, installApp } = usePwaInstall();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-[color:var(--card)]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-10">
        <button
          onClick={() => setScreen("home")}
          className="flex items-center gap-3 text-left transition-opacity hover:opacity-90"
        >
          <img
            src={logo}
            alt="Unseen Andhra"
            className="h-10 w-10 rounded-xl object-cover shadow-soft"
          />
          <div>
            <p className="font-display text-lg font-semibold leading-none md:text-xl">
              Unseen <span className="text-[color:var(--saffron-deep)]">Andhra</span>
            </p>
            <p className="mt-0.5 hidden text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:block">
              Andhra Pradesh Travel Guide
            </p>
          </div>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {TABS.map(({ id, label, Icon }) => {
            const active =
              screen === id ||
              (id === "explore" && screen === "detail") ||
              (id === "districts" &&
                (screen === "district" || screen === "place" || screen === "about-andhra"));
            return (
              <button
                key={id}
                onClick={() => setScreen(id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all lg:px-4 lg:text-sm ${
                  active
                    ? "bg-gradient-warm text-[color:var(--ink)] shadow-warm"
                    : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
                {id === "favorites" && favorites.length > 0 && (
                  <span
                    className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                      active
                        ? "bg-[color:var(--ink)]/15 text-[color:var(--ink)]"
                        : "bg-[color:var(--saffron)]/20 text-[color:var(--saffron-deep)]"
                    }`}
                  >
                    {favorites.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {canInstall && (
            <button
              onClick={() => void installApp()}
              className="hidden items-center gap-1.5 rounded-full bg-[color:var(--teal-deep)] px-3.5 py-2 text-xs font-semibold text-white shadow-soft transition hover:opacity-95 lg:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              Install
            </button>
          )}
          {user ? (
            <>
              <span className="hidden max-w-[140px] truncate whitespace-nowrap rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground/80 lg:inline-flex">
                {user.name}
              </span>
              <button
                onClick={() => void signOut()}
                aria-label="Sign out"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-muted-foreground shadow-soft transition hover:text-[color:var(--saffron-deep)]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <button
              onClick={() => setScreen("auth")}
              className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--ink)] px-4 py-2 text-xs font-semibold text-white shadow-soft transition hover:opacity-90"
            >
              <LogIn className="h-3.5 w-3.5" />
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
