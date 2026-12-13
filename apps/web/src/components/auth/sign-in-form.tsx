import { m } from "@/paraglide/messages.js";
import { useForm } from "@tanstack/react-form";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "@/components/ui/toast";
import z from "zod";

import { authClient } from "@/lib/auth-client";
import { authError } from "@/lib/auth-errors";
import { appConfig } from "@/lib/app";

import { AuthHeading } from "./auth-heading";
import { FormField } from "@/components/ui/form-field";
import { SocialOptions } from "./social-options";
import { SubmitButton } from "./submit-button";

export default function SignInForm() {
  const navigate = useNavigate();
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      await authClient.signIn.email(
        {
          email: value.email,
          password: value.password,
        },
        {
          onSuccess: () => {
            // GuestLayout redirects once Convex confirms the new session.
            toast.add({ type: "success", title: m.auth_signed_in() });
          },
          onError: (error) => {
            if (error.error.code === "EMAIL_NOT_VERIFIED") {
              const id = toast.add({
                id: "verify-email",
                type: "warning",
                title: m.auth_verify_to_sign_in(),
                description: m.auth_open_verification_link(),
                timeout: 10000,
                actionProps: {
                  children: m.auth_request_new_link(),
                  onClick: () => {
                    toast.close(id);
                    void navigate({ to: "/verify-email" });
                  },
                },
              });
            } else {
              toast.add({
                type: "error",
                title: m.auth_sign_in_error(),
                description: authError(error.error),
              });
            }
          },
        },
      );
    },
    validators: {
      onSubmit: z.object({
        email: z.email(m.auth_email_invalid()),
        password: z.string().min(8, m.auth_password_min()),
      }),
    },
  });

  return (
    <>
      <AuthHeading
        title={m.welcome_back()}
        description={m.auth_sign_in_description({ appName: appConfig.name })}
      />
      <SocialOptions />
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
        <form.Field name="password">
          {(field) => (
            <FormField
              field={field}
              label={m.auth_password()}
              type="password"
              autoComplete="current-password"
              placeholder={m.auth_enter_password()}
              action={
                <Link
                  to="/forgot-password"
                  className="text-link text-[0.8125rem]"
                >
                  {m.auth_forgot_password()}
                </Link>
              }
            />
          )}
        </form.Field>
        <form.Subscribe>
          {(state) => <SubmitButton state={state}>{m.sign_in()}</SubmitButton>}
        </form.Subscribe>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        {m.auth_new_to_app({ appName: appConfig.name })}{" "}
        <Link to="/sign-up" className="text-link">
          {m.auth_create_an_account()}
        </Link>
      </p>
      <p className="mt-3 text-center text-[0.8125rem] text-muted-foreground">
        <Link
          to="/verify-email"
          className="underline-offset-4 hover:text-primary hover:underline"
        >
          {m.auth_resend_verification()}
        </Link>
      </p>
    </>
  );
}
