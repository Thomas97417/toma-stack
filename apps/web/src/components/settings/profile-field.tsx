import { m } from "@/paraglide/messages.js";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { TextField } from "@/components/ui/form-field";

export function ProfileField({
  label,
  type,
  field,
  description,
  disabled,
  saving,
  canSave,
}: {
  label: string;
  type: "email" | "name";
  field: TextField;
  description: string;
  disabled?: boolean;
  saving: boolean;
  canSave: boolean;
}) {
  const { name, state, handleChange, handleBlur } = field;
  const error = state.meta.errors[0]?.message;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 p-5 sm:p-7">
      <Label htmlFor={name} className="text-base sm:col-span-2">
        {label}
      </Label>
      <Input
        id={name}
        name={name}
        autoComplete={type}
        type={type === "name" ? "text" : "email"}
        required
        disabled={disabled}
        className="col-span-2 sm:col-span-1"
        value={state.value}
        onBlur={handleBlur}
        onChange={(e) => handleChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={name + "-help"}
      />
      <Button
        type="submit"
        aria-label={type === "name" ? m.save_name() : m.save_email()}
        className="min-w-18 max-sm:col-start-2 max-sm:row-start-1 max-sm:h-9"
        disabled={disabled || !canSave || saving}
      >
        {saving ? <Loader2 className="animate-spin" /> : m.save()}
      </Button>
      <p
        id={name + "-help"}
        role={error ? "alert" : undefined}
        className={
          error
            ? "col-span-2 text-sm text-destructive"
            : "col-span-2 text-sm text-muted-foreground"
        }
      >
        {error || description}
      </p>
    </div>
  );
}
