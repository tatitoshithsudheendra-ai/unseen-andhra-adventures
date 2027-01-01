import { useState } from "react";
import {
  Mail,
  User,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Compass,
  Loader2,
} from "lucide-react";
import { useApp } from "@/lib/app-state";
import logo from "@/assets/logo.png";
import authBg from "@/assets/auth-bg.jpg";

export function AuthScreen() {
  const { signInWithPassword, signUpWithPassword, signInWithGoogle, continueAsGuest, setScreen } =
    useApp();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (!email.trim() || !password) {
      setError("Please enter both your email and password.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      const res =
        mode === "signin"
          ? await signInWithPassword(email, password)
          : await signUpWithPassword(name, email, password);
      if (res.error) {
        setError(res.error);
      } else {
        setScreen("home");
      }
    } finally {
      setLoading(false);
    }
  };

  const onGoogle = async () => {
    setError(null);
    setNotice(null);
    setGoogleLoading(true);
    try {
      const res = await signInWithGoogle();
      if (res.error) setError(res.error);
      else setScreen("home");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background video */}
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
      {/* Overlays */}
      <div className="absolute inset-0 bg-black/55" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      {/* Back to website */}
      <button
        type="button"
        onClick={() => setScreen("home")}
        className="absolute left-5 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-black/60"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to website
      </button>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 py-16">
        <div className="mb-6 flex flex-col items-center text-center animate-float-up">
          <img
            src={logo}
            alt="Unseen Andhra"
            className="h-24 w-24 rounded-2xl object-cover shadow-warm ring-1 ring-white/20"
          />
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white">
            Unseen <span className="text-[color:var(--saffron)]">Andhra</span>
          </h1>
          <p className="mt-2 max-w-xs text-sm text-white/80">
            Sign in to sync your saved destinations across devices.
          </p>
        </div>

        <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl shadow-2xl animate-float-up">
          {/* Tabs */}
          <div className="mb-5 grid grid-cols-2 rounded-full bg-black/30 p-1 text-sm">
            {(["signin", "signup"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setError(null);
                  setNotice(null);
                }}
                className={`rounded-full py-2 font-medium transition-all ${
                  mode === m
                    ? "bg-[color:var(--saffron)] text-[color:var(--ink)] shadow-warm"
                    : "text-white/80"
                }`}
              >
                {m === "signin" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="space-y-3">
            {mode === "signup" && (
              <Field
                icon={<User className="h-4 w-4" />}
                placeholder="Your name"
                value={name}
                onChange={setName}
              />
            )}
            <Field
              icon={<Mail className="h-4 w-4" />}
              placeholder="Email address"
              type="email"
              value={email}
              onChange={setEmail}
            />
            <Field
              icon={<Lock className="h-4 w-4" />}
              placeholder={mode === "signup" ? "Password (unique, 8+ chars)" : "Password"}
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={setPassword}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-white/70 transition hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
            />

            {error && (
              <p className="rounded-xl border border-red-400/40 bg-red-500/20 px-3 py-2 text-xs text-red-100">
                {error}
              </p>
            )}
            {notice && (
              <p className="rounded-xl border border-emerald-400/40 bg-emerald-500/20 px-3 py-2 text-xs text-emerald-100">
                {notice}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || googleLoading}
              className="group mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-warm px-4 py-3 text-sm font-semibold text-[color:var(--ink)] shadow-warm transition-transform active:scale-[0.98] disabled:opacity-70"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              {mode === "signin" ? "Sign In" : "Create account"}
              {!loading && (
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              )}
            </button>
          </form>

          <div className="my-4 flex items-center gap-3 text-[11px] uppercase tracking-wider text-white/50">
            <span className="h-px flex-1 bg-white/15" />
            or
            <span className="h-px flex-1 bg-white/15" />
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => void onGoogle()}
              disabled={loading || googleLoading}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white px-4 py-2.5 text-xs font-semibold text-[color:var(--ink)] shadow-soft transition hover:bg-white/90 disabled:opacity-70"
            >
              {googleLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <span className="text-sm font-bold text-[#4285F4]">G</span>
              )}
              Continue with Google
            </button>

            <button
              type="button"
              onClick={() => {
                continueAsGuest(name);
                setScreen("home");
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <Compass className="h-4 w-4 text-[color:var(--saffron)]" />
              Explore as Guest
            </button>
          </div>

          <p className="mt-4 text-center text-xs text-white/70">
            {mode === "signin" ? "New here? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "signin" ? "signup" : "signin");
                setError(null);
                setNotice(null);
              }}
              className="font-semibold text-[color:var(--saffron)] underline-offset-2 hover:underline"
            >
              {mode === "signin" ? "Create account" : "Sign in"}
            </button>
          </p>
        </div>

        <p className="relative z-10 mt-6 text-center text-[11px] uppercase tracking-[0.18em] text-white/60">
          A digital pilgrimage · est. 2026
        </p>
      </div>
    </div>
  );
}

function Field({
  icon,
  placeholder,
  type = "text",
  value,
  onChange,
  rightElement,
}: {
  icon: React.ReactNode;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  rightElement?: React.ReactNode;
}) {
  return (
    <label className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur transition focus-within:border-[color:var(--saffron)] focus-within:bg-white/15">
      <span className="text-white/70">{icon}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-white placeholder:text-white/60 focus:outline-none"
      />
      {rightElement}
    </label>
  );
}
