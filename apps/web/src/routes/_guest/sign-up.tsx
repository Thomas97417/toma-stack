import { m } from "@/paraglide/messages.js";
import { appConfig, pageMeta } from "@/lib/app";
import { createFileRoute } from "@tanstack/react-router";
import SignUpForm from "@/components/auth/sign-up-form";

export const Route = createFileRoute("/_guest/sign-up")({
  head: () =>
    pageMeta(m.sign_up(), m.auth_sign_up_meta({ appName: appConfig.name })),
  component: RouteComponent,
});

function RouteComponent() {
  return <SignUpForm />;
}
