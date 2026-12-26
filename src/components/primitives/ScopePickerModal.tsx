import { createPortal } from "react-dom";

interface ScopeOption {
  key: string;
  label: string;
}

interface ScopePickerModalProps {
  title?: string;
  options: ScopeOption[];
  selectedKey: string;
  onSelect: (key: string) => void;
  onClose: () => void;
}

export function ScopePickerModal({ title, options, selectedKey, onSelect, onClose }: ScopePickerModalProps) {
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-8"
      onClick={onClose}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="receipt-grain w-full max-w-[23.75rem] rounded-xl bg-paper px-5 py-4 sm:max-w-[26.875rem]"
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <p className="relative z-[2] border-b-2 border-ink pb-2 text-center text-xs font-bold uppercase tracking-widest">
            {title}
          </p>
        )}
        <div className="no-scrollbar relative z-[2] flex max-h-[60vh] flex-col overflow-y-auto">
          {options.map((opt) => (
            <button
              key={opt.key}
              type="button"
              autoFocus={opt.key === selectedKey}
              onClick={() => onSelect(opt.key)}
              className={[
                "flex shrink-0 items-center justify-between border-b border-dashed border-ink-muted px-2 py-3 text-left last:border-b-0",
                "font-mono-receipt text-sm font-bold uppercase tracking-wide",
                opt.key === selectedKey ? "text-ink" : "text-ink-muted",
              ].join(" ")}
            >
              {opt.label}
              {opt.key === selectedKey && <span aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
