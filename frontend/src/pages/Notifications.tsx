import { useDashboardData } from "@/hooks/useDashboardData"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Bell } from "lucide-react"
import StatusBadge from "@/components/ui/StatusBadge"

export default function NotificationsPage() {
  const { dataLoading, alerts, suggestions } = useDashboardData()

  const hasAlerts = alerts.length > 0
  const hasSuggestions = suggestions.length > 0

  if (dataLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
          <p className="text-sm text-muted-foreground mt-1">Active alerts and stock suggestions</p>
        </div>
        <Card className="border-border">
          <CardContent className="p-12 flex justify-center">
            <p className="text-sm text-muted-foreground">Loading...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded bg-slate-100 text-slate-600 flex items-center justify-center">
          <Bell className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
          <p className="text-sm text-muted-foreground mt-1">Active alerts and stock suggestions, updated live</p>
        </div>
      </div>

      <Card className="border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-foreground">Active Alerts</CardTitle>
            <span className={`rounded border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
              alerts.some((alert) => alert.severity === "critical")
                ? "border-status-critical-border bg-status-critical-bg text-status-critical-text"
                : "border-border bg-slate-50 text-slate-600"
            }`}>
              {alerts.length} active
            </span>
          </div>
        </CardHeader>
        <CardContent>
          {hasAlerts ? (
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`rounded border border-l-4 p-3 ${
                    alert.severity === "critical"
                      ? "border-status-critical-border border-l-status-critical bg-status-critical-bg"
                      : "border-status-warn-border border-l-status-warn bg-status-warn-bg"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-foreground text-sm">{alert.title}</span>
                    <StatusBadge status={alert.severity} />
                  </div>
                  <p className="text-sm text-slate-700">{alert.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-10 h-10 rounded bg-status-ok-bg border border-status-ok-border flex items-center justify-center mb-3">
                <Activity className="h-5 w-5 text-status-ok" />
              </div>
              <p className="text-sm font-medium text-foreground">All stock levels are healthy</p>
              <p className="text-xs text-muted-foreground mt-1">No alerts at this time</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-foreground">Stock Suggestions</CardTitle>
            <span className="rounded border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide border-border bg-slate-50 text-slate-600">
              {suggestions.length}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          {hasSuggestions ? (
            <div className="space-y-3">
              {suggestions.map((rec) => (
                <div key={rec.id} className="rounded border border-border bg-card p-3">
                  <div className="flex items-start gap-3">
                    <StatusBadge status={rec.tag} />
                    <p className="text-sm text-slate-700">{rec.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-10 h-10 rounded bg-status-ok-bg border border-status-ok-border flex items-center justify-center mb-3">
                <Activity className="h-5 w-5 text-status-ok" />
              </div>
              <p className="text-sm font-medium text-foreground">No suggestions right now</p>
              <p className="text-xs text-muted-foreground mt-1">Stock levels are within acceptable ranges</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
