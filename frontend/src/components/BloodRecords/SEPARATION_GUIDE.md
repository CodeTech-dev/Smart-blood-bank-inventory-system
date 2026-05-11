# Quick Reference: Component Separation Comparison

## ❌ BEFORE - Monolithic Component

**File: `BloodRecords.tsx` (~500 lines)**
```typescript
import { useState } from "react"
// ... 20+ imports

// Constants scattered in file
const bloodGroups = ["A+", "A-", ...]
const bloodComponents = ["Whole Blood", ...]
const statuses = ["Available", "Low", ...]

// Mock data inline
const inventoryData = [{ id: 1, ... }, ...]
const donationsData = [{ id: 1, ... }, ...]
const transfusionsData = [{ id: 1, ... }, ...]

// Helper functions mixed in
function getStatusBadge(status: string) { ... }
function Modal({ isOpen, ... }) { ... }
function Pagination({ currentPage, ... }) { ... }

// Main component (500+ lines with all 3 tabs, forms, logic)
export default function BloodRecordsPage() {
  const [activeTab, setActiveTab] = useState("inventory")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({ ...huge object... })
  
  // 400+ lines of JSX with nested conditionals
  return (
    <div>
      {activeTab === "inventory" && (
        <>
          {/* 100+ lines of inventory UI */}
        </>
      )}
      {activeTab === "donations" && (
        <>
          {/* 100+ lines of donations UI */}
        </>
      )}
      {/* ... etc */}
    </div>
  )
}

// Problems:
// ❌ Hard to test (everything entangled)
// ❌ Hard to maintain (find what you need)
// ❌ Hard to scale (copy-paste for new tabs)
// ❌ Difficult to collaborate (merge conflicts)
// ❌ Poor code reusability
```

---

## ✅ AFTER - Properly Separated Components

### **Folder Structure**
```
components/BloodRecords/
├── constants.ts         (110 lines) - All static data
├── types.ts             (85 lines)  - All TypeScript interfaces
├── utils.ts             (60 lines)  - Pure helper functions
├── InventoryTab.tsx     (150 lines) - Inventory UI only
├── DonationsTab.tsx     (150 lines) - Donations UI only
├── TransfusionsTab.tsx  (150 lines) - Transfusions UI only
├── README.md            - This guide
└── forms/
    ├── InventoryForm.tsx     (100 lines) - Inventory form only
    ├── DonationForm.tsx      (100 lines) - Donation form only
    └── TransfusionForm.tsx   (100 lines) - Transfusion form only

Total: ~1,100 lines spread across 9 focused files
(vs. 1 monolithic 500+ line file)
```

### **constants.ts**
```typescript
// One place for all configuration data
export const BLOOD_GROUPS = ["A+", "A-", ...]
export const BLOOD_COMPONENTS = ["Whole Blood", ...]
export const INVENTORY_STATUSES = ["Available", "Low", "Expired"]

// One place for all mock data
export const INVENTORY_DATA = [{ id: 1, ... }, ...]
export const DONATIONS_DATA = [{ id: 1, ... }, ...]
export const TRANSFUSIONS_DATA = [{ id: 1, ... }, ...]

// Benefits:
// ✅ Easy to update data (one file)
// ✅ No data duplication
// ✅ Single source of truth
// ✅ Easy to replace with API later
// ✅ Can be used across multiple components
```

### **types.ts**
```typescript
// Type definitions in one place
export type Tab = "inventory" | "donations" | "transfusions"

export interface InventoryItem {
  id: number
  bloodGroup: string
  component: string
  quantity: number
  collectionDate: string
  expiryDate: string
  status: string
}

export interface InventoryTabProps {
  formData: FormData
  setFormData: React.Dispatch<React.SetStateAction<FormData>>
  handleCollectionDateChange: (date: string) => void
  onAddClick: () => void
}

// Benefits:
// ✅ Clear contracts between components
// ✅ Better IDE autocomplete
// ✅ Catch errors at compile time
// ✅ Documentation through types
// ✅ Easier refactoring (rename type field)
```

### **utils.ts**
```typescript
export function getStatusBadge(status: string) {
  switch (status) {
    case "Available":
    case "Cleared":
      return <Badge className="bg-green-100...">...</Badge>
    // ...
  }
}

export function calculateExpiryDate(collectionDateString: string): string {
  const collectionDate = new Date(collectionDateString)
  const expiryDate = new Date(collectionDate)
  expiryDate.setDate(expiryDate.getDate() + 35)
  return expiryDate.toISOString().split("T")[0]
}

export function filterInventoryData(data, bloodGroup, status) {
  return data.filter(item => {
    if (bloodGroup !== "all" && item.bloodGroup !== bloodGroup) return false
    if (status !== "all" && item.status !== status) return false
    return true
  })
}

// Benefits:
// ✅ Pure functions (easy to test)
// ✅ Reusable across components
// ✅ Logic separated from UI
// ✅ Easy to find and modify logic
// ✅ Can be unit tested independently
```

### **InventoryTab.tsx**
```typescript
import { BLOOD_GROUPS, INVENTORY_STATUSES, INVENTORY_DATA } from "./constants"
import { InventoryTabProps, InventoryItem } from "./types"
import { getStatusBadge, filterInventoryData } from "./utils"

export default function InventoryTab({
  formData,
  setFormData,
  handleCollectionDateChange,
  onAddClick,
}: InventoryTabProps) {
  const [bloodGroupFilter, setBloodGroupFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  
  const filteredData = filterInventoryData(
    INVENTORY_DATA,
    bloodGroupFilter,
    statusFilter
  )

  return (
    <>
      {/* Filters */}
      <Select value={bloodGroupFilter} onValueChange={setBloodGroupFilter}>
        {/* Options from BLOOD_GROUPS */}
      </Select>

      {/* Table */}
      <Table>
        {filteredData.map(item => (
          <TableRow key={item.id}>
            <TableCell>{item.bloodGroup}</TableCell>
            {/* ... */}
            <TableCell>{getStatusBadge(item.status)}</TableCell>
          </TableRow>
        ))}
      </Table>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {/* Cards */}
      </div>
    </>
  )
}

// Benefits:
// ✅ ~150 lines (not 500+)
// ✅ Easy to understand
// ✅ Single responsibility (render)
// ✅ Props are clear and documented
// ✅ Easy to unit test
```

### **forms/InventoryForm.tsx**
```typescript
export default function InventoryForm({
  formData,
  setFormData,
  handleCollectionDateChange,
  onClose,
  onSave,
}: InventoryFormProps) {
  return (
    <div className="space-y-4">
      <Select
        value={formData.bloodGroup}
        onValueChange={(v) =>
          setFormData({ ...formData, bloodGroup: v })
        }
      >
        {BLOOD_GROUPS.map(group => (
          <SelectItem key={group} value={group}>{group}</SelectItem>
        ))}
      </Select>
      
      {/* More fields... */}
      
      <Button onClick={onClose}>Cancel</Button>
      <Button onClick={onSave}>Save</Button>
    </div>
  )
}

// Benefits:
// ✅ Form logic isolated
// ✅ Reusable form component
// ✅ Easy to add validation later
// ✅ Can be tested independently
```

### **Updated pages/BloodRecords.tsx**
```typescript
import { useState } from "react"
import InventoryTab from "@/components/BloodRecords/InventoryTab"
import DonationsTab from "@/components/BloodRecords/DonationsTab"
import TransfusionsTab from "@/components/BloodRecords/TransfusionsTab"
import InventoryForm from "@/components/BloodRecords/forms/InventoryForm"
import DonationForm from "@/components/BloodRecords/forms/DonationForm"
import TransfusionForm from "@/components/BloodRecords/forms/TransfusionForm"

export default function BloodRecordsPage() {
  const [activeTab, setActiveTab] = useState("inventory")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({...})

  const handleCollectionDateChange = (date: string) => {
    const expiryDate = new Date(date)
    expiryDate.setDate(expiryDate.getDate() + 35)
    setFormData({
      ...formData,
      collectionDate: date,
      expiryDate: expiryDate.toISOString().split("T")[0],
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Blood Records</h1>
          <p className="text-sm text-gray-500">
            Manage inventory, donations, and transfusions
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add {activeTab === "inventory" ? "Stock" : ...}
        </Button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-8">
          {[
            { id: "inventory", label: "Inventory" },
            { id: "donations", label: "Donations" },
            { id: "transfusions", label: "Transfusions" },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={actively === tab.id ? "active" : ""}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === "inventory" && (
        <InventoryTab
          formData={formData}
          setFormData={setFormData}
          handleCollectionDateChange={handleCollectionDateChange}
          onAddClick={() => setIsModalOpen(true)}
        />
      )}
      {activeTab === "donations" && (
        <DonationsTab {...props} />
      )}
      {activeTab === "transfusions" && (
        <TransfusionsTab {...props} />
      )}

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        {activeTab === "inventory" && (
          <InventoryForm
            formData={formData}
            setFormData={setFormData}
            handleCollectionDateChange={handleCollectionDateChange}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSave}
          />
        )}
        {/* ... other forms */}
      </Modal>
    </div>
  )
}

// Benefits:
// ✅ ~120 lines (orchestration only)
// ✅ Clear and focused
// ✅ Easy to understand data flow
// ✅ Easy to add new tabs
// ✅ Team can work on different tabs
```

---

## 📊 Comparison Table

| Aspect | Before | After |
|--------|--------|-------|
| **Files** | 1 monolithic file | 9 focused files |
| **Lines per file** | 500+ | 100-150 |
| **Constants** | Scattered | `constants.ts` |
| **Types** | In comments | `types.ts` |
| **Utilities** | Mixed in component | `utils.ts` |
| **Testability** | Difficult | Easy |
| **Reusability** | Low | High |
| **Maintainability** | Hard | Easy |
| **Scalability** | Hard to add tabs | Easy to add tabs |
| **Collaboration** | Merge conflicts | No conflicts |

---

## 🎯 How to Apply This to Donations Tab

1. **Copy** `InventoryTab.tsx`
2. **Rename** to `DonationsTab.tsx`
3. **Replace:**
   - `INVENTORY_DATA` → `DONATIONS_DATA`
   - `INVENTORY_STATUSES` → `SCREENING_STATUSES`
   - Fields from `InventoryItem` → fields from `DonationItem`
4. **Update** imports from `types.ts`
5. **Remove** inventory-specific columns (collection date, expiry date, etc.)
6. **Add** donation-specific columns (donor ID, volume, donation date, screening status)
7. **Copy** `forms/InventoryForm.tsx` to `forms/DonationForm.tsx`
8. **Update** fields for donations

**That's it!** Same pattern for Transfusions tab.

---

## ✨ Result

```
Before: 1 file × 500 lines = 500 lines of spaghetti code
After:  9 files × ~120 lines = 1,100 lines of clean, maintainable code
```

**Clean code is not shorter. It's clearer, more maintainable, and easier to test.**
