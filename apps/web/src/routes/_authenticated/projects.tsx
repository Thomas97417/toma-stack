import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, RefreshCw, Search } from "lucide-react";
import {
  statuses,
  type ProjectStatus,
} from "@my-better-t-app/backend/convex/lib/projectFields";
import { statusInfo, type Project } from "@/components/projects/project";
import { ProjectEditor } from "@/components/projects/project-editor";
import { ProjectList } from "@/components/projects/project-list";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { pageMeta } from "@/lib/app";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/projects")({
  head: () =>
    pageMeta("Projects", "Manage your private projects and deadlines."),
  component: Projects,
  errorComponent: ({ reset }) => (
    <EmptyState
      title="Couldn’t load your projects"
      description="Check your connection and try again."
    >
      <Button onClick={reset}>
        <RefreshCw />
        Try again
      </Button>
    </EmptyState>
  ),
});

function Projects() {
  const [editor, setEditor] = useState<{ project?: Project } | null>(null);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [filter, setFilter] = useState<ProjectStatus>();

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(input.trim());
      setPage(0);
    }, 250);
    return () => clearTimeout(timer);
  }, [input]);

  function clear() {
    setPage(0);
    setInput("");
    setSearch("");
    setFilter(undefined);
  }
  return (
    <div className="mx-auto max-w-[68rem] pb-14">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-[-0.05em] md:text-[2.625rem]">
            Projects
          </h1>
          <p className="mt-2 text-muted-foreground">
            Track your work, from the first idea to launch.
          </p>
        </div>
        <Button onClick={() => setEditor({})}>
          <Plus />
          New project
        </Button>
      </div>
      <section
        className="overflow-hidden rounded-2xl border bg-card shadow-surface"
        aria-label="Project library"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 md:p-5">
          <div
            role="group"
            aria-label="Filter by status"
            className="flex max-w-full gap-0.5 overflow-x-auto rounded-full bg-muted p-1"
          >
            {[undefined, ...statuses].map((value) => (
              <button
                type="button"
                key={value ?? "all"}
                aria-pressed={filter === value}
                onClick={() => {
                  setFilter(value);
                  setPage(0);
                }}
                className={cn(
                  "cursor-pointer whitespace-nowrap rounded-full px-1.5 py-2 text-xs font-semibold outline-offset-0 transition-colors min-[380px]:px-3 min-[380px]:text-[0.8125rem]",
                  filter === value
                    ? "bg-card text-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {value ? statusInfo[value].label : "All"}
              </button>
            ))}
          </div>
          <div className="relative min-w-0 flex-1 basis-52 sm:max-w-72">
            <Search
              aria-hidden
              className="absolute top-3 left-3.5 size-4 text-muted-foreground"
            />
            <Input
              type="search"
              aria-label="Search projects"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={100}
              placeholder="Search projects…"
              className="h-10 rounded-full pl-10"
            />
          </div>
        </div>
        <ProjectList
          requested={page}
          setRequested={setPage}
          filter={filter}
          search={search}
          clear={clear}
          edit={(project) => setEditor({ project })}
        />
      </section>
      {editor && (
        <ProjectEditor
          onCreated={clear}
          project={editor.project}
          close={() => setEditor(null)}
        />
      )}
    </div>
  );
}
