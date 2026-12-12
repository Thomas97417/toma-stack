import { useForm } from "@tanstack/react-form";
import { KeyRound, MailCheck, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "@/components/ui/toast";
import z from "zod";
import { authClient } from "@/lib/auth-client";
import { AuthHeading, BackToSignIn } from "./auth-heading";
import { FormField } from "@/components/ui/form-field";
import { SubmitButton } from "./submit-button";

export function EmailLinkForm({ purpose }: { purpose: "verify" | "reset" }) {
  const [sent, setSent] = useState(false);
  const verify = purpose === "verify";
  const form = useForm({
    defaultValues: { email: "" },
    validators: {
      onSubmit: z.object({ email: z.email("Invalid email address") }),
    },
    onSubmit: async ({ value: { email } }) => {
      try {
        const { error } = verify
          ? await authClient.sendVerificationEmail({
              email,
              callbackURL: "/sign-in",
            })
          : await authClient.requestPasswordReset({
              email,
              redirectTo: "/reset-password",
            });
        if (error) {
          toast.add({
            type: "error",
            title: "Couldn’t send the email",
            description: error.message || "Please try again.",
          });
          return;
        }
        setSent(true);
      } catch {
        toast.add({
          type: "error",
          title: "Couldn’t send the email",
          description: "Please try again.",
        });
      }
    },
  });

  if (sent) {
    return (
      <>
        <div role="status">
          <AuthHeading
            icon={MailCheck}
            title="Check your inbox"
            description={
              verify
                ? "If an account exists for that email, a verification link has been sent."
                : "If an account exists for that email, a reset link has been sent."
            }
          />
        </div>
        <BackToSignIn />
      </>
    );
  }

  return (
    <>
      {verify ? (
        <AuthHeading
          icon={Mail}
          title="Verify your email"
          description="Enter your email and we’ll send you a new verification link."
        />
      ) : (
        <AuthHeading
          icon={KeyRound}
          title="Forgot password?"
          description="Enter your account email and we’ll send you a password reset link."
        />
      )}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          form.handleSubmit();
        }}
        className="space-y-5"
      >
        <form.Field name="email">
          {(field) => (
            <FormField
              field={field}
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
            />
          )}
        </form.Field>
        <form.Subscribe>
          {(state) => (
            <SubmitButton state={state}>
              {verify ? "Send verification email" : "Send reset link"}
            </SubmitButton>
          )}
        </form.Subscribe>
      </form>
      <BackToSignIn />
    </>
  );
}
