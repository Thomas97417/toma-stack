import { m } from "@/paraglide/messages.js";
import { Popover } from "@base-ui/react/popover";
import {
  Bell,
  BellOff,
  CheckCheck,
  FolderPlus,
  Layers,
  Pencil,
  Trash2,
} from "lucide-react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@my-better-t-app/backend/convex/_generated/api";
import type { Id } from "@my-better-t-app/backend/convex/_generated/dataModel";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { getLocale } from "@/paraglide/runtime.js";

const events = {
  created: { Icon: FolderPlus, label: m.notification_created },
  updated: { Icon: Pencil, label: m.notification_updated },
  deleted: { Icon: Trash2, label: m.notification_deleted },
  seeded: { Icon: Layers, label: m.notification_seeded },
};

export function NotificationCenter() {
  const dateFormat = new Intl.DateTimeFormat(getLocale(), {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const items = useQuery(api.notifications.list);
  const markRead = useMutation(api.notifications.markRead);
  const unread = items?.filter((item) => !item.read).length ?? 0;
  async function read(id?: Id<"notifications">) {
    try {
      await markRead({ id });
    } catch {
      toast.add({ type: "error", title: m.notifications_error() });
    }
  }

  return (
    <Popover.Root>
      <Popover.Trigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            className="relative"
            aria-label={m.notifications_unread({ count: unread })}
          />
        }
      >
        <Bell className="size-[1.125rem]" />
        {unread > 0 && (
          <span className="absolute top-1 right-1 size-2.5 rounded-full bg-sunset ring-2 ring-background" />
        )}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          align="end"
          sideOffset={10}
          collisionPadding={12}
          className="z-40"
        >
          <Popover.Popup className="w-[min(23rem,calc(100vw-1.5rem))] overflow-hidden rounded-xl border bg-popover shadow-float outline-none">
            <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
              <Popover.Title className="font-bold">{m.notifications()}</Popover.Title>
              {!!unread && (
                <Button size="xs" variant="ghost" onClick={() => read()}>
                  <CheckCheck />
                  {m.notifications_mark_all()}
                </Button>
              )}
            </div>
            <div className="max-h-[min(60dvh,26rem)] overflow-y-auto">
              {!items ? (
                <Skeleton className="m-4 h-20" />
              ) : items.length ? (
                <ul className="divide-y">
                  {items.map((item) => {
                    const { Icon, label } = events[item.event];
                    return (
                      <li key={item._id}>
                        <button
                          className="flex w-full items-start gap-3 p-4 text-left enabled:cursor-pointer enabled:hover:bg-accent"
                          disabled={item.read}
                          onClick={() => read(item._id)}
                        >
                          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground">
                            <Icon className="size-4" />
                          </span>
                          <span className="min-w-0 flex-1 text-sm [overflow-wrap:anywhere]">
                            {label()} <strong>{item.name}</strong>
                            <time className="mt-1 block text-xs text-muted-foreground">
                              {dateFormat.format(item._creationTime)}
                            </time>
                          </span>
                          {!item.read && (
                            <span className="mt-2 size-2 shrink-0 rounded-full bg-sunset">
                              <span className="sr-only">{m.notification_mark_read()}</span>
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <EmptyState
                  media={<BellOff className="size-6 text-muted-foreground" />}
                  title={m.notifications_empty()}
                  description={m.notifications_description()}
                />
              )}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
