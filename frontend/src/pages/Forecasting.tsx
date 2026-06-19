import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ReferenceLine,
} from "recharts"
import { AlertTriangle, Brain } from "lucide-react"
import { getForecast } from "@/services/predictionApi"
import * as api from "@/services/bloodRecordsApi"

interface ForecastResponse {
  generatedAt: string
  horizonDays: number
  modelReady: boolean
  forecasts: Array<{
    bloodGroup: string
    predictions: Array<{
      date: string
      predictedUnits: number
    }>
  }>
}

interface TransfusionItem {
  id: number
  patientId: string
  patientName: string
  patientAge: string
  patientGender: string
  bloodGroup: string
  unitsRequested: number
  unitsUsed: number
  dateTime: string
  ward: string
  doctor: string
  clinicalIndication: string
  urgencyLevel: string
  status: string
  loggedBy: string
}

interface InventoryItem {
  id: number
  bloodGroup: string
  component: string
  quantity: number
  collectionDate: string
  expiryDate: string
  status: string
}

const BLOOD_GROUPS = ["All Groups", "A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
const HORIZONS = [7, 14, 30]

function formatDate(iso: string): string {
  const datePart = iso.split("T")[0]
  const [, m, d] = datePart.split("-")
  return `${d}/${m}`
}

export default function ForecastingPage() {
  const [bloodGroup, setBloodGroup] = useState("All Groups")
  const [horizonDays, setHorizonDays] = useState(7)
  const [transfusions, setTransfusions] = useState<TransfusionItem[]>([])
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [forecast, setForecast] = useState<ForecastResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [trans, inv, fc] = await Promise.all([
          api.fetchTransfusions(),
          api.fetchInventory(),
          getForecast(horizonDays),
        ])
        setTransfusions(trans)
        setInventory(inv)
        setForecast(fc as any)
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [horizonDays])

  const modelReady = forecast?.modelReady ?? false

  // ── Build last 14 days of REAL historical usage from transfusions ──
  const historicalData = useMemo(() => {
    const days: Record<string, number> = {}
    const today = new Date()
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today)
      d.setDate(today.getDate() - i)
      const key = d.toISOString().split("T")[0]
      days[key] = 0
    }
    transfusions.forEach((t) => {
      if (bloodGroup !== "All Groups" && t.bloodGroup !== bloodGroup) return
      const dateKey = t.dateTime.split("T")[0]
      if (dateKey in days) {
        days[dateKey] += t.unitsUsed
      }
    })
    return Object.entries(days).map(([date, units]) => ({
      day: formatDate(date),
      historical: units,
      predicted: null as number | null,
    }))
  }, [transfusions, bloodGroup])

  // ── Combine historical + predicted into one chart dataset ──
  const chartData = useMemo(() => {
    if (!modelReady || !forecast) return historicalData

    const relevantForecasts = bloodGroup === "All Groups"
      ? forecast.forecasts
      : forecast.forecasts.filter((f: any) => f.bloodGroup === bloodGroup)

    const predictedByDate: Record<string, number> = {}
    relevantForecasts.forEach((f: any) => {
      f.predictions.forEach((p: any) => {
        predictedByDate[p.date] = (predictedByDate[p.date] ?? 0) + p.predictedUnits
      })
    })

    const predictedPoints = Object.entries(predictedByDate).map(([date, units]) => ({
      day: formatDate(date),
      historical: null as number | null,
      predicted: units,
    }))

    return [...historicalData, ...predictedPoints]
  }, [historicalData, forecast, modelReady, bloodGroup])

  // ── Forecast summary table — only meaningful once model is ready ──
  const forecastSummary = useMemo(() => {
    if (!modelReady || !forecast) return []
    return forecast.forecasts.map((f: any) => {
      const currentStock = inventory
        .filter((i: any) => i.bloodGroup === f.bloodGroup)
        .reduce((sum: number, i: any) => sum + i.quantity, 0)
      const totalPredicted = f.predictions.reduce((sum: number, p: any) => sum + p.predictedUnits, 0)
      return {
        bloodGroup: f.bloodGroup,
        currentStock,
        predictedDemand: totalPredicted,
        stockGap: currentStock - totalPredicted,
      }
    })
  }, [forecast, modelReady, inventory])

  const criticalGaps = forecastSummary.filter((item: any) => item.stockGap < 0)

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Forecasting</h1>
          <p className="text-sm text-gray-500 mt-1">Demand prediction and inventory planning</p>
        </div>
        <Card>
          <CardContent className="p-12 flex justify-center">
            <p className="text-sm text-gray-400">Loading forecast data...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Forecasting</h1>
        <p className="text-sm text-gray-500 mt-1">Demand prediction and inventory planning</p>
      </div>

      {/* Control Bar */}
      <div className="flex items-center gap-4">
        <Select value={bloodGroup} onValueChange={setBloodGroup}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="Select blood group" />
          </SelectTrigger>
          <SelectContent>
            {BLOOD_GROUPS.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select value={String(horizonDays)} onValueChange={(v) => setHorizonDays(Number(v))}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Forecast horizon" />
          </SelectTrigger>
          <SelectContent>
            {HORIZONS.map((h) => <SelectItem key={h} value={String(h)}>{h} days</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Not-ready banner — only shows when model isn't connected yet */}
      {!modelReady && (
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg flex items-start gap-3">
          <Brain className="h-5 w-5 text-gray-400 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-gray-700">Prediction Model Not Yet Active</p>
            <p className="text-sm text-gray-500 mt-1">
              The chart below shows real historical usage. Predicted demand and the
              forecast summary table will populate automatically once the trained
              model is connected on the backend.
            </p>
          </div>
        </div>
      )}

      {/* Chart — real historical data always, predicted overlay only if model ready */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">
            Historical Usage{modelReady ? " & Forecast" : ""}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              {modelReady && (
                <ReferenceLine
                  x={historicalData[historicalData.length - 1]?.day}
                  stroke="#666"
                  strokeDasharray="5 5"
                  label={{ value: "Today", position: "top", fontSize: 12, fill: "#666" }}
                />
              )}
              <Line
                type="monotone"
                dataKey="historical"
                stroke="#6b7280"
                strokeWidth={2}
                name="Historical"
                dot={{ fill: "#6b7280", strokeWidth: 2 }}
                connectNulls={false}
              />
              {modelReady && (
                <Line
                  type="monotone"
                  dataKey="predicted"
                  stroke="#A32D2D"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Predicted"
                  dot={{ fill: "#A32D2D", strokeWidth: 2 }}
                  connectNulls={false}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Forecast Summary Table — only when model is ready */}
      {modelReady && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Forecast Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Blood Group</TableHead>
                  <TableHead className="text-right">Current Stock</TableHead>
                  <TableHead className="text-right">Predicted Demand</TableHead>
                  <TableHead className="text-right">Stock Gap</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {forecastSummary.map((item: any) => (
                  <TableRow key={item.bloodGroup}>
                    <TableCell className="font-medium">{item.bloodGroup}</TableCell>
                    <TableCell className="text-right">{item.currentStock}</TableCell>
                    <TableCell className="text-right">{item.predictedDemand}</TableCell>
                    <TableCell className={`text-right font-medium ${
                      item.stockGap < 0 ? "text-red-600" : "text-green-600"
                    }`}>
                      {item.stockGap > 0 ? `+${item.stockGap}` : item.stockGap}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Urgent Stock Warning — only when model is ready and gaps exist */}
      {modelReady && criticalGaps.length > 0 && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-red-800">Urgent Stock Warning</p>
            <p className="text-sm text-red-700 mt-1">
              The following blood groups are projected to have insufficient stock:{" "}
              <span className="font-semibold">
                {criticalGaps.map((item: any) => item.bloodGroup).join(", ")}
              </span>
              . Immediate action recommended to prevent shortages.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
