import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
  type User as FirebaseUser,
} from "firebase/auth";
import {
  getFirebaseAuth,
  googleProvider,
  isFirebaseConfigured,
  mapFirebaseAuthError,
} from "@/integrations/firebase/client";

export type AppScreen =
  | "home"
  | "explore"
  | "festivals"
  | "favorites"
  | "detail"
  | "heritage"
  | "districts"
  | "district"
  | "place"
  | "about-andhra"
  | "auth";

export interface AppUser {
  id: string;
  name: string;
  email: string;
  isGuest: boolean;
}

interface AuthResult {
  error?: string;
}

interface AppContextValue {
  user: AppUser | null;
  authReady: boolean;
  firebaseReady: boolean;
  signInWithPassword: (email: string, password: string) => Promise<AuthResult>;
  signUpWithPassword: (name: string, email: string, password: string) => Promise<AuthResult>;
  signInWithGoogle: () => Promise<AuthResult>;
  continueAsGuest: (name?: string) => void;
  signOut: () => Promise<void>;
  screen: AppScreen;
  setScreen: (s: AppScreen) => void;
  activeDestinationId: string | null;
  openDestination: (id: string) => void;
  closeDestination: () => void;
  activeDistrictId: string | null;
  setActiveDistrictId: (id: string | null) => void;
  activePlaceId: string | null;
  setActivePlaceId: (id: string | null) => void;
  openPlace: (districtId: string, placeId: string) => void;
  favorites: string[];
  toggleFavorite: (id: string) => Promise<void>;
  category: string | null;
  setCategory: (c: string | null) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const LS_GUEST = "ua.guest";
const LS_FAV = "ua.favorites";

function readStoredFavorites(): string[] {
  try {
    const raw = localStorage.getItem(LS_FAV);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function readStoredGuest(): AppUser | null {
  try {
    const guestRaw = localStorage.getItem(LS_GUEST);
    return guestRaw ? (JSON.parse(guestRaw) as AppUser) : null;
  } catch {
    return null;
  }
}

function mapFirebaseUser(u: FirebaseUser): AppUser {
  const email = u.email ?? "";
  return {
    id: u.uid,
    name: u.displayName?.trim() || email.split("@")[0] || "Traveller",
    email,
    isGuest: false,
  };
}

function extractFirebaseCode(err: unknown): string | undefined {
  if (err && typeof err === "object" && "code" in err && typeof err.code === "string") {
    return err.code;
  }
  return undefined;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [screen, setScreen] = useState<AppScreen>("home");
  const [activeDestinationId, setActiveDestinationId] = useState<string | null>(null);
  const [activeDistrictId, setActiveDistrictId] = useState<string | null>(null);
  const [activePlaceId, setActivePlaceId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [category, setCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const firebaseReady = isFirebaseConfigured();

  useEffect(() => {
    setFavorites(readStoredFavorites());

    const auth = getFirebaseAuth();
    if (!auth) {
      setUser(readStoredGuest());
      setAuthReady(true);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        try {
          localStorage.removeItem(LS_GUEST);
        } catch {
          // Ignore.
        }
        setUser(mapFirebaseUser(firebaseUser));
      } else {
        setUser(readStoredGuest());
      }
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LS_FAV, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors.
    }
  }, [favorites]);

  const signInWithPassword = async (email: string, password: string): Promise<AuthResult> => {
    const auth = getFirebaseAuth();
    if (!auth) {
      return {
        error:
          "Firebase is not configured yet. Paste your VITE_FIREBASE_* keys into .env and restart the server.",
      };
    }

    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      try {
        localStorage.removeItem(LS_GUEST);
      } catch {
        // Ignore.
      }
      setUser(mapFirebaseUser(cred.user));
      return {};
    } catch (err) {
      return {
        error: mapFirebaseAuthError(
          extractFirebaseCode(err),
          err instanceof Error ? err.message : "Sign-in failed.",
        ),
      };
    }
  };

  const signUpWithPassword = async (
    name: string,
    email: string,
    password: string,
  ): Promise<AuthResult> => {
    const auth = getFirebaseAuth();
    if (!auth) {
      return {
        error:
          "Firebase is not configured yet. Paste your VITE_FIREBASE_* keys into .env and restart the server.",
      };
    }

    try {
      const trimmedEmail = email.trim();
      const displayName = name.trim() || trimmedEmail.split("@")[0];
      const cred = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
      if (displayName) {
        await updateProfile(cred.user, { displayName });
      }
      try {
        localStorage.removeItem(LS_GUEST);
      } catch {
        // Ignore.
      }
      setUser({
        id: cred.user.uid,
        name: displayName,
        email: cred.user.email ?? trimmedEmail,
        isGuest: false,
      });
      return {};
    } catch (err) {
      return {
        error: mapFirebaseAuthError(
          extractFirebaseCode(err),
          err instanceof Error ? err.message : "Sign-up failed.",
        ),
      };
    }
  };

  const signInWithGoogle = async (): Promise<AuthResult> => {
    const auth = getFirebaseAuth();
    if (!auth) {
      return {
        error:
          "Firebase is not configured yet. Paste your VITE_FIREBASE_* keys into .env and restart the server.",
      };
    }

    try {
      const cred = await signInWithPopup(auth, googleProvider);
      try {
        localStorage.removeItem(LS_GUEST);
      } catch {
        // Ignore.
      }
      setUser(mapFirebaseUser(cred.user));
      return {};
    } catch (err) {
      return {
        error: mapFirebaseAuthError(
          extractFirebaseCode(err),
          err instanceof Error ? err.message : "Google sign-in failed.",
        ),
      };
    }
  };

  const continueAsGuest = (name?: string) => {
    const guest: AppUser = {
      id: "guest",
      name: name?.trim() || "Guest Traveller",
      email: "guest@unseenandhra.app",
      isGuest: true,
    };
    setUser(guest);
    try {
      localStorage.setItem(LS_GUEST, JSON.stringify(guest));
    } catch {
      // Ignore.
    }
  };

  const signOut = async () => {
    try {
      localStorage.removeItem(LS_GUEST);
    } catch {
      // Ignore.
    }
    const auth = getFirebaseAuth();
    if (auth && user && !user.isGuest) {
      await firebaseSignOut(auth);
    }
    setUser(null);
    setScreen("home");
  };

  const openDestination = (id: string) => {
    setActiveDestinationId(id);
    setScreen("detail");
  };

  const closeDestination = () => {
    setActiveDestinationId(null);
    setScreen("explore");
  };

  const openPlace = (districtId: string, placeId: string) => {
    setActiveDistrictId(districtId);
    setActivePlaceId(placeId);
    setScreen("place");
  };

  const toggleFavorite = async (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        authReady,
        firebaseReady,
        signInWithPassword,
        signUpWithPassword,
        signInWithGoogle,
        continueAsGuest,
        signOut,
        screen,
        setScreen,
        activeDestinationId,
        openDestination,
        closeDestination,
        activeDistrictId,
        setActiveDistrictId,
        activePlaceId,
        setActivePlaceId,
        openPlace,
        favorites,
        toggleFavorite,
        category,
        setCategory,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
}
