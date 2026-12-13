import { m } from "@/paraglide/messages.js";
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

const validationMessages = new Map<PropertyKey | undefined, () => string>([
  ["name", m.project_invalid_name],
  ["description", m.project_invalid_description],
  ["status", m.project_invalid_status],
  ["dueDate", m.project_invalid_date],
]);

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
      const field = result.error.issues[0]?.path[0];
      setError(validationMessages.get(field)?.() ?? m.project_invalid());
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
        title: project ? m.project_updated() : m.project_created(),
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
              {project ? m.project_edit() : m.project_new()}
            </Dialog.Title>
            <Dialog.Description className="mt-1 text-sm text-muted-foreground">
              {m.project_private()}
            </Dialog.Description>
          </div>
          <Dialog.Close
            render={
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label={m.close()}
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
              {m.cancel()}
            </Button>
            <Button type="submit" disabled={busy}>
              {busy && <Loader2 className="animate-spin" />}
              {project ? m.project_save() : m.project_create()}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog.Root>
  );
}
