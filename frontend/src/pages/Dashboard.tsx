import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, TrendingUp, Clock, Activity } from "lucide-react"
import { useDashboardData } from "@/hooks/useDashboardData"

function getStatusColor(status: string) {
  switch (status) {
    case "healthy": return "bg-green-500"
    case "low": return "bg-amber-500"
    case "critical": return "bg-red-500"
    case "unconfigured": return "bg-slate-300"
    default: return "bg-slate-300"
  }
}

export default function DashboardPage() {
  const {
    dataLoading,
    bloodInventory,
    totalUnits,
    criticalStock,
    unitsExpiringIn7Days,
    unitsUsedToday,
  } = useDashboardData()

  const metrics = [
    { label: "Total Units in Stock", value: totalUnits.toLocaleString(), icon: Activity, color: "text-slate-900" },
    { label: "Critical Stock", value: String(criticalStock), icon: AlertTriangle, color: "text-red-600" },
    { label: "Units Expiring in 7 Days", value: String(unitsExpiringIn7Days), icon: Clock, color: "text-amber-600" },
    { label: "Units Used Today", value: String(unitsUsedToday), icon: TrendingUp, color: "text-slate-900" },
  ]

  if (dataLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Blood bank inventory overview</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="border-slate-200">
              <CardContent className="p-6">
                <div className="h-6 bg-slate-200 rounded w-3/4 mb-2" />
                <div className="h-8 bg-slate-200 rounded w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Blood bank inventory overview</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <Card key={metric.label} className="border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{metric.label}</p>
                  <p className={`text-2xl font-semibold mt-1 ${metric.color}`}>{metric.value}</p>
                </div>
                <metric.icon className={`h-8 w-8 ${metric.color} opacity-50`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Blood Inventory */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg font-medium">Blood Inventory by Group</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {bloodInventory.map((item) => (
              <div key={item.group} className="p-3 border border-slate-100 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-slate-900">{item.group}</span>
                  {item.status === "unconfigured" ? (
                    <span className="text-xs text-slate-400 italic">not configured</span>
                  ) : (
                    <span className="text-sm text-slate-500">{item.units} units</span>
                  )}
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getStatusColor(item.status)} rounded-full`}
                    style={{ width: item.status === "unconfigured" ? "0%" : `${Math.min((item.units / item.max) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

    </div>
  )
}
