import { m } from "@/paraglide/messages.js";
import { useNavigate } from "@tanstack/react-router";

import { authClient } from "@/lib/auth-client";
import { authError } from "@/lib/auth-errors";

import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

import {
  SettingsCard,
  SettingsCardContent,
  SettingsCardFooter,
  SettingsCardHeader,
} from "./settings-card";

export default function DeleteAccountCard() {
  const navigate = useNavigate();

  const handleDelete = async () => {
    const { error } = await authClient.deleteUser();
    if (error) throw new Error(authError(error));
    await navigate({ to: "/", replace: true });
  };

  return (
    <SettingsCard className="border-destructive/30">
      <SettingsCardContent>
        <SettingsCardHeader
          title={m.account_delete()}
          description={m.account_delete_description()}
        />
      </SettingsCardContent>
      <SettingsCardFooter className="bg-destructive/5 border-destructive/20">
        <p className="text-sm text-muted-foreground">
          {m.account_delete_hint()}
        </p>
        <ConfirmDialog
          title={m.account_delete_title()}
          confirmLabel={m.account_delete()}
          description={m.account_delete_details()}
          errorMessage={(error) =>
            (error instanceof Error && error.message) ||
            m.account_delete_error()
          }
          trigger={
            <Button size="sm" variant="destructive">
              {m.account_delete()}
            </Button>
          }
          onConfirm={handleDelete}
        />
      </SettingsCardFooter>
    </SettingsCard>
  );
}
