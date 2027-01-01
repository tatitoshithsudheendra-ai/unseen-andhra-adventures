import { createMiddleware } from "@tanstack/react-start";
import { getFirebaseAuth } from "@/integrations/firebase/client";

// Attached globally in `src/start.ts` so serverFn RPCs carry the active
// Firebase ID token when a user is signed in.
export const attachSupabaseAuth = createMiddleware({ type: "function" }).client(
  async ({ next }) => {
    const token = await getFirebaseAuth()
      ?.currentUser?.getIdToken()
      .catch(() => null);
    return next({
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  },
);
