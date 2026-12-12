import { createFileRoute } from "@tanstack/react-router";
import { EmailLinkForm } from "@/components/auth/email-link-form";

export const Route = createFileRoute("/_guest/verify-email")({
  head: () => ({
    meta: [
      { title: "Verify Email — Toma Stack" },
      {
        name: "description",
        content: "Resend your email verification link.",
      },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <EmailLinkForm purpose="verify" />;
}
