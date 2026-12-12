import type { ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import PasswordInput from "@/components/ui/password-input";

export type TextField = {
  name: string;
  state: {
    value: string;
    meta: { errors: ({ message: string } | undefined)[] };
  };
  handleBlur: () => void;
  handleChange: (value: string) => void;
};

export function FormField({
  field,
  label,
  type = "text",
  autoComplete,
  placeholder,
  action,
  hint,
}: {
  field: TextField;
  label: string;
  type?: "email" | "text" | "password";
  autoComplete: string;
  placeholder: string;
  action?: ReactNode;
  hint?: string;
}) {
  const { name, state, handleBlur, handleChange } = field;
  const error = state.meta.errors[0]?.message;
  const Field = type === "password" ? PasswordInput : Input;
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-1">
        <Label htmlFor={name}>{label}</Label>
        {action}
      </div>
      <Field
        type={type}
        name={name}
        id={name}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required
        value={state.value}
        onBlur={handleBlur}
        onChange={(e) => handleChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? name + "-help" : undefined}
      />
      {error ? (
        <p
          id={name + "-help"}
          role="alert"
          className="text-sm text-destructive"
        >
          {error}
        </p>
      ) : hint ? (
        <p
          id={name + "-help"}
          className="text-xs leading-relaxed text-muted-foreground"
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}
