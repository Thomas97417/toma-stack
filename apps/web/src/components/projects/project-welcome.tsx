import { m } from "@/paraglide/messages.js";
import { api } from "@my-better-t-app/backend/convex/_generated/api";
import { useMutation } from "convex/react";
import { useState } from "react";
import { Layers, Loader2, Plus } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { projectError } from "./project";

export function ProjectWelcome({ create }: { create: () => void }) {
  const seed = useMutation(api.projects.seed);
  const [busy, setBusy] = useState(false);
  async function addExamples() {
    setBusy(true);
    try {
      await seed({});
      toast.add({ type: "success", title: m.project_examples_added() });
    } catch (error) {
      toast.add({
        type: "error",
        title: m.project_examples_error(),
        description: projectError(error),
      });
      setBusy(false);
    }
  }

  return (
    <EmptyState
      className="border-t py-16"
      title={m.project_welcome_title()}
      description={m.project_welcome_description()}
      media={
        <div className="relative my-3 h-24 w-36">
          <div className="absolute inset-0 -rotate-6 rounded-xl border border-primary/20 bg-secondary shadow-sm" />
          <div className="absolute inset-0 rotate-6 rounded-xl border bg-card p-1.5 shadow-float">
            <div className="landscape-detail size-full rounded-md" />
          </div>
        </div>
      }
    >
      <Button disabled={busy} onClick={create}>
        <Plus />
        {m.project_create()}
      </Button>
      <Button variant="outline" disabled={busy} onClick={addExamples}>
        {busy ? <Loader2 className="animate-spin" /> : <Layers />}
        {m.project_examples_add()}
      </Button>
    </EmptyState>
  );
}
