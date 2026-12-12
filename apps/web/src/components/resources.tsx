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
              aria-label="Navigation"
              size="icon-sm"
              variant="ghost"
              className="md:hidden"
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
            Resources <ChevronDown className="size-4" />
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align={mobile ? "end" : "center"}>
        {mobile && (
          <>
            <DropdownMenuItem render={<Link to="/" />}>
              <House /> Home
            </DropdownMenuItem>
            <DropdownMenuItem render={<Link to="/" hash="stack" />}>
              <Blocks /> Tech stack
            </DropdownMenuItem>
            <DropdownMenuItem render={<Link to="/sign-up" />}>
              Create account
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
              <BookOpen /> Setup guide <ArrowUpRight className="ml-auto" />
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
