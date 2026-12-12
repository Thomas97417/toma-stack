import { createFileRoute } from "@tanstack/react-router";
import SignUpForm from "@/components/auth/sign-up-form";

export const Route = createFileRoute("/_guest/sign-up")({
  head: () => ({
    meta: [
      { title: "Sign Up — Toma Stack" },
      {
        name: "description",
        content: "Create a new Toma Stack account.",
      },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <SignUpForm />;
}
