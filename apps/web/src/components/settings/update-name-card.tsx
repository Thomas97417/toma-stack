import { useForm } from "@tanstack/react-form";
import { toast } from "@/components/ui/toast";
import z from "zod";

import { authClient } from "@/lib/auth-client";
import { ProfileField } from "./profile-field";

export default function UpdateNameCard({ name }: { name: string }) {
  const form = useForm({
    defaultValues: { name },
    onSubmit: async ({ value }) => {
      await authClient.updateUser(
        { name: value.name },
        {
          onSuccess: () => {
            toast.add({ type: "success", title: "Display name updated" });
          },
          onError: (error) => {
            toast.add({
              type: "error",
              title: "Couldn’t update your name",
              description: error.error.message,
            });
          },
        },
      );
    },
    validators: {
      onSubmit: z.object({
        name: z.string().min(2, "Name must be at least 2 characters."),
      }),
    },
  });

  return (
    <form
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
                label="Display name"
                type="name"
                description="This is the name shown on your profile."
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
