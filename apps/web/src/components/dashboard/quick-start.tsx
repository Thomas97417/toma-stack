import { ArrowUpRight, BookOpen, Copy, SquareTerminal } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { setupGuideUrl } from "@/lib/app";

const dashboardPath = "apps/web/src/routes/_authenticated/dashboard.tsx";

export function QuickStart() {
  async function copyPath() {
    try {
      await navigator.clipboard.writeText(dashboardPath);
      toast.add({
        id: "copy-dashboard-path",
        type: "success",
        title: "File path copied",
        description: null,
        timeout: 2500,
      });
    } catch {
      toast.add({
        id: "copy-dashboard-path",
        type: "error",
        title: "Couldn’t copy the path",
        description: "Select the file path to copy it manually.",
        timeout: 6000,
      });
    }
  }

  return (
    <Card>
      <CardHeader>
        <span className="mb-3 grid size-11 place-items-center rounded-lg bg-secondary text-secondary-foreground">
          <SquareTerminal className="size-5" />
        </span>
        <h2 className="text-xl font-bold">Quick start</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Make this dashboard your own. Edit the route below to see your changes
          here.
        </p>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col items-start justify-between gap-5">
        <div className="flex w-full items-center gap-2 rounded-md bg-muted py-2 pr-2 pl-4">
          <code className="text-[0.8125rem] leading-relaxed select-all [overflow-wrap:anywhere]">
            {dashboardPath}
          </code>
          <Button
            onClick={copyPath}
            aria-label="Copy file path"
            variant="ghost"
            size="icon-sm"
            className="ml-auto"
          >
            <Copy />
          </Button>
        </div>
        {setupGuideUrl && (
          <a
            href={setupGuideUrl}
            target="_blank"
            rel="noreferrer"
            className="text-link inline-flex items-center gap-2 text-sm"
          >
            <BookOpen className="size-4" /> Read the setup guide{" "}
            <ArrowUpRight className="size-4" />
          </a>
        )}
      </CardContent>
    </Card>
  );
}
