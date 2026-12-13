import { m } from "@/paraglide/messages.js";
import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";
import { cn } from "@/lib/utils";

type Column<T> = {
  title: string;
  cell: (row: T) => ReactNode;
  className?: string;
};

type Pagination = {
  current: number;
  hasNext: boolean;
  loading: boolean;
  next: () => void;
  previous: () => void;
};

export function DataTable<T>({
  label,
  columns,
  rows,
  rowKey,
  pagination,
}: {
  label: string;
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  pagination?: Pagination;
}) {
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm" aria-label={label}>
          <thead className="border-y bg-muted/50 text-xs font-semibold text-muted-foreground">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.title}
                  scope="col"
                  className={cn(
                    "px-3 py-3 first:pl-5 last:pr-5 md:first:pl-6 md:last:pr-6",
                    column.className,
                  )}
                >
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((row) => (
              <tr
                key={rowKey(row)}
                className="transition-colors hover:bg-muted/35"
              >
                {columns.map((column) => (
                  <td
                    key={column.title}
                    className={cn(
                      "px-3 py-4 first:pl-5 last:pr-5 md:first:pl-6 md:last:pr-6",
                      column.className,
                    )}
                  >
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pagination && (
        <footer className="flex items-center justify-between gap-2 border-t px-4 py-3 text-sm text-muted-foreground sm:px-6">
          <span aria-live="polite">
            {m.page_number({ page: pagination.current })}
          </span>
          <div className="flex gap-2 text-foreground">
            <Button
              size="sm"
              variant="outline"
              aria-label={m.previous_page()}
              disabled={pagination.current === 1 || pagination.loading}
              onClick={pagination.previous}
            >
              <ChevronLeft />
              <span className="hidden sm:inline">{m.previous()}</span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              aria-label={m.next_page()}
              disabled={!pagination.hasNext || pagination.loading}
              onClick={pagination.next}
            >
              {pagination.loading ? m.loading() : m.next()}
              <ChevronRight />
            </Button>
          </div>
        </footer>
      )}
    </>
  );
}
