// Shared by Vite, the browser and Convex. Only put public values here.
export const appConfig = {
  name: "Toma Stack",
  language: "en",
  logo: "/toma.svg",
  repositoryUrl: "https://github.com/Thomas97417/my-better-t-app",
  devPort: 3001,
  theme: {
    default: "system" satisfies "system" | "light" | "dark",
    storageKey: "vite-ui-theme",
  },
  // An enabled integration also needs its environment variables.
  features: {
    googleAuth: true,
    githubAuth: true,
    uploads: true,
    analytics: true,
  },
  images: {
    galleryLimit: 50,
    maxSizeMiB: 5,
  },
};
