import { m } from "@/paraglide/messages.js";
import { usePaginatedQuery } from "convex/react";
import { api } from "@my-better-t-app/backend/convex/_generated/api";
import type { ProjectStatus } from "@my-better-t-app/backend/convex/lib/projectFields";
import { Folder, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectActions } from "./project-actions";
import { DataTable } from "@/components/ui/data-table";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { formatDate, statusInfo, type Project } from "./project";
import { ProjectWelcome } from "./project-welcome";

type Props = {
  search: string;
  filter?: ProjectStatus;
  edit: (project?: Project) => void;
  clear: () => void;
  requested: number;
  setRequested: (page: number) => void;
};

const pageSize = 6;

export function ProjectList({
  search,
  filter,
  edit,
  clear,
  requested,
  setRequested,
}: Props) {
  const { results, status, loadMore } = usePaginatedQuery(
    api.projects.list,
    { search, status: filter },
    { initialNumItems: pageSize },
  );

  if (status === "LoadingFirstPage")
    return (
      <div
        className="grid gap-3 p-5"
        aria-busy="true"
        aria-label={m.projects_loading()}
      >
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton className="h-16" key={i} />
        ))}
      </div>
    );

  if (!results.length)
    return search || filter ? (
      <EmptyState
        title={m.projects_empty_search()}
        description={m.projects_retry_search()}
        media={<SearchX className="size-8 text-muted-foreground" />}
      >
        <Button size="sm" variant="outline" onClick={clear}>
          {m.projects_clear_filters()}
        </Button>
      </EmptyState>
    ) : (
      <ProjectWelcome create={() => edit()} />
    );

  // Keep the last available page visible while fetching or after a deletion.
  const page = Math.min(requested, Math.floor((results.length - 1) / pageSize));
  const end = (page + 1) * pageSize;

  return (
    <DataTable<Project>
      label={m.projects()}
      rows={results.slice(page * pageSize, end)}
      rowKey={(row) => row._id}
      columns={[
        {
          title: m.project(),
          cell: (row) => (
            <button
              className="group flex w-full cursor-pointer items-center gap-3 text-left"
              onClick={() => edit(row)}
            >
              <span
                className={cn(
                  "hidden size-10 shrink-0 place-items-center rounded-md sm:grid",
                  statusInfo[row.status].color,
                )}
              >
                <Folder className="size-5 fill-current/15" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-bold group-hover:text-primary group-hover:underline">
                  {row.name}
                </span>
                {row.description && (
                  <span className="mt-0.5 block truncate text-[0.8125rem] text-muted-foreground">
                    {row.description}
                  </span>
                )}
                <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground md:hidden">
                  <Status project={row} />
                  {row.dueDate && formatDate(row.dueDate)}
                </span>
              </span>
            </button>
          ),
          className: "w-full max-w-0",
        },
        {
          title: m.project_status(),
          className: "hidden md:table-cell",
          cell: (row) => <Status project={row} />,
        },
        {
          title: m.project_due(),
          className:
            "hidden whitespace-nowrap md:table-cell text-muted-foreground",
          cell: (row) => formatDate(row.dueDate),
        },
        {
          title: m.actions(),
          className: "text-right",
          cell: (row) => <ProjectActions row={row} edit={edit} />,
        },
      ]}
      pagination={{
        current: page + 1,
        hasNext: end < results.length || status === "CanLoadMore",
        loading: status === "LoadingMore",
        previous: () => setRequested(page - 1),
        next: () => {
          if (end >= results.length) loadMore(pageSize);
          setRequested(page + 1);
        },
      }}
    />
  );
}

function Status({ project }: { project: Project }) {
  const { Icon, label, color } = statusInfo[project.status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold",
        color,
      )}
    >
      <Icon className="size-3.5" />
      {label()}
    </span>
  );
}
