import { m } from "@/paraglide/messages.js";
import { useRef, useState, type ReactNode } from "react";
import { toast } from "@/components/ui/toast";

type Props = {
  accept: string[];
  label: string;
  className: string;
  disabled?: boolean;
  validate: (file: File) => string | undefined;
  onSelect: (file: File) => void;
  children: ReactNode | ((dragging: boolean) => ReactNode);
};

export function FileUploader({
  accept,
  label,
  className,
  disabled,
  validate,
  onSelect,
  children,
}: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  function choose(files: FileList | null) {
    if (disabled || !files?.length) return;
    const file = files[0];
    const message =
      files.length > 1 ? m.upload_one_file() : validate(file);
    if (message) {
      toast.add({
        type: "warning",
        title: m.upload_file_rejected(),
        description: message,
      });
      return;
    }
    onSelect(file);
  }

  return (
    <>
      <button
        type="button"
        className={className}
        aria-label={label}
        disabled={disabled}
        data-dragging={dragging}
        onClick={() => input.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          choose(event.dataTransfer.files);
        }}
      >
        {typeof children === "function" ? children(dragging) : children}
      </button>
      <input
        hidden
        ref={input}
        disabled={disabled}
        type="file"
        accept={accept.join(",")}
        onChange={(event) => {
          choose(event.target.files);
          event.target.value = "";
        }}
      />
    </>
  );
}
