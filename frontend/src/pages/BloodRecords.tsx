import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

import { Tab, FormData } from "@/components/BloodRecords/types"
import { calculateExpiryDate } from "@/components/BloodRecords/utils"
import InventoryTab from "@/components/BloodRecords/InventoryTab"
import DonationsTab from "@/components/BloodRecords/DonationsTab"
import TransfusionsTab from "@/components/BloodRecords/TransfusionsTab"
import InventoryForm from "@/components/BloodRecords/forms/InventoryForm"
import DonationForm from "@/components/BloodRecords/forms/DonationForm"
import TransfusionForm from "@/components/BloodRecords/forms/TransfusionForm"
import Modal from "@/components/Modal"

export default function BloodRecordsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("inventory")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    bloodGroup: "",
    component: "",
    quantity: "",
    collectionDate: "",
    expiryDate: "",
    status: "",
    donorId: "",
    volume: "",
    donationDate: new Date().toISOString().split("T")[0],
    screeningStatus: "Pending",
    patientId: "",
    unitsUsed: "",
    dateTime: new Date().toISOString().slice(0, 16),
    ward: "",
    doctor: "",
  })

  const handleCollectionDateChange = (date: string) => {
    const expiryDate = calculateExpiryDate(date)
    setFormData({
      ...formData,
      collectionDate: date,
      expiryDate,
    })
  }

  const handleSave = () => {
    console.log("Saving data:", formData)
    setIsModalOpen(false)
  }

  const tabs = [
    { id: "inventory" as Tab, label: "Inventory" },
    { id: "donations" as Tab, label: "Donations" },
    { id: "transfusions" as Tab, label: "Transfusions" },
  ]

  const getModalTitle = () => {
    switch (activeTab) {
      case "inventory":
        return "Add Stock"
      case "donations":
        return "Record Donation"
      case "transfusions":
        return "Record Transfusion"
      default:
        return "Add Record"
    }
  }

  const getButtonLabel = () => {
    switch (activeTab) {
      case "inventory":
        return "Add Stock"
      case "donations":
        return "Record Donation"
      case "transfusions":
        return "Record Transfusion"
      default:
        return "Add Record"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Blood Records</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage inventory, donations, and transfusions
          </p>
        </div>
        <Button
          className="bg-[#A32D2D] hover:bg-[#8a2626] text-white"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus className="h-4 w-4 mr-2" />
          {getButtonLabel()}
        </Button>
      </div>

      <div className="border-b border-gray-200">
        <nav className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-[#A32D2D] text-[#A32D2D]"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === "inventory" && (
        <InventoryTab onAddClick={() => setIsModalOpen(true)} />
      )}

      {activeTab === "donations" && (
        <DonationsTab onAddClick={() => setIsModalOpen(true)} />
      )}

      {activeTab === "transfusions" && (
        <TransfusionsTab onAddClick={() => setIsModalOpen(true)} />
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={getModalTitle()}
      >
        {activeTab === "inventory" && (
          <InventoryForm
            formData={formData}
            setFormData={setFormData}
            handleCollectionDateChange={handleCollectionDateChange}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSave}
          />
        )}

        {activeTab === "donations" && (
          <DonationForm
            formData={formData}
            setFormData={setFormData}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSave}
          />
        )}

        {activeTab === "transfusions" && (
          <TransfusionForm
            formData={formData}
            setFormData={setFormData}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSave}
          />
        )}
      </Modal>
    </div>
  )
}
