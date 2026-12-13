import { m } from "@/paraglide/messages.js";
import { pageMeta } from "@/lib/app";
import { createFileRoute } from "@tanstack/react-router";
import { EmailLinkForm } from "@/components/auth/email-link-form";

export const Route = createFileRoute("/_guest/verify-email")({
  head: () => pageMeta(m.auth_verify_email(), m.auth_verify_email_meta()),
  component: RouteComponent,
});

function RouteComponent() {
  return <EmailLinkForm purpose="verify" />;
}
