import { apiFetch } from "./apiClient"

interface InventoryItem {
  id: number
  bloodGroup: string
  component: string
  quantity: number
  collectionDate: string
  expiryDate: string
  status: string
}

interface DonationItem {
  id: number
  donorId: string
  bloodGroup: string
  volume: number
  donationDate: string
  screeningStatus: string
}

interface TransfusionItem {
  id: number
  patientId: string
  patientName: string
  patientAge: string
  patientGender: string
  bloodGroup: string
  component: string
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

// ── Inventory ──────────────────────────────────────────────────
export async function fetchInventory(): Promise<InventoryItem[]> {
  const res = await apiFetch("/inventory/")
  return res.json()
}

export async function createInventory(data: Omit<InventoryItem, "id" | "status">): Promise<InventoryItem> {
  const res = await apiFetch("/inventory/", {
    method: "POST",
    body: JSON.stringify(data),
  })
  return res.json()
}

export async function updateInventory(id: number, data: Partial<Omit<InventoryItem, "id" | "status">>): Promise<InventoryItem> {
  const res = await apiFetch(`/inventory/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  })
  return res.json()
}

export async function deleteInventory(id: number): Promise<void> {
  await apiFetch(`/inventory/${id}`, { method: "DELETE" })
}

// ── Donations ──────────────────────────────────────────────────
export async function fetchDonations(): Promise<DonationItem[]> {
  const res = await apiFetch("/donations/")
  return res.json()
}

export async function createDonation(data: Omit<DonationItem, "id">): Promise<DonationItem> {
  const res = await apiFetch("/donations/", {
    method: "POST",
    body: JSON.stringify(data),
  })
  return res.json()
}

export async function updateDonation(id: number, data: Partial<DonationItem>): Promise<DonationItem> {
  const res = await apiFetch(`/donations/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  })
  return res.json()
}

export async function deleteDonation(id: number): Promise<void> {
  await apiFetch(`/donations/${id}`, { method: "DELETE" })
}

// ── Transfusions ───────────────────────────────────────────────
export async function fetchTransfusions(): Promise<TransfusionItem[]> {
  const res = await apiFetch("/transfusions/")
  return res.json()
}

export async function createTransfusion(data: Omit<TransfusionItem, "id">): Promise<TransfusionItem> {
  const res = await apiFetch("/transfusions/", {
    method: "POST",
    body: JSON.stringify(data),
  })
  return res.json()
}

export async function updateTransfusion(id: number, data: Partial<TransfusionItem>): Promise<TransfusionItem> {
  const res = await apiFetch(`/transfusions/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  })
  return res.json()
}

export async function deleteTransfusion(id: number): Promise<void> {
  await apiFetch(`/transfusions/${id}`, { method: "DELETE" })
}
