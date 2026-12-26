import { useState } from "react";
import { ScopePickerModal } from "@/components/primitives/ScopePickerModal";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  error?: boolean;
  className?: string;
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  error = false,
  className = "",
}: SelectFieldProps) {
  const [open, setOpen] = useState(false);
  const selected = options.find((opt) => opt.value === value);

  return (
    <div className={`block ${className}`}>
      <span
        className={`mb-1 block text-xs font-bold uppercase tracking-wide ${
          error ? "text-red-600" : "text-ink-muted"
        }`}
      >
        {label}
      </span>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`${label}: ${selected?.label ?? ""}`}
        className={[
          "flex w-full items-center justify-between gap-2 bg-transparent px-1 py-2 text-left",
          "font-mono-receipt text-base outline-none",
          error
            ? "border-b-2 border-red-600 text-red-600"
            : "border-b-2 border-ink text-ink focus-visible:border-b-[3px]",
        ].join(" ")}
      >
        <span className="truncate">{selected?.label}</span>
        <span aria-hidden="true">▼</span>
      </button>
      {open && (
        <ScopePickerModal
          title={label}
          // an empty value is the "Select …" prompt, not a choice
          options={options
            .filter((opt) => opt.value !== "")
            .map((opt) => ({ key: opt.value, label: opt.label }))}
          selectedKey={value}
          onSelect={(key) => {
            onChange(key);
            setOpen(false);
          }}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
