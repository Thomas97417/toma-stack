import { createFileRoute } from "@tanstack/react-router";
import SignInForm from "@/components/auth/sign-in-form";

export const Route = createFileRoute("/_guest/sign-in")({
  head: () => ({
    meta: [
      { title: "Sign In — Toma Stack" },
      {
        name: "description",
        content: "Sign in to your Toma Stack account.",
      },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <SignInForm />;
}
