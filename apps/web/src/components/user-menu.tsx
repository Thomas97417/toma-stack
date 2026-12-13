import { useNavigate } from "@tanstack/react-router";
import { LogOut } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { m } from "@/paraglide/messages.js";
import { LocaleEntryLink } from "./locale-entry-link";
import { useWorkspacePages } from "./workspace/navigation";

import { Button } from "./ui/button";

export default function UserMenu({
  user,
}: {
  user: { name: string; email: string };
}) {
  const navigate = useNavigate();
  const pages = useWorkspacePages();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label={m.account_menu({ name: user.name })}
            variant="outline"
            className="px-1 sm:pr-4"
          />
        }
      >
        <span
          aria-hidden="true"
          data-initial={user.name.trim().slice(0, 1) || user.email.slice(0, 1)}
          className="grid size-[34px] place-items-center rounded-full bg-secondary font-bold uppercase text-secondary-foreground before:content-[attr(data-initial)]"
        />
        <span className="hidden max-w-28 truncate text-sm font-medium sm:inline-block">
          {user.name}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col gap-1">
              <p className="truncate text-sm font-semibold text-foreground">
                {user.name}
              </p>
              <p className="truncate text-muted-foreground text-xs">
                {user.email}
              </p>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {pages.map(({ to, title, Icon }) => (
            <DropdownMenuItem key={to} render={<LocaleEntryLink to={to} />}>
              <Icon /> {title}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={() => {
            authClient.signOut({
              fetchOptions: {
                onSuccess: () => navigate({ to: "/", replace: true }),
              },
            });
          }}
        >
          <LogOut className="size-4" />
          {m.sign_out()}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
