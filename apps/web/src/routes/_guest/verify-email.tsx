import { pageMeta } from "@/lib/app";
import { createFileRoute } from "@tanstack/react-router";
import { EmailLinkForm } from "@/components/auth/email-link-form";

export const Route = createFileRoute("/_guest/verify-email")({
  head: () => pageMeta("Verify Email", "Resend your email verification link."),
  component: RouteComponent,
});

function RouteComponent() {
  return <EmailLinkForm purpose="verify" />;
}
