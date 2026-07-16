import { useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"
import * as api from "@/services/bloodRecordsApi"
import { calculateExpiryDate } from "@/components/BloodRecords/utils"
import {
  Tab,
  FormData,
  InventoryItem,
  DonationItem,
  TransfusionItem,
  DeleteTarget,
} from "@/components/BloodRecords/types"

const initialFormData: FormData = {
  bloodGroup: "",
  component: "",
  quantity: "",
  collectionDate: "",
  expiryDate: "",
  status: "",
  donorId: "",
  volume: "",
  donationDate: "",
  screeningStatus: "",
  patientId: "",
  patientName: "",
  patientAge: "",
  patientGender: "",
  unitsRequested: "",
  unitsUsed: "",
  dateTime: "",
  ward: "",
  doctor: "",
  clinicalIndication: "",
  urgencyLevel: "",
  transfusionStatus: "",
  loggedBy: "",
}

export function useBloodRecords() {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState<Tab>("inventory")
  const [inventoryData, setInventoryData] = useState<InventoryItem[]>([])
  const [donationsData, setDonationsData] = useState<DonationItem[]>([])
  const [transfusionsData, setTransfusionsData] = useState<TransfusionItem[]>([])
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [dataLoading, setDataLoading] = useState(true)
  const [editingItem, setEditingItem] = useState<InventoryItem | DonationItem | TransfusionItem | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const [inv, don, trans] = await Promise.all([
          api.fetchInventory(),
          api.fetchDonations(),
          api.fetchTransfusions(),
        ])
        setInventoryData(inv)
        setDonationsData(don)
        setTransfusionsData(trans)
      } catch {
        toast({ title: "Error", description: "Failed to load records", variant: "destructive" })
      } finally {
        setDataLoading(false)
      }
    }

    load()
  }, [toast])

  const resetForm = () => setFormData(initialFormData)

  const handleCollectionDateChange = (date: string) => {
    setFormData((prev) => ({
      ...prev,
      collectionDate: date,
      expiryDate: calculateExpiryDate(date),
    }))
  }

  const openAddModal = () => {
    setEditingItem(null)
    resetForm()
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingItem(null)
    resetForm()
  }

  const handleEdit = (item: InventoryItem | DonationItem | TransfusionItem) => {
    setEditingItem(item)
    setFormData({
      ...initialFormData,
      ...item,
      quantity: String((item as InventoryItem).quantity ?? ""),
      volume: String((item as DonationItem).volume ?? ""),
      unitsRequested: String((item as TransfusionItem).unitsRequested ?? ""),
      unitsUsed: String((item as TransfusionItem).unitsUsed ?? ""),
      transfusionStatus: (item as TransfusionItem).status ?? "",
    })
    setIsModalOpen(true)
  }

  const handleDelete = (id: number) => {
    setDeleteTarget({ id, tab: activeTab })
  }

  const handleSave = async () => {
    try {
      setIsLoading(true)
      if (activeTab === "inventory") {
        if (!formData.bloodGroup || !formData.component || !formData.quantity || !formData.collectionDate) {
          toast({ title: "Validation Error", description: "Please fill in all required fields", variant: "destructive" })
          return
        }

        const created = await api.createInventory({
          bloodGroup: formData.bloodGroup,
          component: formData.component,
          quantity: parseInt(formData.quantity),
          collectionDate: formData.collectionDate,
          expiryDate: formData.expiryDate || calculateExpiryDate(formData.collectionDate),
        })

        setInventoryData((prev) => [...prev, created])
        toast({ title: "Success", description: "Stock added successfully" })
      } else if (activeTab === "donations") {
        if (!formData.donorId || !formData.bloodGroup || !formData.volume || !formData.donationDate) {
          toast({ title: "Validation Error", description: "Please fill in all required fields", variant: "destructive" })
          return
        }

        const created = await api.createDonation({
          donorId: formData.donorId,
          bloodGroup: formData.bloodGroup,
          volume: parseInt(formData.volume),
          donationDate: formData.donationDate,
          screeningStatus: formData.screeningStatus || "Pending",
        })

        setDonationsData((prev) => [...prev, created])
        toast({ title: "Success", description: "Donation recorded successfully" })
      } else if (activeTab === "transfusions") {
        if (!formData.patientId || !formData.patientName || !formData.patientAge || !formData.patientGender || !formData.bloodGroup || !formData.component || !formData.unitsRequested || !formData.dateTime || !formData.ward || !formData.clinicalIndication || !formData.urgencyLevel || !formData.transfusionStatus) {
          toast({ title: "Validation Error", description: "Please fill in all required fields", variant: "destructive" })
          return
        }

        const created = await api.createTransfusion({
          patientId: formData.patientId,
          patientName: formData.patientName,
          patientAge: formData.patientAge,
          patientGender: formData.patientGender,
          bloodGroup: formData.bloodGroup,
          component: formData.component,
          unitsRequested: parseInt(formData.unitsRequested),
          unitsUsed: parseInt(formData.unitsUsed) || 0,
          dateTime: formData.dateTime,
          ward: formData.ward,
          doctor: formData.doctor || "",
          clinicalIndication: formData.clinicalIndication,
          urgencyLevel: formData.urgencyLevel,
          status: formData.transfusionStatus,
          loggedBy: formData.loggedBy,
        })

        setTransfusionsData((prev) => [...prev, created])
        toast({ title: "Success", description: "Transfusion recorded successfully" })
      }

      closeModal()
    } catch (error) {
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to save", variant: "destructive" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdate = async () => {
    if (!editingItem) return

    try {
      setIsLoading(true)
      if (activeTab === "inventory") {
        const updated = await api.updateInventory(editingItem.id, {
          bloodGroup: formData.bloodGroup,
          component: formData.component,
          quantity: parseInt(formData.quantity),
          collectionDate: formData.collectionDate,
          expiryDate: formData.expiryDate,
        })

        setInventoryData((prev) => prev.map((i) => (i.id === updated.id ? updated : i)))
        toast({ title: "Success", description: "Stock updated successfully" })
      } else if (activeTab === "donations") {
        const updated = await api.updateDonation(editingItem.id, {
          donorId: formData.donorId,
          bloodGroup: formData.bloodGroup,
          volume: parseInt(formData.volume),
          donationDate: formData.donationDate,
          screeningStatus: formData.screeningStatus,
        })

        setDonationsData((prev) => prev.map((i) => (i.id === updated.id ? updated : i)))
        toast({ title: "Success", description: "Donation updated successfully" })
      } else if (activeTab === "transfusions") {
        const updated = await api.updateTransfusion(editingItem.id, {
          patientId: formData.patientId,
          patientName: formData.patientName,
          patientAge: formData.patientAge,
          patientGender: formData.patientGender,
          bloodGroup: formData.bloodGroup,
          component: formData.component,
          unitsRequested: parseInt(formData.unitsRequested),
          unitsUsed: parseInt(formData.unitsUsed) || 0,
          dateTime: formData.dateTime,
          ward: formData.ward,
          doctor: formData.doctor || "",
          clinicalIndication: formData.clinicalIndication,
          urgencyLevel: formData.urgencyLevel,
          status: formData.transfusionStatus,
          loggedBy: formData.loggedBy,
        })

        setTransfusionsData((prev) => prev.map((i) => (i.id === updated.id ? updated : i)))
        toast({ title: "Success", description: "Transfusion updated successfully" })
      }

      closeModal()
    } catch (error) {
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to update", variant: "destructive" })
    } finally {
      setIsLoading(false)
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return

    try {
      setIsLoading(true)
      if (deleteTarget.tab === "inventory") {
        await api.deleteInventory(deleteTarget.id)
        setInventoryData((prev) => prev.filter((i) => i.id !== deleteTarget.id))
        toast({ title: "Success", description: "Stock record deleted" })
      } else if (deleteTarget.tab === "donations") {
        await api.deleteDonation(deleteTarget.id)
        setDonationsData((prev) => prev.filter((i) => i.id !== deleteTarget.id))
        toast({ title: "Success", description: "Donation record deleted" })
      } else if (deleteTarget.tab === "transfusions") {
        await api.deleteTransfusion(deleteTarget.id)
        setTransfusionsData((prev) => prev.filter((i) => i.id !== deleteTarget.id))
        toast({ title: "Success", description: "Transfusion record deleted" })
      }

      setDeleteTarget(null)
    } catch (error) {
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to delete", variant: "destructive" })
    } finally {
      setIsLoading(false)
    }
  }

  return {
    activeTab,
    setActiveTab,
    inventoryData,
    donationsData,
    transfusionsData,
    formData,
    setFormData,
    isModalOpen,
    isLoading,
    dataLoading,
    editingItem,
    deleteTarget,
    setDeleteTarget,
    handleEdit,
    handleDelete,
    handleSave,
    handleUpdate,
    confirmDelete,
    openAddModal,
    closeModal,
    handleCollectionDateChange,
  }
}
