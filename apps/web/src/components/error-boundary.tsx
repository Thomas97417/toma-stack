import { m } from "@/paraglide/messages.js";
import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { RefreshCw } from "lucide-react";
import { PageMessage } from "./page-message";
import { Button } from "./ui/button";

export default function ErrorBoundary({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <PageMessage
      label={m.error_oops()}
      title={m.error_title()}
      description={m.error_description()}
      action={
        <Button
          onClick={() => {
            reset();
            void router.invalidate();
          }}
        >
          <RefreshCw /> {m.try_again()}
        </Button>
      }
    >
      {import.meta.env.DEV && error instanceof Error && (
        <pre className="mt-4 max-h-36 w-full max-w-sm overflow-auto rounded-lg border bg-card p-4 text-xs text-destructive">
          {error.message}
        </pre>
      )}
    </PageMessage>
  );
}
