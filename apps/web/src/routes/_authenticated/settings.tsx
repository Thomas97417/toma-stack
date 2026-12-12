import { createFileRoute } from "@tanstack/react-router";
import { useAuthenticatedUser } from "@/hooks/use-current-user";

import ChangePasswordCard from "@/components/settings/change-password-card";
import DeleteAccountCard from "@/components/settings/delete-account-card";
import ProfileImageCard from "@/components/settings/profile-image-card";
import SessionsCard from "@/components/settings/sessions-card";
import EmailCard from "@/components/settings/update-email-card";
import UpdateNameCard from "@/components/settings/update-name-card";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Toma Stack" },
      {
        name: "description",
        content: "Manage your account settings, email, password, and sessions.",
      },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  const user = useAuthenticatedUser();

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-4">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your account settings.
        </p>
      </div>
      <ProfileImageCard image={user.image ?? undefined} />
      <UpdateNameCard name={user.name} />
      <EmailCard />
      <ChangePasswordCard />
      <SessionsCard />
      <DeleteAccountCard />
    </div>
  );
}
