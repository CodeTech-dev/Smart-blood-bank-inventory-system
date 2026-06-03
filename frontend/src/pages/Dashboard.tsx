import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { AlertTriangle, TrendingUp, Clock, Activity } from "lucide-react"
import { useDashboardData } from "@/hooks/useDashboardData"

const forecastData = [
  { day: "Mon", actual: 45, forecast: 42 },
  { day: "Tue", actual: 52, forecast: 48 },
  { day: "Wed", actual: 38, forecast: 44 },
  { day: "Thu", actual: 0, forecast: 51 },
  { day: "Fri", actual: 0, forecast: 47 },
  { day: "Sat", actual: 0, forecast: 35 },
]

function getStatusColor(status: string) {
  switch (status) {
    case "healthy": return "bg-green-500"
    case "low": return "bg-amber-500"
    case "critical": return "bg-red-500"
    case "unconfigured": return "bg-gray-300"
    default: return "bg-gray-300"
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
    alerts,
    suggestions,
  } = useDashboardData()

  const metrics = [
    { label: "Total Units in Stock", value: totalUnits.toLocaleString(), icon: Activity, color: "text-gray-900" },
    { label: "Critical Stock", value: String(criticalStock), icon: AlertTriangle, color: "text-red-600" },
    { label: "Units Expiring in 7 Days", value: String(unitsExpiringIn7Days), icon: Clock, color: "text-amber-600" },
    { label: "Units Used Today", value: String(unitsUsedToday), icon: TrendingUp, color: "text-gray-900" },
  ]

  const hasAlerts = alerts.length > 0
  const hasSuggestions = suggestions.length > 0

  if (dataLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Blood bank inventory overview</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-8 bg-gray-200 rounded w-1/2" />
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
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Blood bank inventory overview</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{metric.label}</p>
                  <p className={`text-2xl font-semibold mt-1 ${metric.color}`}>{metric.value}</p>
                </div>
                <metric.icon className={`h-8 w-8 ${metric.color} opacity-50`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Blood Inventory and Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Blood Inventory by Group</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {bloodInventory.map((item) => (
                <div key={item.group} className="p-3 border border-gray-100 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">{item.group}</span>
                    {item.status === "unconfigured" ? (
                      <span className="text-xs text-gray-400 italic">not configured</span>
                    ) : (
                      <span className="text-sm text-gray-500">{item.units} units</span>
                    )}
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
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

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Demand Forecast (6 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="actual" fill="#6b7280" name="Actual" />
                <Bar dataKey="forecast" fill="#A32D2D" name="Forecast" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Alerts and Suggestions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Active Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            {hasAlerts ? (
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-3 rounded-lg border-l-4 ${
                      alert.severity === "critical" ? "bg-red-50 border-red-500" : "bg-amber-50 border-amber-500"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-gray-900 text-sm">{alert.title}</span>
                      <Badge
                        variant="outline"
                        className={alert.severity === "critical"
                          ? "bg-red-100 text-red-700 border-red-200"
                          : "bg-amber-100 text-amber-700 border-amber-200"
                        }
                      >
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{alert.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-3">
                  <Activity className="h-5 w-5 text-green-600" />
                </div>
                <p className="text-sm font-medium text-gray-900">All stock levels are healthy</p>
                <p className="text-xs text-gray-500 mt-1">No alerts at this time</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Stock Suggestions</CardTitle>
          </CardHeader>
          <CardContent>
            {hasSuggestions ? (
              <div className="space-y-3">
                {suggestions.map((rec) => (
                  <div key={rec.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Badge className={rec.tagColor}>{rec.tag}</Badge>
                      <p className="text-sm text-gray-700">{rec.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-3">
                  <Activity className="h-5 w-5 text-green-600" />
                </div>
                <p className="text-sm font-medium text-gray-900">No suggestions right now</p>
                <p className="text-xs text-gray-500 mt-1">Stock levels are within acceptable ranges</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
