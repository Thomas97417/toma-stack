import { appConfig, pageMeta } from "@/lib/app";
import { createFileRoute } from "@tanstack/react-router";
import { EmailLinkForm } from "@/components/auth/email-link-form";

export const Route = createFileRoute("/_guest/forgot-password")({
  head: () =>
    pageMeta(
      "Forgot Password",
      `Reset your ${appConfig.name} account password.`,
    ),
  component: RouteComponent,
});

function RouteComponent() {
  return <EmailLinkForm purpose="reset" />;
}
