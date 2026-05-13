/**
 * Mock API Service for Blood Records
 * This simulates a backend API for testing in the browser.
 * Will be replaced with real HTTP calls when backend is ready.
 */

import { InventoryItem, DonationItem, TransfusionItem } from "@/components/BloodRecords/types"

// Simulated delay for realistic behavior
const API_DELAY = 500

// Mock data storage (persists during session)
let inventoryStore: InventoryItem[] = [
  {
    id: 1,
    bloodGroup: "A+",
    component: "Whole Blood",
    quantity: 45,
    collectionDate: "2024-01-10",
    expiryDate: "2024-02-14",
    status: "Available",
  },
  {
    id: 2,
    bloodGroup: "O-",
    component: "Red Blood Cells",
    quantity: 8,
    collectionDate: "2024-01-05",
    expiryDate: "2024-02-09",
    status: "Low",
  },
]

let donationStore: DonationItem[] = [
  {
    id: 1,
    donorId: "D-2024-001",
    bloodGroup: "A+",
    volume: 450,
    donationDate: "2024-01-15",
    screeningStatus: "Cleared",
  },
  {
    id: 2,
    donorId: "D-2024-002",
    bloodGroup: "O-",
    volume: 420,
    donationDate: "2024-01-15",
    screeningStatus: "Pending",
  },
]

let transfusionStore: TransfusionItem[] = [
  {
    id: 1,
    patientId: "P-10234",
    bloodGroup: "A+",
    unitsUsed: 2,
    dateTime: "2024-01-15 14:30",
    ward: "Emergency",
    doctor: "Dr. Smith",
  },
  {
    id: 2,
    patientId: "P-10235",
    bloodGroup: "O-",
    unitsUsed: 3,
    dateTime: "2024-01-15 10:15",
    ward: "ICU",
    doctor: "Dr. Johnson",
  },
]

let nextInventoryId = 3
let nextDonationId = 3
let nextTransfusionId = 3

// ====== INVENTORY API ======

export async function fetchInventory(): Promise<InventoryItem[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...inventoryStore])
    }, API_DELAY)
  })
}

export async function createInventory(
  data: Omit<InventoryItem, "id">
): Promise<InventoryItem> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        // Validation
        if (!data.bloodGroup || !data.component || !data.quantity || !data.collectionDate) {
          throw new Error("Missing required fields")
        }

        const newItem: InventoryItem = {
          ...data,
          id: nextInventoryId++,
          quantity: Number(data.quantity),
        }

        inventoryStore.push(newItem)
        resolve(newItem)
      } catch (error) {
        reject(error)
      }
    }, API_DELAY)
  })
}

export async function updateInventory(
  id: number,
  data: Partial<InventoryItem>
): Promise<InventoryItem> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const index = inventoryStore.findIndex((item) => item.id === id)
        if (index === -1) {
          throw new Error("Item not found")
        }

        const updatedItem = { ...inventoryStore[index], ...data, id }
        inventoryStore[index] = updatedItem
        resolve(updatedItem)
      } catch (error) {
        reject(error)
      }
    }, API_DELAY)
  })
}

export async function deleteInventory(id: number): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const index = inventoryStore.findIndex((item) => item.id === id)
        if (index === -1) {
          throw new Error("Item not found")
        }

        inventoryStore.splice(index, 1)
        resolve()
      } catch (error) {
        reject(error)
      }
    }, API_DELAY)
  })
}

// ====== DONATION API ======

export async function fetchDonations(): Promise<DonationItem[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...donationStore])
    }, API_DELAY)
  })
}

export async function createDonation(
  data: Omit<DonationItem, "id">
): Promise<DonationItem> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        if (!data.donorId || !data.bloodGroup || !data.volume || !data.donationDate) {
          throw new Error("Missing required fields")
        }

        const newItem: DonationItem = {
          ...data,
          id: nextDonationId++,
          volume: Number(data.volume),
        }

        donationStore.push(newItem)
        resolve(newItem)
      } catch (error) {
        reject(error)
      }
    }, API_DELAY)
  })
}

export async function updateDonation(
  id: number,
  data: Partial<DonationItem>
): Promise<DonationItem> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const index = donationStore.findIndex((item) => item.id === id)
        if (index === -1) {
          throw new Error("Item not found")
        }

        const updatedItem = { ...donationStore[index], ...data, id }
        donationStore[index] = updatedItem
        resolve(updatedItem)
      } catch (error) {
        reject(error)
      }
    }, API_DELAY)
  })
}

export async function deleteDonation(id: number): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const index = donationStore.findIndex((item) => item.id === id)
        if (index === -1) {
          throw new Error("Item not found")
        }

        donationStore.splice(index, 1)
        resolve()
      } catch (error) {
        reject(error)
      }
    }, API_DELAY)
  })
}

// ====== TRANSFUSION API ======

export async function fetchTransfusions(): Promise<TransfusionItem[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...transfusionStore])
    }, API_DELAY)
  })
}

export async function createTransfusion(
  data: Omit<TransfusionItem, "id">
): Promise<TransfusionItem> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        if (!data.patientId || !data.bloodGroup || !data.unitsUsed || !data.dateTime) {
          throw new Error("Missing required fields")
        }

        const newItem: TransfusionItem = {
          ...data,
          id: nextTransfusionId++,
          unitsUsed: Number(data.unitsUsed),
        }

        transfusionStore.push(newItem)
        resolve(newItem)
      } catch (error) {
        reject(error)
      }
    }, API_DELAY)
  })
}

export async function updateTransfusion(
  id: number,
  data: Partial<TransfusionItem>
): Promise<TransfusionItem> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const index = transfusionStore.findIndex((item) => item.id === id)
        if (index === -1) {
          throw new Error("Item not found")
        }

        const updatedItem = { ...transfusionStore[index], ...data, id }
        transfusionStore[index] = updatedItem
        resolve(updatedItem)
      } catch (error) {
        reject(error)
      }
    }, API_DELAY)
  })
}

export async function deleteTransfusion(id: number): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const index = transfusionStore.findIndex((item) => item.id === id)
        if (index === -1) {
          throw new Error("Item not found")
        }

        transfusionStore.splice(index, 1)
        resolve()
      } catch (error) {
        reject(error)
      }
    }, API_DELAY)
  })
}

// Helper function to reset data (for testing)
export function resetAllData() {
  inventoryStore = []
  donationStore = []
  transfusionStore = []
  nextInventoryId = 1
  nextDonationId = 1
  nextTransfusionId = 1
}
