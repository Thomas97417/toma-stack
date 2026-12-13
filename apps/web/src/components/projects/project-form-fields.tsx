import { m } from "@/paraglide/messages.js";
import type { Ref } from "react";
import { statuses } from "@my-better-t-app/backend/convex/lib/projectFields";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { statusInfo, type Project } from "./project";

const fieldClass =
  "w-full rounded-md border border-input bg-card px-3 text-base shadow-surface focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/15 focus-visible:outline-none sm:text-[0.9375rem]";

export function ProjectFormFields({
  project,
  nameRef,
}: {
  project?: Project;
  nameRef: Ref<HTMLInputElement>;
}) {
  return (
    <>
      {" "}
      <div className="grid gap-2">
        <Label htmlFor="project-name">{m.project_name()}</Label>
        <Input
          id="project-name"
          ref={nameRef}
          name="name"
          required
          maxLength={80}
          defaultValue={project?.name}
          placeholder={m.project_name_example()}
          autoComplete="off"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="project-description">
          {m.project_desc()}{" "}
          <span className="font-normal text-muted-foreground">{m.optional()}</span>
        </Label>
        <textarea
          name="description"
          id="project-description"
          className={fieldClass + " min-h-24 py-3"}
          defaultValue={project?.description}
          placeholder={m.project_desc_placeholder()}
          maxLength={500}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="project-status">{m.project_status()}</Label>
          <select
            id="project-status"
            name="status"
            defaultValue={project?.status ?? "planned"}
            className={fieldClass + " h-12"}
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {statusInfo[status].label()}
              </option>
            ))}
          </select>
        </div>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor="project-due">
            {m.project_due()}{" "}
            <span className="font-normal text-muted-foreground">
              {m.optional()}
            </span>
          </Label>
          <DatePicker
            id="project-due"
            name="dueDate"
            defaultValue={project?.dueDate}
          />
        </div>
      </div>
    </>
  );
}
