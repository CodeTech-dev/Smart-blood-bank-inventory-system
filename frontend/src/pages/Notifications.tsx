import { useDashboardData } from "@/hooks/useDashboardData"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, Bell } from "lucide-react"

export default function NotificationsPage() {
  const { dataLoading, alerts, suggestions } = useDashboardData()

  const hasAlerts = alerts.length > 0
  const hasSuggestions = suggestions.length > 0

  if (dataLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Notifications</h1>
          <p className="text-sm text-slate-500 mt-1">Active alerts and stock suggestions</p>
        </div>
        <Card className="border-slate-200">
          <CardContent className="p-12 flex justify-center">
            <p className="text-sm text-slate-400">Loading...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Bell className="h-6 w-6 text-slate-700" />
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Notifications</h1>
          <p className="text-sm text-slate-500 mt-1">Active alerts and stock suggestions, updated live</p>
        </div>
      </div>

      <Card className="border-slate-200">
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
                    <span className="font-medium text-slate-900 text-sm">{alert.title}</span>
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
                  <p className="text-sm text-slate-600">{alert.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-3">
                <Activity className="h-5 w-5 text-green-600" />
              </div>
              <p className="text-sm font-medium text-slate-900">All stock levels are healthy</p>
              <p className="text-xs text-slate-500 mt-1">No alerts at this time</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg font-medium">Stock Suggestions</CardTitle>
        </CardHeader>
        <CardContent>
          {hasSuggestions ? (
            <div className="space-y-3">
              {suggestions.map((rec) => (
                <div key={rec.id} className="p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Badge className={rec.tagColor}>{rec.tag}</Badge>
                    <p className="text-sm text-slate-700">{rec.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-3">
                <Activity className="h-5 w-5 text-green-600" />
              </div>
              <p className="text-sm font-medium text-slate-900">No suggestions right now</p>
              <p className="text-xs text-slate-500 mt-1">Stock levels are within acceptable ranges</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
