import { Loader2, Monitor, Smartphone, Globe, X, LogOut } from "lucide-react";
import { Button } from "../ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";

function getDeviceIcon(userAgent: string | null | undefined) {
  if (!userAgent) return <Globe className="size-4" />;
  const ua = userAgent.toLowerCase();
  if (
    ua.includes("mobile") ||
    ua.includes("android") ||
    ua.includes("iphone")
  ) {
    return <Smartphone className="size-4" />;
  }
  return <Monitor className="size-4" />;
}

function getBrowserName(userAgent: string | null | undefined) {
  if (!userAgent) return "Unknown browser";
  const ua = userAgent.toLowerCase();
  if (ua.includes("firefox")) return "Firefox";
  if (ua.includes("edg")) return "Edge";
  if (ua.includes("opera") || ua.includes("opr")) return "Opera";
  if (ua.includes("safari") && !ua.includes("chrome")) return "Safari";
  if (ua.includes("chrome")) return "Chrome";
  return "Unknown browser";
}

export function SessionRow({
  session,
  isCurrent,
  pending,
  onRevoke,
}: {
  session: { userAgent?: string | null; updatedAt: Date };
  isCurrent: boolean;
  pending: boolean;
  onRevoke: () => void;
}) {
  const button = (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={
        isCurrent
          ? "Revoke current session"
          : "Revoke " + getBrowserName(session.userAgent) + " session"
      }
      className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
      disabled={pending}
      onClick={isCurrent ? undefined : onRevoke}
    >
      {pending ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <X className="size-4" />
      )}
    </Button>
  );

  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border p-3 sm:p-4">
      <div className="flex items-center gap-3">
        <div className="hidden size-9 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground sm:grid">
          {getDeviceIcon(session.userAgent)}
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            <span>{getBrowserName(session.userAgent)}</span>
            {isCurrent && (
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                Current
              </span>
            )}
          </div>
          <span className="text-xs text-muted-foreground">
            Last active{" "}
            {new Date(session.updatedAt).toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      </div>

      {isCurrent ? (
        <AlertDialog>
          <AlertDialogTrigger render={button} />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogMedia>
                <LogOut className="size-5" />
              </AlertDialogMedia>
              <AlertDialogTitle>Revoke current session?</AlertDialogTitle>
              <AlertDialogDescription>
                You will be logged out immediately and redirected to the home
                page.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={onRevoke}>
                Log out
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      ) : (
        button
      )}
    </div>
  );
}
