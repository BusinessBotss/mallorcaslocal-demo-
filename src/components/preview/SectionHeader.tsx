"use client";

export function SectionHeader({
  label,
  action,
  onAction,
}: {
  label: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex items-baseline justify-between mb-5">
      <h2
        className="text-[11px] font-semibold tracking-[0.14em] uppercase"
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--color-text-muted)",
        }}
      >
        {label}
      </h2>
      {action && onAction && (
        <button
          onClick={onAction}
          className="text-[12px] font-semibold"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-gold)",
          }}
        >
          {action}
        </button>
      )}
    </div>
  );
}
