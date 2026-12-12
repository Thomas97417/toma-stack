import { useForm } from "@tanstack/react-form";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { KeyRound, Link2Off } from "lucide-react";
import { toast } from "@/components/ui/toast";
import z from "zod";

import { authClient } from "@/lib/auth-client";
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
          title: "Couldn’t reset your password",
          description: error.message,
        });
      } else {
        toast.add({
          type: "success",
          title: "Password reset",
          description: "Sign in with your new password.",
        });
        navigate({ to: "/sign-in" });
      }
    },
    validators: {
      onSubmit: z
        .object({
          newPassword: z
            .string()
            .min(8, "Password must be at least 8 characters."),
          confirmPassword: z.string(),
        })
        .refine((data) => data.newPassword === data.confirmPassword, {
          message: "Passwords do not match.",
          path: ["confirmPassword"],
        }),
    },
  });

  if (!token) {
    return (
      <>
        <AuthHeading
          icon={Link2Off}
          title="Invalid link"
          description="This password reset link is invalid or has expired."
        />
        <Link to="/forgot-password" className={buttonVariants()}>
          Request a new link
        </Link>
      </>
    );
  }

  return (
    <>
      <AuthHeading
        icon={KeyRound}
        title="Reset password"
        description="Choose a new password with at least 8 characters."
      />
      <form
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
              label="New password"
              type="password"
              autoComplete="new-password"
              placeholder="New password"
            />
          )}
        </form.Field>
        <form.Field name="confirmPassword">
          {(field) => (
            <FormField
              field={field}
              label="Confirm new password"
              type="password"
              autoComplete="new-password"
              placeholder="Repeat your password"
            />
          )}
        </form.Field>
        <form.Subscribe>
          {(state) => <SubmitButton state={state}>Reset password</SubmitButton>}
        </form.Subscribe>
      </form>
      <BackToSignIn />
    </>
  );
}
