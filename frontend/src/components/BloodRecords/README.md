# Blood Records Component Refactoring Guide

## ✅ Proper Component Separation Pattern

This folder demonstrates the **right way** to separate complex components into maintainable, focused files.

## 📁 File Structure

```
BloodRecords/
├── constants.ts          ← All static data and mock data
├── types.ts              ← TypeScript interfaces and types
├── utils.ts              ← Helper functions (getStatusBadge, filters, etc.)
├── InventoryTab.tsx      ← Inventory tab presentation component
├── DonationsTab.tsx      ← Donations tab presentation component
├── TransfusionsTab.tsx   ← Transfusions tab presentation component
└── forms/
    ├── InventoryForm.tsx    ← Form for adding/editing inventory
    ├── DonationForm.tsx     ← Form for adding/editing donations
    └── TransfusionForm.tsx  ← Form for adding/editing transfusions
```

## 🎯 Key Principles

### 1. **Separation of Concerns**
Each file has a single, well-defined responsibility:
- **constants.ts** - Static data only (no logic)
- **types.ts** - Type definitions only (no implementation)
- **utils.ts** - Pure functions with no component logic
- **InventoryTab.tsx** - Only UI rendering
- **InventoryForm.tsx** - Only form UI

### 2. **Imports Flow (Top → Bottom)**
```
UI Components (shadcn)
  ↓
Constants from same folder
  ↓
Types from same folder
  ↓
Utils from same folder
  ↓
Other shared components
```

**Example from InventoryTab.tsx:**
```typescript
// 1. UI libraries first
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// 2. Local constants
import { BLOOD_GROUPS, INVENTORY_STATUSES, INVENTORY_DATA } from "./constants"

// 3. Local types
import { InventoryTabProps, InventoryItem } from "./types"

// 4. Local utils
import { getStatusBadge, filterInventoryData } from "./utils"

// 5. Shared components
import Pagination from "@/components/Pagination"
```

### 3. **Props Interface Over Props Object**
Define clear props interfaces so consumers know exactly what to pass:

```typescript
// Good - Clear interface with documentation
interface InventoryTabProps {
  formData: FormData
  setFormData: React.Dispatch<React.SetStateAction<FormData>>
  handleCollectionDateChange: (date: string) => void
  onAddClick: () => void
}

// Bad - Vague props object
interface Props {
  [key: string]: any
}
```

### 4. **Components are Thin, Logic is Extracted**
- Components focus on **rendering**
- Filtering logic → **utils.ts**
- Status badge styling → **utils.ts**
- Data structures → **constants.ts**
- Type definitions → **types.ts**

## 📝 How to Apply This Pattern

### Step 1: Extract Constants
Move all static data to a single `constants.ts`:
```typescript
// ✅ Good
export const BLOOD_GROUPS = ["A+", "A-", ...]
export const INVENTORY_DATA = [{ id: 1, ... }, ...]

// ❌ Avoid
const BLOOD_GROUPS = ["A+", "A-", ...] // in component
```

### Step 2: Define Types
Create `types.ts` with all TypeScript interfaces:
```typescript
export interface InventoryItem {
  id: number
  bloodGroup: string
  // ... more fields
}

export interface InventoryTabProps {
  formData: FormData
  setFormData: React.Dispatch<React.SetStateAction<FormData>>
  // ... more props
}
```

### Step 3: Extract Utility Functions
Create `utils.ts` with reusable functions:
```typescript
export function getStatusBadge(status: string) {
  // logic here
}

export function filterInventoryData(data, bloodGroup, status) {
  // logic here
}
```

### Step 4: Create Focused Components
Make components that focus on **rendering only**:
```typescript
// Instead of a 500-line component with all tabs
export default function InventoryTab({ formData, ... }: InventoryTabProps) {
  // ~ 150 lines of clean UI code
  return (
    <>
      <Filters />
      <Table data={filteredData} />
      <Statistics />
    </>
  )
}
```

### Step 5: Separate Forms
Each form gets its own component:
```typescript
// BloodRecords/forms/InventoryForm.tsx
export default function InventoryForm({
  formData,
  setFormData,
  handleCollectionDateChange,
  onClose,
  onSave,
}: InventoryFormProps) {
  return (
    <div className="space-y-4">
      {/* Form fields */}
    </div>
  )
}
```

## 🎨 Before vs After

### Before (Monolithic)
```
BloodRecords.tsx (450+ lines)
├── Constants scattered throughout
├── Types in comments
├── 3 tabs mixed together
├── Form for each tab inline
├── Utility functions defined globally
└── Everything imports main component
```

### After (Properly Separated)
```
BloodRecords/
├── constants.ts (100 lines)
├── types.ts (80 lines)
├── utils.ts (60 lines)
├── InventoryTab.tsx (150 lines)
├── DonationsTab.tsx (150 lines)
├── TransfusionsTab.tsx (150 lines)
└── forms/
    ├── InventoryForm.tsx (100 lines)
    ├── DonationForm.tsx (100 lines)
    └── TransfusionForm.tsx (100 lines)
```

Each file ~100-150 lines, focused and testable.

## 🔄 Data Flow in Parent Component

```typescript
// pages/BloodRecords.tsx - Much simpler now!
export default function BloodRecordsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("inventory")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({...})

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Tab Content - Each tab is own component */}
      {activeTab === "inventory" && (
        <InventoryTab
          formData={formData}
          setFormData={setFormData}
          handleCollectionDateChange={handleCollectionDateChange}
          onAddClick={() => setIsModalOpen(true)}
        />
      )}

      {/* Modal with Form */}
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
      </Modal>
    </div>
  )
}
```

## ✨ Benefits

| Benefit | Why |
|---------|-----|
| **Easy to Test** | Each component/function is isolated |
| **Easy to Maintain** | Changes localized to relevant file |
| **Easy to Scale** | Add new tabs by following the pattern |
| **Reusable** | Utils and types used across app |
| **Readable** | Each file ~100-150 lines (not 500) |
| **Collaborative** | Team can work on different tabs simultaneously |
| **Type Safe** | Clear interfaces prevent errors |

## 🚀 Next Steps

1. ✅ `constants.ts` - Extract all static data
2. ✅ `types.ts` - Define all interfaces
3. ✅ `utils.ts` - Extract helper functions
4. ✅ `InventoryTab.tsx` - Example tab component (ALREADY CREATED)
5. 📝 `DonationsTab.tsx` - Follow same pattern as InventoryTab
6. 📝 `TransfusionsTab.tsx` - Follow same pattern as InventoryTab
7. ✅ `forms/InventoryForm.tsx` - Example form (ALREADY CREATED)
8. 📝 `forms/DonationForm.tsx` - Follow same pattern as InventoryForm
9. 📝 `forms/TransfusionForm.tsx` - Follow same pattern as InventoryForm
10. 📝 Update `pages/BloodRecords.tsx` to use new components

## 📚 References

- **InventoryTab.tsx** - Reference implementation for tab components
- **InventoryForm.tsx** - Reference implementation for form components
- **constants.ts** - All static data (no duplicates)
- **types.ts** - Single source of truth for interfaces
- **utils.ts** - Reusable utility functions

Copy these patterns for Donations and Transfusions tabs!
