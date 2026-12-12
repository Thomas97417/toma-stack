import { useQuery } from "convex/react";
import { api } from "@my-better-t-app/backend/convex/_generated/api";
import { appConfig } from "@/lib/app";

const { googleAuth, githubAuth, uploads } = appConfig.features;
const needsConfig = googleAuth || githubAuth || uploads;

export function useFeatures() {
  // Convex shares the same subscription between consumers, without an auth check.
  const active = useQuery(api.env.getFeatures, needsConfig ? {} : "skip");
  return {
    loading: needsConfig && active === undefined,
    githubAuth: githubAuth && !!active?.githubAuth,
    googleAuth: googleAuth && !!active?.googleAuth,
    uploads: uploads && !!active?.uploads,
  };
}
