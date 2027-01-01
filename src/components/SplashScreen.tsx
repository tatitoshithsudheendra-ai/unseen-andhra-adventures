import logo from "@/assets/logo.png";
import authBg from "@/assets/auth-bg.jpg";

export function SplashScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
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
      <div className="absolute inset-0 bg-black/55" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <button
          onClick={onEnter}
          aria-label="Enter Unseen Andhra"
          className="group flex flex-col items-center animate-float-up focus:outline-none"
        >
          <span className="relative">
            <span className="absolute inset-0 -m-3 rounded-[2rem] bg-[color:var(--saffron)]/30 blur-2xl transition-all group-hover:bg-[color:var(--saffron)]/50" />
            <img
              src={logo}
              alt="Unseen Andhra"
              className="relative h-36 w-36 rounded-[2rem] object-cover shadow-warm ring-1 ring-white/25 transition-transform group-hover:scale-105 group-active:scale-95"
            />
          </span>
          <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight text-white">
            Unseen <span className="text-[color:var(--saffron)]">Andhra</span>
          </h1>
          <p className="mt-3 max-w-xs text-sm text-white/80">
            A digital pilgrimage through hidden temples, misty hills, and tribal trails.
          </p>
          <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-warm px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--ink)] shadow-warm transition group-hover:scale-105">
            Explore Unseen Andhra →
          </span>
        </button>

        <p className="absolute bottom-6 text-[11px] uppercase tracking-[0.18em] text-white/60">
          est. 2026
        </p>
      </div>
    </div>
  );
}
