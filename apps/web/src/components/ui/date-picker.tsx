import type { ComponentProps } from "react";
import { Input } from "./input";
import { cn } from "@/lib/utils";

export function DatePicker({
  className,
  ...props
}: Omit<ComponentProps<"input">, "type">) {
  return (
    <Input
      {...props}
      type="date"
      min="0001-01-01"
      max="9999-12-31"
      className={cn(
        "block px-3 dark:[color-scheme:dark] [&::-webkit-calendar-picker-indicator]:cursor-pointer",
        className,
      )}
    />
  );
}
