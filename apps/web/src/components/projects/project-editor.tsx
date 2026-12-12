import { useRef, useState, type FormEvent } from "react";
import { useMutation } from "convex/react";
import { api } from "@my-better-t-app/backend/convex/_generated/api";
import { projectSchema } from "@my-better-t-app/backend/convex/lib/projectFields";
import { Loader2, X } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ProjectFormFields } from "./project-form-fields";
import { projectError, type Project } from "./project";

export function ProjectEditor({
  project,
  close,
  onCreated,
}: {
  project?: Project;
  close: () => void;
  onCreated: () => void;
}) {
  const nameRef = useRef<HTMLInputElement>(null);
  const create = useMutation(api.projects.create);
  const update = useMutation(api.projects.update);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const result = projectSchema.safeParse(
      Object.fromEntries(new FormData(event.currentTarget)),
    );
    if (!result.success) {
      setError(
        result.error.issues[0]?.message ?? "Check your project details.",
      );
      return;
    }
    setBusy(true);
    setError("");
    try {
      if (project) {
        await update({
          id: project._id,
          updatedAt: project.updatedAt,
          fields: result.data,
        });
      } else {
        await create({ fields: result.data });
        onCreated();
      }
      toast.add({
        type: "success",
        title: project ? "Project updated" : "Project created",
        description: result.data.name,
      });
      close();
    } catch (reason) {
      setError(projectError(reason));
      setBusy(false);
    }
  }

  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open && !busy) close();
      }}
    >
      <DialogContent initialFocus={nameRef}>
        <div className="flex items-start justify-between gap-3 px-6 pt-6">
          <div>
            <Dialog.Title className="text-2xl font-bold">
              {project ? "Edit project" : "New project"}
            </Dialog.Title>
            <Dialog.Description className="mt-1 text-sm text-muted-foreground">
              Only you can see this project.
            </Dialog.Description>
          </div>
          <Dialog.Close
            render={
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label="Close"
                disabled={busy}
              />
            }
          >
            <X />
          </Dialog.Close>
        </div>
        <form onSubmit={submit}>
          <fieldset className="grid min-w-0 gap-5 p-6" disabled={busy}>
            <ProjectFormFields project={project} nameRef={nameRef} />
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
          </fieldset>
          <div className="flex justify-end gap-2 border-t bg-muted/40 px-6 py-4">
            <Button
              type="button"
              variant="outline"
              onClick={close}
              disabled={busy}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={busy}>
              {busy && <Loader2 className="animate-spin" />}
              {project ? "Save changes" : "Create project"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog.Root>
  );
}
