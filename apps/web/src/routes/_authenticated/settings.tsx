import { createFileRoute, Link } from "@tanstack/react-router";
import { Monitor, ShieldCheck, UserRound } from "lucide-react";
import { useAuthenticatedUser } from "@/hooks/use-current-user";

import ChangePasswordCard from "@/components/settings/change-password-card";
import DeleteAccountCard from "@/components/settings/delete-account-card";
import ProfileImageCard from "@/components/settings/profile-image-card";
import SessionsCard from "@/components/settings/sessions-card";
import EmailCard from "@/components/settings/update-email-card";
import UpdateNameCard from "@/components/settings/update-name-card";
import { Card } from "@/components/ui/card";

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
  validateSearch: (search): { section?: "security" | "sessions" } =>
    search.section === "security" || search.section === "sessions"
      ? { section: search.section }
      : {},
  component: Settings,
});

const sections = [
  { title: "Profile", section: undefined, icon: UserRound },
  { title: "Security", section: "security", icon: ShieldCheck },
  { title: "Sessions", section: "sessions", icon: Monitor },
] as const;

function Settings() {
  const user = useAuthenticatedUser();
  const { section } = Route.useSearch();

  return (
    <div className="page-width max-w-[62rem] pt-5 pb-14 md:pt-9">
      <h1 className="text-4xl font-bold tracking-[-0.05em] md:text-[2.625rem]">
        Account settings
      </h1>
      <p className="mt-2 text-muted-foreground">
        Manage your profile, security, and signed-in devices.
      </p>
      <div className="mt-8 grid items-start gap-5 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-9">
        <aside className="overflow-hidden rounded-2xl border bg-card shadow-surface">
          <div
            className="landscape-detail hidden h-32 md:block"
            aria-hidden="true"
          />
          <nav
            aria-label="Settings"
            className="flex gap-1 p-1.5 md:flex-col md:p-3"
          >
            {sections.map(({ title, section: target, icon: Icon }) => (
              <Link
                key={title}
                to="/settings"
                search={target ? { section: target } : {}}
                aria-current={section === target ? "page" : undefined}
                activeOptions={{ exact: true }}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg px-1 py-3 text-[0.8125rem] font-semibold text-muted-foreground transition-colors hover:bg-muted aria-[current=page]:bg-secondary aria-[current=page]:text-secondary-foreground sm:text-sm md:justify-start md:gap-3 md:px-4"
              >
                <Icon className="hidden size-[18px] min-[415px]:block" />
                {title}
              </Link>
            ))}
          </nav>
        </aside>
        {section === "sessions" ? (
          <SessionsCard />
        ) : section === "security" ? (
          <div className="space-y-5">
            <ChangePasswordCard />
            <DeleteAccountCard />
          </div>
        ) : (
          <Card className="gap-0 divide-y py-0">
            <ProfileImageCard image={user.image ?? undefined} />
            <UpdateNameCard name={user.name} />
            <EmailCard />
          </Card>
        )}
      </div>
    </div>
  );
}
