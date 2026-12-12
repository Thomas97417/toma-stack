import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUp } from "lucide-react";
import { BackendStatus } from "@/components/backend-status";
import { GitHubIcon } from "@/components/github-icon";
import { TechStack } from "@/components/tech-stack";
import { buttonVariants } from "@/components/ui/button";
import { useCurrentUser } from "@/hooks/use-current-user";
import { repositoryUrl } from "@/lib/stack";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Toma Stack — Modern Full-Stack Starter" },
      {
        name: "description",
        content:
          "A full-stack starter built with TanStack Start, Convex, Better Auth, Cloudflare R2, PostHog, and Tailwind CSS.",
      },
    ],
  }),
  component: HomeComponent,
});

function HomeComponent() {
  const user = useCurrentUser();
  return (
    <div className="page-width">
      <section className="landscape flex flex-col justify-center rounded-3xl px-[5.2%] pt-8 ring-1 ring-foreground/5 ring-inset min-[55.01rem]:min-h-[clamp(28rem,38vw,32rem)] min-[55.01rem]:py-12">
        <BackendStatus />
        <h1 className="mt-6 text-[clamp(2rem,9.7vw,4rem)] leading-[1.04] font-bold tracking-[-0.052em] min-[55.01rem]:text-[clamp(3rem,5.25vw,4.6rem)]">
          Your next project
          <br />
          <em className="font-serif font-medium tracking-[-0.045em] text-sunset">
            starts here.
          </em>
        </h1>
        <p className="mt-5 max-w-[26rem] text-base leading-relaxed text-foreground/80 min-[55.01rem]:max-w-[46%] lg:text-[1.125rem] xl:max-w-[27rem]">
          A full-stack starter with authentication, real‑time data, and file
          storage built in.
        </p>
        <div className="mt-7 flex flex-wrap gap-2.5 sm:gap-3">
          <Link
            to={user ? "/dashboard" : "/sign-up"}
            className={buttonVariants({
              size: "lg",
              className: "max-sm:gap-1.5 max-sm:px-4 max-sm:text-sm",
            })}
          >
            {user ? "Dashboard" : "Get started"}
            <ArrowRight className="size-[18px] transition-transform group-hover/button:translate-x-0.5" />
          </Link>
          <a
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className:
                "border-foreground/15 bg-card/75 backdrop-blur-md hover:bg-card max-sm:gap-1.5 max-sm:px-4 max-sm:text-sm",
            })}
          >
            <GitHubIcon className="size-[18px]" />
            <span>
              <span className="hidden sm:inline">View on </span>GitHub
            </span>
          </a>
        </div>
      </section>
      <TechStack />
      <footer className="mt-12 flex items-center justify-between border-t py-6 text-sm text-muted-foreground">
        <span className="font-semibold">Toma Stack</span>
        <Link
          to="/"
          className="inline-flex items-center gap-2 hover:text-primary"
        >
          Back to top <ArrowUp className="size-4" />
        </Link>
      </footer>
    </div>
  );
}
