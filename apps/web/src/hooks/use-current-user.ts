import { createContext, use } from "react";
import { useConvexAuth, useQuery } from "convex/react";
import { api } from "@my-better-t-app/backend/convex/_generated/api";

// undefined while loading, null for a missing or revoked session.
export function useViewerQuery() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const user = useQuery(api.auth.getCurrentUser, isAuthenticated ? {} : "skip");
  if (isLoading) return undefined;
  return isAuthenticated ? user : null;
}

export const CurrentUserContext =
  createContext<ReturnType<typeof useViewerQuery>>(undefined);

export function useCurrentUser() {
  return use(CurrentUserContext);
}

export function useAuthenticatedUser() {
  const user = useCurrentUser();
  if (!user) throw new Error("Missing authenticated layout");
  return user;
}
