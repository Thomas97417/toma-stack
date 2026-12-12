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
      toast.add({ type: "success", title: "Sample projects added" });
    } catch (error) {
      toast.add({
        type: "error",
        title: "Couldn’t add sample projects",
        description: projectError(error),
      });
      setBusy(false);
    }
  }

  return (
    <EmptyState
      className="border-t py-16"
      title="Your first project starts here"
      description="Start with a blank project or explore eight sample projects. You can edit or delete them at any time."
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
        Create project
      </Button>
      <Button variant="outline" disabled={busy} onClick={addExamples}>
        {busy ? <Loader2 className="animate-spin" /> : <Layers />}Add sample
        projects
      </Button>
    </EmptyState>
  );
}
