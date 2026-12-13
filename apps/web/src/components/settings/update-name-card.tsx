import { m } from "@/paraglide/messages.js";
import { useForm } from "@tanstack/react-form";
import { toast } from "@/components/ui/toast";
import z from "zod";

import { authClient } from "@/lib/auth-client";
import { authError } from "@/lib/auth-errors";
import { ProfileField } from "./profile-field";

export default function UpdateNameCard({ name }: { name: string }) {
  const form = useForm({
    defaultValues: { name },
    onSubmit: async ({ value }) => {
      await authClient.updateUser(
        { name: value.name },
        {
          onSuccess: () => {
            toast.add({ type: "success", title: m.profile_name_updated() });
          },
          onError: (error) => {
            toast.add({
              type: "error",
              title: m.profile_name_error(),
              description: authError(error.error),
            });
          },
        },
      );
    },
    validators: {
      onSubmit: z.object({
        name: z.string().min(2, m.auth_name_min()),
      }),
    },
  });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        form.handleSubmit();
      }}
    >
      <form.Field name="name">
        {(field) => (
          <form.Subscribe
            selector={(state) => [state.isSubmitting, state.canSubmit] as const}
          >
            {([saving, canSubmit]) => (
              <ProfileField
                field={field}
                label={m.profile_name()}
                type="name"
                description={m.profile_name_hint()}
                saving={saving}
                canSave={canSubmit && field.state.value !== name}
              />
            )}
          </form.Subscribe>
        )}
      </form.Field>
    </form>
  );
}
