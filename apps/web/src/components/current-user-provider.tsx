import { useQueryClient } from "@tanstack/react-query";
import { useEffect, type ReactNode } from "react";

import { CurrentUserContext, useViewerQuery } from "@/hooks/use-current-user";

export default function CurrentUserProvider({
  children,
}: {
  children: ReactNode;
}) {
  const user = useViewerQuery();
  const queryClient = useQueryClient();
  const userId = user?._id;

  useEffect(() => {
    if (!userId) return;
    return () => {
      queryClient.removeQueries({ queryKey: ["settings", userId] });
    };
  }, [queryClient, userId]);

  return <CurrentUserContext value={user}>{children}</CurrentUserContext>;
}
