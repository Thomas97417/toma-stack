import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "@/lib/utils";

export function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full bg-muted-foreground/80 p-0.5 transition-colors data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none size-5 rounded-full bg-card shadow-sm transition-[translate,background-color] data-checked:translate-x-5 data-checked:bg-primary-foreground rtl:data-checked:-translate-x-5"
      />
    </SwitchPrimitive.Root>
  );
}
