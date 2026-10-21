import { Link } from "react-router-dom"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Activity, AlertTriangle, Clock, TrendingUp, RefreshCw, Bell } from "lucide-react"
import { useDashboardData } from "@/hooks/useDashboardData"

const STATUS_STYLES: Record<string, { bar: string; tile: string }> = {
  healthy: { bar: "bg-status-ok", tile: "border-border bg-card" },
  low: { bar: "bg-status-warn", tile: "border-status-warn-border bg-status-warn-bg" },
  critical: { bar: "bg-status-critical", tile: "border-status-critical-border bg-status-critical-bg" },
  unconfigured: { bar: "bg-slate-300", tile: "border-border bg-card" },
}

export default function DashboardPage() {
  const {
    dataLoading, bloodInventory, totalUnits, criticalStock,
    unitsExpiringIn7Days, unitsUsedToday, alerts,
    lastUpdated, isRefreshing, refetch,
  } = useDashboardData()

  const header = (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Blood bank inventory overview</p>
      </div>
      <div className="flex items-center gap-3">
        {lastUpdated && (
          <span className="text-xs text-muted-foreground">
            Updated {lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        )}
        <Button variant="outline" size="icon" onClick={refetch} disabled={dataLoading || isRefreshing} aria-label="Refresh dashboard">
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
        </Button>
      </div>
    </div>
  )

  if (dataLoading) {
    return (
      <div className="space-y-6">
        {header}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
          {[...Array(4)].map((_, i) => (
            <Card key={i}><CardContent className="p-5 space-y-3">
              <div className="h-3 bg-slate-200 rounded w-2/3" />
              <div className="h-8 bg-slate-200 rounded w-1/2" />
              <div className="h-3 bg-slate-200 rounded w-3/4" />
            </CardContent></Card>
          ))}
        </div>
      </div>
    )
  }

  const configured = bloodInventory.filter((g) => g.status !== "unconfigured").length
  const groupsWithStock = bloodInventory.filter((g) => g.units > 0).length
  const criticalAlerts = alerts.filter((a) => a.severity === "critical").length
  const hasCritical = criticalStock > 0

  const criticalNote =
    configured === 0 ? "Thresholds not set"
    : hasCritical ? "Action required"
    : "All groups healthy"

  const metrics = [
    {
      label: "Total units in stock", value: totalUnits.toLocaleString(), unit: "units",
      note: `Across ${groupsWithStock} blood group${groupsWithStock === 1 ? "" : "s"}`,
      icon: Activity, iconStyle: "bg-slate-100 text-slate-600", card: "",
    },
    {
      label: "Critical stock", value: String(criticalStock), unit: "groups",
      note: criticalNote, icon: AlertTriangle,
      iconStyle: hasCritical ? "bg-status-critical-bg text-status-critical" : "bg-slate-100 text-slate-600",
      card: hasCritical ? "border-status-critical-border bg-status-critical-bg/40" : "",
    },
    {
      label: "Expiring in 7 days", value: String(unitsExpiringIn7Days), unit: "units",
      note: "Within the next 7 days", icon: Clock,
      iconStyle: "bg-status-warn-bg text-status-warn", card: "",
    },
    {
      label: "Used today", value: String(unitsUsedToday), unit: "units",
      note: "From today's transfusions", icon: TrendingUp,
      iconStyle: "bg-slate-100 text-slate-600", card: "",
    },
  ]

  return (
    <div className="space-y-6">
      {header}

      {alerts.length > 0 && (
        <Link
          to="/notifications"
          className={`flex items-center gap-3 rounded border px-4 py-2.5 text-sm font-medium ${
            criticalAlerts > 0
              ? "border-status-critical-border bg-status-critical-bg text-status-critical-text"
              : "border-status-warn-border bg-status-warn-bg text-status-warn-text"
          }`}
        >
          <Bell className="h-4 w-4 shrink-0" />
          <span>{alerts.length} active alert{alerts.length === 1 ? "" : "s"}</span>
          <span className="ml-auto underline">View notifications</span>
        </Link>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <Card key={m.label} className={m.card}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{m.label}</p>
                <div className={`h-9 w-9 shrink-0 rounded flex items-center justify-center ${m.iconStyle}`}>
                  <m.icon className="h-[18px] w-[18px]" />
                </div>
              </div>
              <p className="mt-2 flex items-baseline gap-1.5">
                <span className="tnum text-3xl font-bold text-foreground">{m.value}</span>
                <span className="text-sm text-muted-foreground">{m.unit}</span>
              </p>
              <p className="mt-2 text-xs text-muted-foreground">{m.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-border">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Blood Inventory by Group</h2>
              <p className="text-sm text-muted-foreground mt-0.5">Current stock against your configured thresholds</p>
            </div>
            <span className="rounded border border-border bg-slate-50 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
              {bloodInventory.length} blood types
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {bloodInventory.map((g) => {
              const s = STATUS_STYLES[g.status] ?? STATUS_STYLES.unconfigured
              const pct = g.status === "unconfigured" ? 0 : Math.min((g.units / g.max) * 100, 100)
              return (
                <div key={g.group} className={`rounded border p-3 ${s.tile}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="flex items-center gap-1.5 tnum text-base font-bold text-foreground">
                      {g.group}
                      {g.status === "critical" && <span className="h-1.5 w-1.5 rounded-full bg-status-critical" />}
                    </span>
                    {g.status === "unconfigured" ? (
                      <Link to="/settings" className="text-xs text-primary hover:underline">Set threshold</Link>
                    ) : (
                      <span className="tnum text-sm text-slate-600">
                        <span className="font-semibold text-foreground">{g.units}</span> units
                      </span>
                    )}
                  </div>
                  <div className="h-2 rounded-sm bg-slate-100 overflow-hidden">
                    <div className={`h-full rounded-sm ${s.bar}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
