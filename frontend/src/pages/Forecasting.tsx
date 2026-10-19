import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Play, Brain, AlertTriangle } from "lucide-react"
import { getForecast, ForecastResponse } from "@/services/predictionApi"
import * as api from "@/services/bloodRecordsApi"
import { TransfusionItem } from "@/components/BloodRecords/types"

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
const BLOOD_COMPONENTS = ["Whole Blood", "FFP"]
const HORIZONS = [
  { label: "1 Month", value: 1 },
  { label: "2 Months", value: 2 },
  { label: "3 Months", value: 3 },
]

const HIGH_UNCERTAINTY_SERIES = [{ bloodGroup: "O+", component: "Whole Blood" }]

function isHighUncertainty(bloodGroup: string, component: string): boolean {
  return HIGH_UNCERTAINTY_SERIES.some(
    (s) => s.bloodGroup === bloodGroup && s.component === component
  )
}

function getMonthName(monthNum: number): string {
  return new Date(2000, monthNum - 1, 1).toLocaleString("default", { month: "long" })
}

function formatDateLabel(iso: string): string {
  const [y, m] = iso.split("-")
  return `${m}/${y}`
}

interface SelectedRow {
  bloodGroup: string
  component: string
}

export default function ForecastingPage() {
  // ── Filter state ──
  const [bloodGroup, setBloodGroup] = useState("All Groups")
  const [component, setComponent] = useState("All Components")
  const [horizon, setHorizon] = useState(1)

  // ── Result state ──
  const [forecast, setForecast] = useState<ForecastResponse | null>(null)
  const [transfusions, setTransfusions] = useState<TransfusionItem[]>([])
  const [selectedRow, setSelectedRow] = useState<SelectedRow | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [hasRun, setHasRun] = useState(false)
  const [error, setError] = useState("")

  const handleRunForecast = async () => {
    setIsLoading(true)
    setError("")
    setForecast(null)
    setSelectedRow(null)

    try {
      const [fc, trans] = await Promise.all([
        getForecast(),
        api.fetchTransfusions(),
      ])
      setForecast(fc)
      setTransfusions(trans)
      setHasRun(true)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate forecast"
      )
    } finally {
      setIsLoading(false)
    }
  }

  // ── Filter the 16 series based on dropdown selections ──
  const filteredForecasts = useMemo(() => {
    if (!forecast) return []
    return forecast.forecasts.filter((f) => {
      if (bloodGroup !== "All Groups" && f.bloodGroup !== bloodGroup) return false
      if (component !== "All Components" && f.component !== component) return false
      return true
    })
  }, [forecast, bloodGroup, component])

  // ── Historical usage chart for the selected row ──
  const historicalData = useMemo(() => {
    if (!selectedRow) return []
    const months: Record<string, number> = {}
    const today = new Date()
    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`
      months[key] = 0
    }
    transfusions.forEach((t) => {
      if (t.bloodGroup !== selectedRow.bloodGroup) return
      if ((t as any).component !== selectedRow.component) return
      const dateKey = t.dateTime.split("T")[0].slice(0, 7)
      if (dateKey in months) months[dateKey] += t.unitsUsed
    })
    return Object.entries(months).map(([key, units]) => ({
      month: formatDateLabel(key),
      units,
    }))
  }, [transfusions, selectedRow])

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Forecasting</h1>
        <p className="text-sm text-slate-500 mt-1">
          Blood demand prediction · Select filters and run forecast
        </p>
      </div>

      {/* Control Bar */}
      <div className="flex flex-wrap items-end gap-4">
        <div className="space-y-1">
          <p className="text-xs text-slate-500 font-medium">Blood Group</p>
          <Select value={bloodGroup} onValueChange={setBloodGroup}>
            <SelectTrigger className="w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Groups">All Groups</SelectItem>
              {BLOOD_GROUPS.map((g) => (
                <SelectItem key={g} value={g}>{g}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <p className="text-xs text-slate-500 font-medium">Component</p>
          <Select value={component} onValueChange={setComponent}>
            <SelectTrigger className="w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Components">All Components</SelectItem>
              {BLOOD_COMPONENTS.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <p className="text-xs text-slate-500 font-medium">Horizon</p>
          <Select
            value={String(horizon)}
            onValueChange={(v) => setHorizon(Number(v))}
          >
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {HORIZONS.map((h) => (
                <SelectItem key={h.value} value={String(h.value)}>
                  {h.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          className="bg-primary hover:bg-primary-hover text-primary-foreground"
          onClick={handleRunForecast}
          disabled={isLoading}
        >
          <Play className="h-4 w-4 mr-2" />
          {isLoading ? "Running..." : "Run Forecast"}
        </Button>
      </div>

      {/* Error state */}
      {error && (
        <Card className="border-red-200">
          <CardContent className="p-4 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
            <p className="text-sm text-red-700">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Empty state — before first run */}
      {!hasRun && !isLoading && !error && (
        <Card className="border-slate-200">
          <CardContent className="p-12 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <Brain className="h-7 w-7 text-slate-400" />
            </div>
            <p className="text-base font-medium text-slate-700">
              Select filters and click Run Forecast
            </p>
            <p className="text-sm text-slate-400 mt-1">
              Results will appear here after running
            </p>
          </CardContent>
        </Card>
      )}

      {/* Loading state */}
      {isLoading && (
        <Card className="border-slate-200">
          <CardContent className="p-12 flex justify-center">
            <p className="text-sm text-slate-400">Generating forecast...</p>
          </CardContent>
        </Card>
      )}

      {/* Forecast Results Table */}
      {hasRun && !isLoading && forecast && (
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-medium">
              Forecast Results —{" "}
              {forecast.targetMonth
                ? getMonthName(forecast.targetMonth)
                : "Next Month"}
              {horizon > 1 ? ` + ${horizon - 1} month(s)` : ""}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {filteredForecasts.length === 0 ? (
              <p className="text-sm text-slate-400 py-8 text-center">
                No results match the selected filters
              </p>
            ) : (
              <>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Blood Group</TableHead>
                      <TableHead>Component</TableHead>
                      <TableHead className="text-right">
                        Predicted Units
                      </TableHead>
                      <TableHead>Note</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredForecasts.map((f) => {
                      const isSelected =
                        selectedRow?.bloodGroup === f.bloodGroup &&
                        selectedRow?.component === f.component
                      const uncertain = isHighUncertainty(
                        f.bloodGroup,
                        f.component
                      )
                      return (
                        <TableRow
                          key={`${f.bloodGroup}-${f.component}`}
                          className={`cursor-pointer ${
                            isSelected ? "bg-slate-50 border-l-2 border-primary" : "hover:bg-slate-50"
                          }`}
                          onClick={() =>
                            setSelectedRow({
                              bloodGroup: f.bloodGroup,
                              component: f.component,
                            })
                          }
                        >
                          <TableCell className="font-medium">
                            {f.bloodGroup}
                          </TableCell>
                          <TableCell>{f.component}</TableCell>
                          <TableCell className="text-right font-medium">
                            {f.status === "insufficient_history" ? (
                              <span className="text-slate-400 text-sm">
                                Insufficient history
                              </span>
                            ) : (
                              f.predictedUnits
                            )}
                          </TableCell>
                          <TableCell>
                            {uncertain && (
                              <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 text-xs">
                                Higher uncertainty
                              </Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
                <p className="text-xs text-slate-400 mt-3">
                  Click any row to view historical usage below
                </p>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Historical Chart — appears when a row is clicked */}
      {selectedRow && (
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-medium">
              Historical Usage — {selectedRow.bloodGroup}{" "}
              {selectedRow.component}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {historicalData.every((d) => d.units === 0) ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <p className="text-sm font-medium text-slate-700">
                  No historical data yet
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Transfusion records for {selectedRow.bloodGroup}{" "}
                  {selectedRow.component} will appear here once recorded
                </p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="units"
                    stroke="#DC2626"
                    strokeWidth={2}
                    name="Units Used"
                    dot={{ fill: "#DC2626", strokeWidth: 2 }}
                    connectNulls={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
            {isHighUncertainty(selectedRow.bloodGroup, selectedRow.component) && (
              <p className="text-xs text-amber-600 mt-3">
                ⚠ {selectedRow.bloodGroup} {selectedRow.component} has higher
                month-to-month variability. Treat predictions as a rough guide.
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}