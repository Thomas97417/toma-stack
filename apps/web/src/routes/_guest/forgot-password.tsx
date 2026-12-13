import { m } from "@/paraglide/messages.js";
import { appConfig, pageMeta } from "@/lib/app";
import { createFileRoute } from "@tanstack/react-router";
import { EmailLinkForm } from "@/components/auth/email-link-form";

export const Route = createFileRoute("/_guest/forgot-password")({
  head: () =>
    pageMeta(
      m.auth_forgot_password(),
      m.auth_forgot_meta({ appName: appConfig.name }),
    ),
  component: RouteComponent,
});

function RouteComponent() {
  return <EmailLinkForm purpose="reset" />;
}
