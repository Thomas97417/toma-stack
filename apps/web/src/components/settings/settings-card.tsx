import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export function SettingsCard({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <Card className={cn("gap-0 py-0", className)} {...props} />;
}

export function SettingsCardContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-col gap-5 p-5 sm:p-7", className)}
      {...props}
    />
  );
}

export function SettingsCardFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 border-t bg-muted/40 px-5 py-4 sm:px-7",
        className,
      )}
      {...props}
    />
  );
}

export function SettingsCardHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-1">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
