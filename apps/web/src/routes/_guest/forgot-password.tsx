import { createFileRoute } from "@tanstack/react-router";
import ForgotPasswordForm from "@/components/forgot-password-form";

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
  return <ForgotPasswordForm />;
}
