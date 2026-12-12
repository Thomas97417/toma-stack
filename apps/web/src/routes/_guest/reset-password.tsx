import { createFileRoute } from "@tanstack/react-router";
import ResetPasswordForm from "@/components/auth/reset-password-form";

export const Route = createFileRoute("/_guest/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset Password — Toma Stack" },
      {
        name: "description",
        content: "Set a new password for your Toma Stack account.",
      },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <ResetPasswordForm />;
}
