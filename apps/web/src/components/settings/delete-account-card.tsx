import { useNavigate } from "@tanstack/react-router";

import { authClient } from "@/lib/auth-client";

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
    if (error) throw new Error(error.message);
    await navigate({ to: "/", replace: true });
  };

  return (
    <SettingsCard className="border-destructive/30">
      <SettingsCardContent>
        <SettingsCardHeader
          title="Delete account"
          description="Permanently close your account. This action cannot be undone."
        />
      </SettingsCardContent>
      <SettingsCardFooter className="bg-destructive/5 border-destructive/20">
        <p className="text-sm text-muted-foreground">
          You will lose access to this account.
        </p>
        <ConfirmDialog
          title="Delete your account?"
          confirmLabel="Delete account"
          description="Your projects, notifications, profile picture and private gallery will be permanently deleted."
          errorMessage={(error) =>
            (error instanceof Error && error.message) ||
            "Could not delete your account."
          }
          trigger={
            <Button size="sm" variant="destructive">
              Delete account
            </Button>
          }
          onConfirm={handleDelete}
        />
      </SettingsCardFooter>
    </SettingsCard>
  );
}
