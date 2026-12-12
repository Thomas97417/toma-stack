import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SubmitButton({
  state,
  children,
}: {
  state: { isSubmitting: boolean; canSubmit: boolean };
  children: string;
}) {
  return (
    <Button
      type="submit"
      size="lg"
      className="mt-1 w-full"
      disabled={!state.canSubmit || state.isSubmitting}
      aria-busy={state.isSubmitting}
    >
      {children}
      {state.isSubmitting ? (
        <Loader2 className="animate-spin" />
      ) : (
        <ArrowRight />
      )}
    </Button>
  );
}
