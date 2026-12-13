import { m } from "@/paraglide/messages.js";
import { pageMeta } from "@/lib/app";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, FolderKanban, Settings, Upload } from "lucide-react";
import { useAuthenticatedUser } from "@/hooks/use-current-user";
import { BackendStatus } from "@/components/backend-status";
import { QuickStart } from "@/components/dashboard/quick-start";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useTools } from "@/lib/stack";
import { useFeatures } from "@/hooks/use-features";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => pageMeta(m.dashboard(), m.dashboard_description()),
  component: Dashboard,
});

function Dashboard() {
  const tools = useTools();
  const { uploads } = useFeatures();
  const user = useAuthenticatedUser();
  const firstName = user.name.trim().split(/\s+/)[0];

  return (
    <div className="mx-auto max-w-[68rem] pb-14">
      <section className="landscape landscape-compact rounded-3xl px-[5%] pt-8 ring-1 ring-foreground/5 ring-inset min-[55.01rem]:py-10">
        <BackendStatus />
        <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-[-0.05em] min-[55.01rem]:max-w-[55%] sm:text-5xl">
          {m.welcome_back()}
          {firstName ? (
            <>
              ,{" "}
              <em className="block font-serif font-medium break-words text-sunset">
                {firstName}.
              </em>
            </>
          ) : (
            "."
          )}
        </h1>
        <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
          <Link
            to="/projects"
            className={buttonVariants({ className: "max-sm:px-3" })}
          >
            <FolderKanban />
            {m.projects()}
          </Link>
          {uploads && (
            <Link
              to="/upload"
              className={buttonVariants({
                variant: "outline",
                className: "max-sm:px-3",
              })}
            >
              <Upload />{" "}
              <span className="sm:hidden">{m.dashboard_upload()}</span>
              <span className="hidden sm:inline">{m.upload_image()}</span>
            </Link>
          )}
          <Link
            to="/settings"
            className={buttonVariants({
              variant: "outline",
              className: "max-sm:px-3",
            })}
          >
            <Settings /> {m.settings()}
          </Link>
        </div>
      </section>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <QuickStart />
        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold">{m.dashboard_services()}</h2>
            <p className="text-sm text-muted-foreground">
              {m.dashboard_services_description()}
            </p>
          </CardHeader>
          <CardContent className="divide-y">
            {tools
              .filter((tool) => tool.service)
              .map(({ service, name, url, icon }) => (
                <a
                  key={name}
                  className="group flex flex-wrap items-center gap-2 py-3 text-sm first:pt-0 last:pb-0 sm:gap-3"
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src={"/logos/" + icon + ".svg"}
                    alt=""
                    className="size-6 rounded-[6px] object-contain"
                  />
                  <span className="font-semibold group-hover:underline">
                    {name}
                  </span>
                  <span className="ml-auto text-xs text-muted-foreground sm:text-sm">
                    {service}
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground" />
                </a>
              ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
