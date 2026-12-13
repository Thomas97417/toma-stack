import { m } from "@/paraglide/messages.js";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { buttonVariants } from "./ui/button";

export function PageMessage({
  label,
  title,
  description,
  action,
  children,
}: {
  label: string;
  title: string;
  description: string;
  action?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="landscape page-width flex min-h-0 flex-col items-start justify-center rounded-3xl px-[5%] pt-8 ring-1 ring-foreground/5 ring-inset min-[55.01rem]:min-h-[28rem] min-[55.01rem]:py-14">
      <span className="font-serif text-6xl font-medium italic tracking-tight text-sunset md:text-7xl">
        {label}
      </span>
      <h1 className="mt-4 text-3xl font-bold md:text-4xl">{title}</h1>
      <p className="mt-3 max-w-sm text-foreground/80">{description}</p>
      {children}
      <div className="mt-6 flex flex-wrap gap-3">
        {action}
        <Link
          to="/"
          className={buttonVariants({
            variant: action ? "outline" : "default",
          })}
        >
          <ArrowLeft /> {m.back_to_home()}
        </Link>
      </div>
    </div>
  );
}
