import { m } from "@/paraglide/messages.js";
import { useForm } from "@tanstack/react-form";
import { useQuery } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";
import z from "zod";

import { useAuthenticatedUser } from "@/hooks/use-current-user";
import { authClient } from "@/lib/auth-client";
import { authError } from "@/lib/auth-errors";
import { ProfileField } from "./profile-field";

export default function UpdateEmailCard() {
  const user = useAuthenticatedUser();
  const { data: accounts, isError } = useQuery({
    queryKey: ["settings", user._id, "accounts"],
    staleTime: 30_000,
    queryFn: async () => {
      const { data, error } = await authClient.listAccounts();
      if (error) throw new Error(error.message);
      return data;
    },
  });
  const isSocialOnly =
    accounts !== undefined &&
    accounts !== null &&
    !accounts.some((account) => account.providerId === "credential");

  const form = useForm({
    defaultValues: { newEmail: user.email },
    onSubmit: async ({ value }) => {
      await authClient.changeEmail(
        { newEmail: value.newEmail },
        {
          onSuccess: () => {
            toast.add({ type: "success", title: m.profile_email_updated() });
          },
          onError: (error) => {
            toast.add({
              type: "error",
              title: m.profile_email_error(),
              description: authError(error.error),
            });
          },
        },
      );
    },
    validators: {
      onSubmit: z.object({
        newEmail: z.email(m.auth_email_invalid()),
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
      <form.Field name="newEmail">
        {(field) => (
          <form.Subscribe
            selector={(state) => [state.isSubmitting, state.canSubmit] as const}
          >
            {([saving, canSubmit]) => (
              <ProfileField
                field={field}
                label={m.profile_email()}
                type="email"
                description={
                  isError
                    ? m.profile_email_linked_error()
                    : isSocialOnly
                      ? m.profile_email_social()
                      : m.profile_email_hint()
                }
                disabled={!accounts || isSocialOnly}
                saving={saving}
                canSave={canSubmit && field.state.value !== user.email}
              />
            )}
          </form.Subscribe>
        )}
      </form.Field>
    </form>
  );
}
