import { appConfig, pageMeta } from "@/lib/app";
import { createFileRoute } from "@tanstack/react-router";
import SignUpForm from "@/components/auth/sign-up-form";

export const Route = createFileRoute("/_guest/sign-up")({
  head: () => pageMeta("Sign Up", `Create a new ${appConfig.name} account.`),
  component: RouteComponent,
});

function RouteComponent() {
  return <SignUpForm />;
}
