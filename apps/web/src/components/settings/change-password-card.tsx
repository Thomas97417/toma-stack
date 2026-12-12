import { useForm } from "@tanstack/react-form";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";
import z from "zod";

import { authClient } from "@/lib/auth-client";
import { useAuthenticatedUser } from "@/hooks/use-current-user";

import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";

import {
  SettingsCard,
  SettingsCardContent,
  SettingsCardFooter,
  SettingsCardHeader,
} from "./settings-card";

export default function ChangePasswordCard() {
  const queryClient = useQueryClient();
  const user = useAuthenticatedUser();
  const form = useForm({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    onSubmit: async ({ value }) => {
      const { error } = await authClient.changePassword({
        currentPassword: value.currentPassword,
        newPassword: value.newPassword,
        revokeOtherSessions: true,
      });
      if (error) {
        toast.add({
          type: "error",
          title: "Couldn’t change your password",
          description: error.message,
        });
      } else {
        toast.add({
          type: "success",
          title: "Password changed",
          description: "You’ve been signed out on all other devices.",
        });
        void queryClient.invalidateQueries({
          queryKey: ["settings", user._id, "sessions"],
        });
        form.reset();
      }
    },
    validators: {
      onSubmit: z
        .object({
          currentPassword: z.string().min(1, "Current password is required."),
          newPassword: z
            .string()
            .min(8, "New password must be at least 8 characters."),
          confirmPassword: z.string(),
        })
        .refine((data) => data.newPassword === data.confirmPassword, {
          message: "Passwords do not match.",
          path: ["confirmPassword"],
        }),
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
    >
      <SettingsCard>
        <SettingsCardContent>
          <SettingsCardHeader
            title="Password"
            description="Changing your password signs you out on all other devices."
          />
          <form.Field name="currentPassword">
            {(field) => (
              <FormField
                field={field}
                label="Current password"
                type="password"
                autoComplete="current-password"
                placeholder="Current password"
              />
            )}
          </form.Field>
          <div className="grid gap-4 sm:grid-cols-2">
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
                  placeholder="Repeat password"
                />
              )}
            </form.Field>
          </div>
        </SettingsCardContent>
        <SettingsCardFooter>
          <p className="text-sm text-muted-foreground">
            Use at least 8 characters.
          </p>
          <form.Subscribe>
            {(state) => (
              <Button
                type="submit"
                disabled={!state.canSubmit || state.isSubmitting}
              >
                {state.isSubmitting ? "Saving…" : "Update password"}
              </Button>
            )}
          </form.Subscribe>
        </SettingsCardFooter>
      </SettingsCard>
    </form>
  );
}
