import { m } from "@/paraglide/messages.js";
import { useForm } from "@tanstack/react-form";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { KeyRound, Link2Off } from "lucide-react";
import { toast } from "@/components/ui/toast";
import z from "zod";

import { authClient } from "@/lib/auth-client";
import { authError } from "@/lib/auth-errors";
import { buttonVariants } from "@/components/ui/button";

import { AuthHeading, BackToSignIn } from "./auth-heading";
import { FormField } from "@/components/ui/form-field";
import { SubmitButton } from "./submit-button";

export default function ResetPasswordForm() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { token?: string };
  const token = search?.token;

  const form = useForm({
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
    onSubmit: async ({ value }) => {
      const { error } = await authClient.resetPassword({
        newPassword: value.newPassword,
        token: token!,
      });
      if (error) {
        toast.add({
          type: "error",
          title: m.auth_reset_error(),
          description: authError(error),
        });
      } else {
        toast.add({
          type: "success",
          title: m.auth_reset_success(),
          description: m.auth_reset_success_description(),
        });
        navigate({ to: "/sign-in" });
      }
    },
    validators: {
      onSubmit: z
        .object({
          newPassword: z
            .string()
            .min(8, m.auth_password_min()),
          confirmPassword: z.string(),
        })
        .refine((data) => data.newPassword === data.confirmPassword, {
          message: m.auth_password_mismatch(),
          path: ["confirmPassword"],
        }),
    },
  });

  if (!token) {
    return (
      <>
        <AuthHeading
          icon={Link2Off}
          title={m.auth_link_invalid()}
          description={m.auth_link_expired()}
        />
        <Link to="/forgot-password" className={buttonVariants()}>
          {m.auth_request_new_link()}
        </Link>
      </>
    );
  }

  return (
    <>
      <AuthHeading
        icon={KeyRound}
        title={m.auth_reset_password()}
        description={m.auth_reset_description()}
      />
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          form.handleSubmit();
        }}
        className="space-y-5"
      >
        <form.Field name="newPassword">
          {(field) => (
            <FormField
              field={field}
              label={m.auth_new_password()}
              type="password"
              autoComplete="new-password"
              placeholder={m.auth_new_password()}
            />
          )}
        </form.Field>
        <form.Field name="confirmPassword">
          {(field) => (
            <FormField
              field={field}
              label={m.auth_confirm_password()}
              type="password"
              autoComplete="new-password"
              placeholder={m.auth_repeat_password()}
            />
          )}
        </form.Field>
        <form.Subscribe>
          {(state) => (
            <SubmitButton state={state}>{m.auth_reset_password()}</SubmitButton>
          )}
        </form.Subscribe>
      </form>
      <BackToSignIn />
    </>
  );
}
