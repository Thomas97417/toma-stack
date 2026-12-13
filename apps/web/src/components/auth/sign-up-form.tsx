import { m } from "@/paraglide/messages.js";
import { useForm } from "@tanstack/react-form";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "@/components/ui/toast";
import z from "zod";

import { authClient } from "@/lib/auth-client";
import { authError } from "@/lib/auth-errors";
import { localizeHref } from "@/paraglide/runtime.js";
import { appConfig } from "@/lib/app";

import { AuthHeading } from "./auth-heading";
import { FormField } from "@/components/ui/form-field";
import { SocialOptions } from "./social-options";
import { SubmitButton } from "./submit-button";

export default function SignUpForm() {
  const navigate = useNavigate();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      name: "",
    },
    onSubmit: async ({ value }) => {
      await authClient.signUp.email(
        {
          email: value.email,
          password: value.password,
          name: value.name,
          callbackURL: localizeHref("/"),
        },
        {
          onSuccess: () => {
            navigate({
              to: "/verify-email",
            });
            toast.add({
              type: "success",
              title: m.auth_account_created(),
              description: m.auth_account_created_description(),
            });
          },
          onError: (error) => {
            toast.add({
              type: "error",
              title: m.auth_create_account_error(),
              description: authError(error.error),
            });
          },
        },
      );
    },
    validators: {
      onSubmit: z.object({
        name: z.string().min(2, m.auth_name_min()),
        email: z.email(m.auth_email_invalid()),
        password: z
          .string()
          .min(8, m.auth_password_min())
          .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
            m.auth_password_complexity(),
          ),
      }),
    },
  });

  return (
    <>
      <AuthHeading
        title={m.auth_create_an_account()}
        description={m.auth_sign_up_description({ appName: appConfig.name })}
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
        <form.Field name="name">
          {(field) => (
            <FormField
              field={field}
              label={m.auth_name()}
              autoComplete="name"
              placeholder={m.auth_your_name()}
            />
          )}
        </form.Field>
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
              autoComplete="new-password"
              placeholder={m.auth_create_password()}
              hint={m.auth_password_hint()}
            />
          )}
        </form.Field>
        <form.Subscribe>
          {(state) => (
            <SubmitButton state={state}>{m.create_account()}</SubmitButton>
          )}
        </form.Subscribe>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        {m.auth_already_have_account()}{" "}
        <Link to="/sign-in" className="text-link">
          {m.sign_in()}
        </Link>
      </p>
    </>
  );
}
