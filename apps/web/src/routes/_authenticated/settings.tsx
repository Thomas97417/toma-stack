import { pageMeta } from "@/lib/app";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ChevronRight,
  Monitor,
  MonitorSmartphone,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useAuthenticatedUser } from "@/hooks/use-current-user";
import { useFeatures } from "@/hooks/use-features";

import AppearanceCard from "@/components/settings/appearance-card";
import ChangePasswordCard from "@/components/settings/change-password-card";
import DeleteAccountCard from "@/components/settings/delete-account-card";
import ProfileImageCard from "@/components/settings/profile-image-card";
import SessionsCard from "@/components/settings/sessions-card";
import EmailCard from "@/components/settings/update-email-card";
import UpdateNameCard from "@/components/settings/update-name-card";
import { Card } from "@/components/ui/card";

const sections = [
  { title: "Profile", section: undefined, icon: UserRound },
  { title: "Security", section: "security", icon: ShieldCheck },
  { title: "Sessions", section: "sessions", icon: MonitorSmartphone },
  { title: "Appearance", section: "appearance", icon: Monitor },
] as const;

type SettingsSearch = { section?: (typeof sections)[number]["section"] };

export const Route = createFileRoute("/_authenticated/settings")({
  head: () =>
    pageMeta(
      "Settings",
      "Manage your profile, security, sessions, and appearance.",
    ),
  validateSearch: (search): SettingsSearch => ({
    section: sections.find((item) => item.section === search.section)?.section,
  }),
  component: Settings,
});

function SettingsContent({ section }: SettingsSearch) {
  const user = useAuthenticatedUser();
  const { uploads } = useFeatures();
  switch (section) {
    case "appearance":
      return <AppearanceCard />;
    case "sessions":
      return <SessionsCard />;
    case "security":
      return (
        <div className="space-y-5">
          <ChangePasswordCard />
          <DeleteAccountCard />
        </div>
      );
    default:
      return (
        <Card className="gap-0 divide-y py-0">
          {uploads && <ProfileImageCard image={user.image ?? undefined} />}
          <UpdateNameCard name={user.name} />
          <EmailCard />
        </Card>
      );
  }
}

function Settings() {
  const { section } = Route.useSearch();
  const isAppearance = section === "appearance";

  return (
    <div className="page-width grid max-w-[68rem] items-start gap-6 pt-5 pb-14 md:grid-cols-[14rem_minmax(0,1fr)] md:pt-9 lg:gap-10">
      <aside className="overflow-hidden rounded-2xl border bg-card shadow-surface">
        <div
          className="landscape-detail hidden h-32 md:block"
          aria-hidden="true"
        />
        <nav
          aria-label="Settings"
          className="grid grid-cols-2 gap-1 p-1.5 sm:grid-cols-4 md:grid-cols-1 md:p-2"
        >
          {sections.map(({ title, section: target, icon: Icon }) => (
            <Link
              key={title}
              to="/settings"
              search={target ? { section: target } : {}}
              aria-current={section === target ? "page" : undefined}
              activeOptions={{ exact: true }}
              className="flex items-center gap-2 rounded-lg px-3 py-3 text-[0.8125rem] font-semibold text-muted-foreground transition-colors hover:bg-muted aria-[current=page]:bg-secondary aria-[current=page]:text-secondary-foreground sm:justify-center sm:text-sm md:justify-start md:gap-3"
            >
              <Icon className="size-[18px] shrink-0" />
              {title}
              <ChevronRight className="ml-auto hidden size-4 md:block" />
            </Link>
          ))}
        </nav>
      </aside>
      <section>
        <h1 className="text-4xl font-bold tracking-[-0.05em] md:text-[2.625rem]">
          {isAppearance ? "Appearance" : "Account settings"}
        </h1>
        <p className="mt-2 mb-6 text-muted-foreground">
          {isAppearance
            ? "Choose a theme for this device."
            : "Manage your profile, security, and signed-in devices."}
        </p>
        <SettingsContent section={section} />
      </section>
    </div>
  );
}
