import { m } from "@/paraglide/messages.js";
import { appConfig, pageMeta } from "@/lib/app";
import { createFileRoute } from "@tanstack/react-router";
import SignInForm from "@/components/auth/sign-in-form";

export const Route = createFileRoute("/_guest/sign-in")({
  head: () =>
    pageMeta(m.sign_in(), m.auth_sign_in_description({ appName: appConfig.name })),
  component: RouteComponent,
});

function RouteComponent() {
  return <SignInForm />;
}
