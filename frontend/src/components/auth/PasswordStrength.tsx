export function getPasswordScore(pw: string): number {
  let score = 0
  if (pw.length >= 8) score++
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++
  if (/\d/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  return score
}

const LABELS = ["Weak", "Weak", "Fair", "Good", "Strong"]
const BAR_COLORS = [
  "bg-status-critical", "bg-status-critical", "bg-status-warn", "bg-status-ok", "bg-status-ok",
]
const TEXT_COLORS = [
  "text-status-critical-text", "text-status-critical-text", "text-status-warn-text",
  "text-status-ok-text", "text-status-ok-text",
]

export default function PasswordStrength({ password }: { password: string }) {
  if (!password) return null
  const score = getPasswordScore(password)

  return (
    <div className="flex items-center gap-3 pt-1">
      <div className="flex flex-1 gap-1">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-sm ${i <= score ? BAR_COLORS[score] : "bg-slate-200"}`}
          />
        ))}
      </div>
      <span className={`text-xs font-semibold ${TEXT_COLORS[score]}`}>{LABELS[score]}</span>
    </div>
  )
}
