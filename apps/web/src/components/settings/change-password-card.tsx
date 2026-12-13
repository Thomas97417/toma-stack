import { m } from "@/paraglide/messages.js";
import { useForm } from "@tanstack/react-form";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";
import z from "zod";

import { authClient } from "@/lib/auth-client";
import { authError } from "@/lib/auth-errors";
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
          title: m.settings_password_error(),
          description: authError(error),
        });
      } else {
        toast.add({
          type: "success",
          title: m.settings_password_changed(),
          description: m.settings_password_changed_description(),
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
          currentPassword: z
            .string()
            .min(1, m.settings_current_password_required()),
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

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
    >
      <SettingsCard>
        <SettingsCardContent>
          <SettingsCardHeader
            title={m.auth_password()}
            description={m.settings_change_password_description()}
          />
          <form.Field name="currentPassword">
            {(field) => (
              <FormField
                field={field}
                label={m.settings_current_password()}
                type="password"
                autoComplete="current-password"
                placeholder={m.settings_current_password()}
              />
            )}
          </form.Field>
          <div className="grid gap-4 sm:grid-cols-2">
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
          </div>
        </SettingsCardContent>
        <SettingsCardFooter>
          <p className="text-sm text-muted-foreground">
            {m.settings_password_hint()}
          </p>
          <form.Subscribe>
            {(state) => (
              <Button
                type="submit"
                disabled={!state.canSubmit || state.isSubmitting}
              >
                {state.isSubmitting ? m.saving() : m.settings_change_password()}
              </Button>
            )}
          </form.Subscribe>
        </SettingsCardFooter>
      </SettingsCard>
    </form>
  );
}
