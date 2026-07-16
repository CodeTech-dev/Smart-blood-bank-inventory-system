// Tab type definition
export type Tab = "inventory" | "donations" | "transfusions"

// Form data shared across all tabs
export interface FormData {
  // Shared fields
  bloodGroup: string
  component: string
  quantity: string
  collectionDate: string
  expiryDate: string
  status: string

  // Donation fields
  donorId: string
  volume: string
  donationDate: string
  screeningStatus: string

  // Transfusion fields
  patientId: string
  unitsUsed: string
  dateTime: string
  ward: string
  doctor: string
  patientName: string
  patientAge: string
  patientGender: string
  unitsRequested: string
  clinicalIndication: string
  urgencyLevel: string
  transfusionStatus: string
  loggedBy: string
}

// Inventory item interface
export interface InventoryItem {
  id: number
  bloodGroup: string
  component: string
  quantity: number
  collectionDate: string
  expiryDate: string
  status: string
}

// Donation item interface
export interface DonationItem {
  id: number
  donorId: string
  bloodGroup: string
  volume: number
  donationDate: string
  screeningStatus: string
}

// Transfusion item interface
export interface TransfusionItem {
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
  doctor?: string
  clinicalIndication: string
  urgencyLevel: string
  status: string
  loggedBy: string
}

// Props for each tab component
export interface InventoryTabProps {
  data: InventoryItem[]
  onAddClick: () => void
  onEdit: (item: InventoryItem) => void
  onDelete: (id: number) => void
}

export interface DonationsTabProps {
  data: DonationItem[]
  onAddClick: () => void
  onEdit: (item: DonationItem) => void
  onDelete: (id: number) => void
}

export interface TransfusionsTabProps {
  data: TransfusionItem[]
  onAddClick: () => void
  onEdit: (item: TransfusionItem) => void
  onDelete: (id: number) => void
}

// Props for form components
export interface InventoryFormProps {
  formData: FormData
  setFormData: React.Dispatch<React.SetStateAction<FormData>>
  handleCollectionDateChange: (date: string) => void
  onClose: () => void
  onSave: () => void
  isLoading?: boolean
}

export interface DonationFormProps {
  formData: FormData
  setFormData: React.Dispatch<React.SetStateAction<FormData>>
  onClose: () => void
  onSave: () => void
  isLoading?: boolean
}

export interface TransfusionFormProps {
  formData: FormData
  setFormData: React.Dispatch<React.SetStateAction<FormData>>
  onClose: () => void
  onSave: () => void
  isLoading?: boolean
}

export interface DeleteTarget {
  id: number
  tab: Tab
}
