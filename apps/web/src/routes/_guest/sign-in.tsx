import { appConfig, pageMeta } from "@/lib/app";
import { createFileRoute } from "@tanstack/react-router";
import SignInForm from "@/components/auth/sign-in-form";

export const Route = createFileRoute("/_guest/sign-in")({
  head: () => pageMeta("Sign In", `Sign in to your ${appConfig.name} account.`),
  component: RouteComponent,
});

function RouteComponent() {
  return <SignInForm />;
}
