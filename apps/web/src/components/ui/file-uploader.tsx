import { useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";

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
    if (files.length > 1) return toast.error("Choose one file at a time.");
    const file = files[0];
    const message = validate(file);
    if (message) return toast.error(message);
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
