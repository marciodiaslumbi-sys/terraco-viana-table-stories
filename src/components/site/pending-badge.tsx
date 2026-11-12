export function PendingBadge({ show = true, label = "a confirmar" }: { show?: boolean; label?: string }) {
  if (!show) return null;
  return (
    <span className="ml-2 inline-flex items-center rounded-full border border-primary/40 px-2 py-0.5 align-middle text-[0.62rem] font-medium uppercase tracking-[0.18em] text-primary/90">
      {label}
    </span>
  );
}
