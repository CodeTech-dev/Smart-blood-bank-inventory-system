const VARIANTS = {
  ok: { wrap: "bg-status-ok-bg text-status-ok-text border-status-ok-border", dot: "bg-status-ok" },
  warn: { wrap: "bg-status-warn-bg text-status-warn-text border-status-warn-border", dot: "bg-status-warn" },
  critical: { wrap: "bg-status-critical-bg text-status-critical-text border-status-critical-border", dot: "bg-status-critical" },
  info: { wrap: "bg-sky-50 text-sky-800 border-sky-200", dot: "bg-status-info" },
  neutral: { wrap: "bg-slate-50 text-slate-600 border-border", dot: "bg-slate-400" },
}

const STATUS_MAP: Record<string, keyof typeof VARIANTS> = {
  Available: "ok", Cleared: "ok", Completed: "ok",
  Low: "warn", Pending: "warn", Issued: "warn",
  Expired: "critical", Rejected: "critical", Cancelled: "critical", Reactive: "critical",
  critical: "critical", warning: "warn", Urgent: "critical", Restock: "info",
  Prioritise: "warn", "Higher uncertainty": "warn",
}

export default function StatusBadge({ status }: { status: string }) {
  const v = VARIANTS[STATUS_MAP[status] ?? "neutral"]

  return (
    <span className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${v.wrap}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${v.dot}`} />
      {status}
    </span>
  )
}
