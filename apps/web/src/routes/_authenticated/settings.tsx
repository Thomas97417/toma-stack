import { m } from "@/paraglide/messages.js";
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
  { title: m.settings_profile, section: undefined, icon: UserRound },
  { title: m.settings_security, section: "security", icon: ShieldCheck },
  { title: m.settings_sessions, section: "sessions", icon: MonitorSmartphone },
  { title: m.settings_appearance, section: "appearance", icon: Monitor },
] as const;

type SettingsSearch = { section?: (typeof sections)[number]["section"] };

export const Route = createFileRoute("/_authenticated/settings")({
  head: () =>
    pageMeta(
      m.settings(),
      m.settings_description(),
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
    <div className="mx-auto grid max-w-[68rem] items-start gap-6 pb-14 xl:grid-cols-[13rem_minmax(0,1fr)] xl:gap-10">
      <aside className="overflow-hidden rounded-2xl border bg-card shadow-surface">
        <div
          className="landscape-detail hidden h-32 xl:block"
          aria-hidden="true"
        />
        <nav
          aria-label={m.settings()}
          className="grid grid-cols-2 gap-1 p-1.5 sm:grid-cols-4 xl:grid-cols-1 md:p-2"
        >
          {sections.map(({ title, section: target, icon: Icon }) => (
            <Link
              key={target ?? "profile"}
              to="/settings"
              search={target ? { section: target } : {}}
              aria-current={section === target ? "page" : undefined}
              activeOptions={{ exact: true }}
              className="flex items-center gap-2 rounded-lg px-3 py-3 text-[0.8125rem] font-semibold text-muted-foreground transition-colors hover:bg-muted aria-[current=page]:bg-secondary aria-[current=page]:text-secondary-foreground sm:justify-center sm:text-sm xl:justify-start md:gap-3"
            >
              <Icon className="size-[18px] shrink-0" />
              {title()}
              <ChevronRight className="ml-auto hidden size-4 xl:block" />
            </Link>
          ))}
        </nav>
      </aside>
      <section>
        <h1 className="text-4xl font-bold tracking-[-0.05em] md:text-[2.625rem]">
          {isAppearance ? m.settings_appearance() : m.settings_account()}
        </h1>
        <p className="mt-2 mb-6 text-muted-foreground">
          {isAppearance
            ? m.settings_appearance_description()
            : m.settings_account_description()}
        </p>
        <SettingsContent section={section} />
      </section>
    </div>
  );
}
