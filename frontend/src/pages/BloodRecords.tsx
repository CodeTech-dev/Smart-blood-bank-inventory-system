import { useBloodRecords } from "@/hooks/useBloodRecords"
import Modal from "@/components/Modal"
import InventoryTab from "@/components/BloodRecords/InventoryTab"
import DonationsTab from "@/components/BloodRecords/DonationsTab"
import TransfusionsTab from "@/components/BloodRecords/TransfusionsTab"
import InventoryForm from "@/components/BloodRecords/forms/InventoryForm"
import DonationForm from "@/components/BloodRecords/forms/DonationForm"
import TransfusionForm from "@/components/BloodRecords/forms/TransfusionForm"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const tabs = [
  { id: "inventory" as const, label: "Inventory" },
  { id: "donations" as const, label: "Donations" },
  { id: "transfusions" as const, label: "Transfusions" },
]

export default function BloodRecordsPage() {
  const {
    activeTab, setActiveTab,
    inventoryData, donationsData, transfusionsData,
    formData, setFormData,
    isModalOpen, isLoading, dataLoading,
    editingItem,
    deleteTarget, setDeleteTarget,
    handleEdit, handleDelete,
    handleSave, handleUpdate,
    confirmDelete,
    openAddModal, closeModal,
    handleCollectionDateChange,
  } = useBloodRecords()

  const modalTitle = editingItem
    ? `Edit ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1, -1)} Record`
    : activeTab === "inventory" ? "Add Stock"
    : activeTab === "donations" ? "Record Donation"
    : "Record Transfusion"

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Blood Records</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage inventory, donations and transfusions</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-border">
        <nav className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 -mb-px text-xs font-semibold uppercase tracking-wide border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Loading Skeleton */}
      {dataLoading ? (
        <Card>
          <CardContent className="p-6 space-y-3 animate-pulse">
            <div className="flex gap-4 mb-4">
              <div className="h-9 w-44 bg-slate-200 rounded-md" />
              <div className="h-9 w-44 bg-slate-200 rounded-md" />
            </div>
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex gap-4">
                <div className="h-5 w-16 bg-slate-200 rounded" />
                <div className="h-5 w-32 bg-slate-200 rounded" />
                <div className="h-5 w-12 bg-slate-200 rounded" />
                <div className="h-5 w-24 bg-slate-200 rounded" />
                <div className="h-5 w-24 bg-slate-200 rounded" />
                <div className="h-5 w-16 bg-slate-200 rounded" />
              </div>
            ))}
          </CardContent>
        </Card>
      ) : (
        <>
          {activeTab === "inventory" && (
            <InventoryTab
              data={inventoryData}
              onAddClick={openAddModal}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
          {activeTab === "donations" && (
            <DonationsTab
              data={donationsData}
              onAddClick={openAddModal}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
          {activeTab === "transfusions" && (
            <TransfusionsTab
              data={transfusionsData}
              onAddClick={openAddModal}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </>
      )}

      {/* Add / Edit Modal */}
      <Modal isOpen={isModalOpen} onClose={closeModal} title={modalTitle}>
        {activeTab === "inventory" && (
          <InventoryForm
            formData={formData}
            setFormData={setFormData}
            handleCollectionDateChange={handleCollectionDateChange}
            onClose={closeModal}
            onSave={editingItem ? handleUpdate : handleSave}
            isLoading={isLoading}
          />
        )}
        {activeTab === "donations" && (
          <DonationForm
            formData={formData}
            setFormData={setFormData}
            onClose={closeModal}
            onSave={editingItem ? handleUpdate : handleSave}
            isLoading={isLoading}
          />
        )}
        {activeTab === "transfusions" && (
          <TransfusionForm
            formData={formData}
            setFormData={setFormData}
            onClose={closeModal}
            onSave={editingItem ? handleUpdate : handleSave}
            isLoading={isLoading}
          />
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete Record"
      >
        <p className="text-sm text-muted-foreground mb-6">
          Are you sure you want to delete this record? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => setDeleteTarget(null)}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            className="flex-1 bg-destructive hover:bg-[#BE123C] text-white"
            onClick={confirmDelete}
            disabled={isLoading}
          >
            {isLoading ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </Modal>
    </div>
  )
}
