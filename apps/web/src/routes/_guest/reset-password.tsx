import { m } from "@/paraglide/messages.js";
import { appConfig, pageMeta } from "@/lib/app";
import { createFileRoute } from "@tanstack/react-router";
import ResetPasswordForm from "@/components/auth/reset-password-form";

export const Route = createFileRoute("/_guest/reset-password")({
  head: () =>
    pageMeta(
      m.auth_reset_password(),
      m.auth_reset_meta({ appName: appConfig.name }),
    ),
  component: RouteComponent,
});

function RouteComponent() {
  return <ResetPasswordForm />;
}
