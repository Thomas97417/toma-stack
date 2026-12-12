import { createFileRoute } from "@tanstack/react-router";
import { EmailLinkForm } from "@/components/auth/email-link-form";

export const Route = createFileRoute("/_guest/forgot-password")({
  head: () => ({
    meta: [
      { title: "Forgot Password — Toma Stack" },
      {
        name: "description",
        content: "Reset your Toma Stack account password.",
      },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <EmailLinkForm purpose="reset" />;
}
