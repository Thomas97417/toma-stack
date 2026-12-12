import { appConfig, pageMeta } from "@/lib/app";
import { createFileRoute } from "@tanstack/react-router";
import ResetPasswordForm from "@/components/auth/reset-password-form";

export const Route = createFileRoute("/_guest/reset-password")({
  head: () =>
    pageMeta(
      "Reset Password",
      `Set a new password for your ${appConfig.name} account.`,
    ),
  component: RouteComponent,
});

function RouteComponent() {
  return <ResetPasswordForm />;
}
