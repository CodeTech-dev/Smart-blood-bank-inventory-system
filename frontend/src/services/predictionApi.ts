// import { apiFetch } from "./apiClient"

// These functions will be implemented when the model is ready.
// The forecasting and reports pages import from here — nothing
// else needs to change when the real model replaces these stubs.

export async function getForecast(_days: number = 7) {
  // Will call POST /predictions/forecast
  // Returns predicted units needed per blood group per day
  return Promise.resolve([])
}

export async function getStockPrediction() {
  // Will call GET /predictions/stock-risk
  // Returns which groups are at risk of hitting critical in next N days
  return Promise.resolve([])
}

export async function getDemandTrends() {
  // Will call GET /predictions/trends
  // Returns historical demand patterns per ward, blood group, indication
  return Promise.resolve([])
}