import { m } from "@/paraglide/messages.js";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, type LucideIcon } from "lucide-react";

export function AuthHeading({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="mb-6">
      {Icon && (
        <div className="mb-5 grid size-12 place-items-center rounded-lg bg-secondary text-secondary-foreground">
          <Icon className="size-6" />
        </div>
      )}
      <h1 className="text-[1.875rem] font-bold leading-tight tracking-[-0.05em] sm:text-[2.25rem]">
        {title}
      </h1>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

export function BackToSignIn() {
  return (
    <Link
      to="/sign-in"
      className="text-link mt-6 inline-flex items-center gap-2 text-sm"
    >
      <ArrowLeft className="size-4" /> {m.back_to_sign_in()}
    </Link>
  );
}
