import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  BookOpen,
  Blocks,
  House,
} from "lucide-react";
import { setupGuideUrl } from "@/lib/app";
import { useTools } from "@/lib/stack";
import { m } from "@/paraglide/messages.js";
import { LocaleEntryLink } from "./locale-entry-link";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export function Resources({ mobile = false }: { mobile?: boolean }) {
  const tools = useTools();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          mobile ? (
            <Button
              aria-label={m.navigation()}
              size="icon-sm"
              variant="ghost"
              className="lg:hidden"
            />
          ) : (
            <button className="hidden cursor-pointer items-center gap-1.5 text-[0.9375rem] font-medium text-muted-foreground hover:text-foreground md:flex" />
          )
        }
      >
        {mobile ? (
          <Menu className="size-5" />
        ) : (
          <>
            {m.resources()} <ChevronDown className="size-4" />
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align={mobile ? "end" : "center"}>
        {mobile && (
          <>
            <DropdownMenuItem render={<Link to="/" />}>
              <House /> {m.home()}
            </DropdownMenuItem>
            <DropdownMenuItem render={<Link to="/" hash="stack" />}>
              <Blocks /> {m.tech_stack()}
            </DropdownMenuItem>
            <DropdownMenuItem render={<LocaleEntryLink to="/sign-up" />}>
              {m.create_account()}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        {setupGuideUrl && (
          <>
            <DropdownMenuItem
              render={
                <a href={setupGuideUrl} target="_blank" rel="noreferrer" />
              }
            >
              <BookOpen /> {m.setup_guide()} <ArrowUpRight className="ml-auto" />
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        {tools.map((tool) => (
          <DropdownMenuItem
            key={tool.name}
            render={<a href={tool.url} target="_blank" rel="noreferrer" />}
          >
            <img
              className="size-4 rounded-[3px] object-contain"
              src={"/logos/" + tool.icon + ".svg"}
              alt=""
            />
            {tool.name}
            <ArrowUpRight className="ml-auto text-muted-foreground" />
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
