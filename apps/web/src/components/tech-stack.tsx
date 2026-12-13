import { m } from "@/paraglide/messages.js";
import { ArrowUpRight } from "lucide-react";
import { foundations, useTools } from "@/lib/stack";
import { cn } from "@/lib/utils";

export function TechStack() {
  const tools = useTools();
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="scroll-mt-8 pt-10 md:pt-14"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <h2
          id="stack-title"
          className="text-[1.75rem] font-bold leading-tight tracking-[-0.05em] md:text-[2.125rem]"
        >
          {m.inside_stack()}
        </h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 min-[380px]:flex min-[380px]:flex-wrap sm:gap-x-6">
          {foundations.map(({ name, icon }) => (
            <li
              key={name}
              className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground sm:gap-2 sm:text-sm"
            >
              <img
                src={"/logos/" + icon + ".svg"}
                alt=""
                className="size-4 object-contain sm:size-[19px] dark:contrast-75"
              />
              {name}
            </li>
          ))}
        </ul>
      </div>
      <div
        className={cn(
          "grid gap-4 sm:grid-cols-2 lg:gap-5",
          tools.length > 4 && "lg:grid-cols-3",
        )}
      >
        {tools.map(({ name, icon, description, url }) => (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border bg-card p-6 shadow-surface transition-[border-color,box-shadow,translate] duration-200 hover:-translate-y-1 hover:border-primary/25 hover:shadow-float xl:p-7"
          >
            <div className="flex items-center gap-3.5">
              <img
                src={"/logos/" + icon + ".svg"}
                alt=""
                className="size-9 rounded-[9px] object-contain"
              />
              <h3 className="text-lg font-bold xl:text-[1.1875rem] tracking-[-0.035em]">
                {name}
              </h3>
              <ArrowUpRight className="ml-auto size-5 shrink-0 text-muted-foreground/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
            </div>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground">
              {description}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
