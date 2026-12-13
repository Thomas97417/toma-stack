import { m } from "@/paraglide/messages.js";
import { authClient } from "@/lib/auth-client";
import { authError } from "@/lib/auth-errors";
import { useAuthenticatedUser } from "@/hooks/use-current-user";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import {
  SettingsCard,
  SettingsCardContent,
  SettingsCardFooter,
  SettingsCardHeader,
} from "./settings-card";
import { Skeleton } from "../ui/skeleton";
import { SessionRow } from "./session-row";

export default function SessionsCard() {
  const queryClient = useQueryClient();
  const [revokingId, setRevokingId] = useState<string | null>(null);
  const [revokingAll, setRevokingAll] = useState(false);
  const router = useRouter();
  const user = useAuthenticatedUser();
  const { data: currentSession } = authClient.useSession();
  const currentSessionId = currentSession?.session.id;
  const queryKey = ["settings", user._id, "sessions", currentSessionId];

  const {
    data: sessions,
    isPending,
    isError,
  } = useQuery({
    queryKey,
    enabled: !!currentSessionId,
    staleTime: 30_000,
    queryFn: async () => {
      const { data, error } = await authClient.listSessions();
      if (error) throw new Error(error.message);
      return data;
    },
  });

  async function revokeSession(sessionId: string, sessionToken: string) {
    const isCurrent = sessionId === currentSessionId;
    setRevokingId(sessionToken);
    await authClient.revokeSession(
      { token: sessionToken },
      {
        onSuccess: () => {
          if (isCurrent) {
            router.navigate({ to: "/", replace: true });
            return;
          }
          toast.add({ type: "success", title: m.sessions_revoked() });
          void queryClient.invalidateQueries({ queryKey });
        },
        onError: (error) => {
          toast.add({
            type: "error",
            title: m.sessions_revoke_error(),
            description: authError(error.error),
          });
        },
      },
    );
    setRevokingId(null);
  }

  async function revokeOtherSessions() {
    setRevokingAll(true);
    const { error } = await authClient.revokeOtherSessions();
    if (error) {
      toast.add({
        type: "error",
        title: m.sessions_revoke_others_error(),
        description: authError(error),
      });
    } else {
      toast.add({ type: "success", title: m.sessions_others_revoked() });
      void queryClient.invalidateQueries({ queryKey });
    }
    setRevokingAll(false);
  }

  const otherSessions = sessions?.filter((s) => s.id !== currentSessionId);

  return (
    <SettingsCard>
      <SettingsCardContent>
        <SettingsCardHeader
          title={m.sessions_title()}
          description={m.sessions_description()}
        />
        <div className="flex flex-col gap-2">
          {isPending ? (
            <>
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </>
          ) : isError ? (
            <p role="alert">{m.sessions_error()}</p>
          ) : sessions?.length ? (
            sessions.map((session) => (
              <SessionRow
                key={session.id}
                session={session}
                isCurrent={session.id === currentSessionId}
                pending={revokingId === session.token}
                onRevoke={() => revokeSession(session.id, session.token)}
              />
            ))
          ) : (
            <p className="text-sm text-muted-foreground">{m.sessions_empty()}</p>
          )}
        </div>
      </SettingsCardContent>
      <SettingsCardFooter>
        <p className="text-sm text-muted-foreground">
          {m.sessions_hint()}
        </p>
        <Button
          size="sm"
          variant="destructive"
          disabled={!otherSessions?.length || revokingAll}
          onClick={revokeOtherSessions}
        >
          {revokingAll ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            m.sessions_revoke_others()
          )}
        </Button>
      </SettingsCardFooter>
    </SettingsCard>
  );
}
