import { useForm } from "@tanstack/react-form";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "@/components/ui/toast";
import z from "zod";

import { authClient } from "@/lib/auth-client";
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
        },
        {
          onSuccess: () => {
            navigate({
              to: "/verify-email",
            });
            toast.add({
              type: "success",
              title: "Account created",
              description: "Check your inbox for a verification link.",
            });
          },
          onError: (error) => {
            toast.add({
              type: "error",
              title: "Couldn’t create your account",
              description: error.error.message || error.error.statusText,
            });
          },
        },
      );
    },
    validators: {
      onSubmit: z.object({
        name: z.string().min(2, "Name must be at least 2 characters"),
        email: z.email("Invalid email address"),
        password: z
          .string()
          .min(8, "Password must be at least 8 characters")
          .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
            "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character",
          ),
      }),
    },
  });

  return (
    <>
      <AuthHeading
        title="Create an account"
        description={`Get started with ${appConfig.name}.`}
      />
      <SocialOptions />
      <form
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
              label="Name"
              autoComplete="name"
              placeholder="Your name"
            />
          )}
        </form.Field>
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
        <form.Field name="password">
          {(field) => (
            <FormField
              field={field}
              label="Password"
              type="password"
              autoComplete="new-password"
              placeholder="Create a password"
              hint="Use at least 8 characters, including uppercase and lowercase letters, a number, and a symbol."
            />
          )}
        </form.Field>
        <form.Subscribe>
          {(state) => <SubmitButton state={state}>Create account</SubmitButton>}
        </form.Subscribe>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/sign-in" className="text-link">
          Sign in
        </Link>
      </p>
    </>
  );
}
