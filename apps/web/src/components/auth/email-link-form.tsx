import { m } from "@/paraglide/messages.js";
import { useForm } from "@tanstack/react-form";
import { KeyRound, MailCheck, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "@/components/ui/toast";
import z from "zod";
import { authClient } from "@/lib/auth-client";
import { authError } from "@/lib/auth-errors";
import { localeEntryHref } from "@/lib/locale-entry";
import { AuthHeading, BackToSignIn } from "./auth-heading";
import { FormField } from "@/components/ui/form-field";
import { SubmitButton } from "./submit-button";

export function EmailLinkForm({ purpose }: { purpose: "verify" | "reset" }) {
  const [sent, setSent] = useState(false);
  const verify = purpose === "verify";
  const form = useForm({
    defaultValues: { email: "" },
    validators: {
      onSubmit: z.object({ email: z.email(m.auth_email_invalid()) }),
    },
    onSubmit: async ({ value: { email } }) => {
      try {
        const { error } = verify
          ? await authClient.sendVerificationEmail({
              email,
              callbackURL: localeEntryHref("/sign-in"),
            })
          : await authClient.requestPasswordReset({
              email,
              redirectTo: localeEntryHref("/reset-password"),
            });
        if (error) {
          toast.add({
            type: "error",
            title: m.auth_send_email_error(),
            description: authError(error),
          });
          return;
        }
        setSent(true);
      } catch {
        toast.add({
          type: "error",
          title: m.auth_send_email_error(),
          description: m.please_try_again(),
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
            title={m.auth_check_inbox()}
            description={
              verify
                ? m.auth_verification_sent()
                : m.auth_reset_sent()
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
          title={m.auth_verify_email()}
          description={m.auth_verify_email_description()}
        />
      ) : (
        <AuthHeading
          icon={KeyRound}
          title={m.auth_forgot_password()}
          description={m.auth_forgot_description()}
        />
      )}
      <form
        noValidate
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
              label={m.auth_email()}
              type="email"
              autoComplete="email"
              placeholder={m.auth_email_example()}
            />
          )}
        </form.Field>
        <form.Subscribe>
          {(state) => (
            <SubmitButton state={state}>
              {verify ? m.auth_send_verification() : m.auth_send_reset_link()}
            </SubmitButton>
          )}
        </form.Subscribe>
      </form>
      <BackToSignIn />
    </>
  );
}
