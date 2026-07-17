import { apiFetch } from "./apiClient"

export interface SeriesForecast {
  bloodGroup: string
  component: string
  predictedUnits: number | null
  status: "ok" | "insufficient_history"
}

export interface ForecastResponse {
  generatedAt: string
  targetMonth: number
  modelReady: boolean
  forecasts: SeriesForecast[]
}

export async function getForecast(): Promise<ForecastResponse> {
  const res = await apiFetch("/predictions/forecast")
  return res.json()
}

export async function getStockPrediction() {
  // Will call GET /predictions/stock-risk
  // Returns which groups are at risk of hitting critical in next N days
  const res = await apiFetch("/predictions/stock-risk")
  return res.json()
}

export async function getDemandTrends() {
  // Will call GET /predictions/trends
  // Returns historical demand patterns per ward, blood group, indication
  const res = await apiFetch("/predictions/trends")
  return res.json()
}