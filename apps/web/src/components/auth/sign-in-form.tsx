import { useForm } from "@tanstack/react-form";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import z from "zod";

import { authClient } from "@/lib/auth-client";
import { appConfig } from "@/lib/app";

import { AuthHeading } from "./auth-heading";
import { FormField } from "@/components/ui/form-field";
import { SocialOptions } from "./social-options";
import { SubmitButton } from "./submit-button";

export default function SignInForm() {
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
            toast.success("Sign in successful");
          },
          onError: (error) => {
            if (error.error.status === 403) {
              toast.error("Please verify your email before signing in.");
            } else {
              toast.error(error.error.message || error.error.statusText);
            }
          },
        },
      );
    },
    validators: {
      onSubmit: z.object({
        email: z.email("Invalid email address"),
        password: z.string().min(8, "Password must be at least 8 characters"),
      }),
    },
  });

  return (
    <>
      <AuthHeading
        title="Welcome back"
        description={`Sign in to your ${appConfig.name} account.`}
      />
      <SocialOptions />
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
        <form.Field name="password">
          {(field) => (
            <FormField
              field={field}
              label="Password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              action={
                <Link
                  to="/forgot-password"
                  className="text-link text-[0.8125rem]"
                >
                  Forgot password?
                </Link>
              }
            />
          )}
        </form.Field>
        <form.Subscribe>
          {(state) => <SubmitButton state={state}>Sign in</SubmitButton>}
        </form.Subscribe>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to {appConfig.name}?{" "}
        <Link to="/sign-up" className="text-link">
          Create an account
        </Link>
      </p>
      <p className="mt-3 text-center text-[0.8125rem] text-muted-foreground">
        <Link
          to="/verify-email"
          className="underline-offset-4 hover:text-primary hover:underline"
        >
          Resend verification email
        </Link>
      </p>
    </>
  );
}
