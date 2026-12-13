import { m } from "@/paraglide/messages.js";
import { useMutation } from "convex/react";
import { api } from "@my-better-t-app/backend/convex/_generated/api";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { projectError, type Project } from "./project";

export function ProjectActions({
  row,
  edit,
}: {
  row: Project;
  edit: (project: Project) => void;
}) {
  const remove = useMutation(api.projects.remove);
  return (
    <div className="flex justify-end gap-1">
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label={m.project_edit_named({ name: row.name })}
        onClick={() => edit(row)}
      >
        <Pencil />
      </Button>
      <ConfirmDialog
        title={m.project_delete_title({ name: row.name })}
        description={m.project_delete_description()}
        confirmLabel={m.project_delete()}
        trigger={
          <Button
            size="icon-sm"
            variant="ghost"
            className="text-muted-foreground hover:text-destructive"
            aria-label={m.project_delete_named({ name: row.name })}
          >
            <Trash2 />
          </Button>
        }
        errorMessage={projectError}
        onConfirm={async () => {
          await remove({ id: row._id, updatedAt: row.updatedAt });
          toast.add({
            type: "success",
            title: m.project_deleted(),
            description: row.name,
          });
        }}
      />
    </div>
  );
}
