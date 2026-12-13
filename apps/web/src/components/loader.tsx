import { m } from "@/paraglide/messages.js";
import { Loader2 } from "lucide-react";

export default function Loader() {
  return (
    <div
      role="status"
      className="flex min-h-[50svh] items-center justify-center"
    >
      <Loader2 className="size-8 animate-spin text-primary" />
      <span className="sr-only">{m.loading()}</span>
    </div>
  );
}
