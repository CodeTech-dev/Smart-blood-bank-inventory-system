// Blood group options
export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]

// Blood component types
export const BLOOD_COMPONENTS = ["Whole Blood", "Red Blood Cells", "Plasma", "Platelets"]

// Clinical indication options
export const CLINICAL_INDICATIONS = [
  "Anaemia",
  "Trauma / Haemorrhage",
  "Surgical Blood Loss",
  "Obstetric Emergency",
  "Haematological Disorder",
  "Neonatal Transfusion",
]

// Inventory status options
export const INVENTORY_STATUSES = ["Available", "Low", "Expired"]

// Donation screening status options
export const SCREENING_STATUSES = ["Pending", "Cleared", "Rejected"]

// Hospital wards
export const WARDS = [
  "Emergency",
  "ICU",
  "Surgical Suite",
  "General Ward",
  "Maternity Ward",
]

// Mock data for Inventory tab
export const INVENTORY_DATA = [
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
  {
    id: 3,
    bloodGroup: "B+",
    component: "Plasma",
    quantity: 32,
    collectionDate: "2024-01-12",
    expiryDate: "2024-02-16",
    status: "Available",
  },
  {
    id: 4,
    bloodGroup: "AB-",
    component: "Platelets",
    quantity: 5,
    collectionDate: "2023-12-20",
    expiryDate: "2024-01-24",
    status: "Expired",
  },
  {
    id: 5,
    bloodGroup: "A-",
    component: "Whole Blood",
    quantity: 12,
    collectionDate: "2024-01-08",
    expiryDate: "2024-02-12",
    status: "Low",
  },
  {
    id: 6,
    bloodGroup: "O+",
    component: "Red Blood Cells",
    quantity: 78,
    collectionDate: "2024-01-15",
    expiryDate: "2024-02-19",
    status: "Available",
  },
  {
    id: 7,
    bloodGroup: "B-",
    component: "Whole Blood",
    quantity: 3,
    collectionDate: "2024-01-02",
    expiryDate: "2024-02-06",
    status: "Low",
  },
  {
    id: 8,
    bloodGroup: "AB+",
    component: "Plasma",
    quantity: 28,
    collectionDate: "2024-01-14",
    expiryDate: "2024-02-18",
    status: "Available",
  },
]

// Mock data for Donations tab
export const DONATIONS_DATA = [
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
  {
    id: 3,
    donorId: "D-2024-003",
    bloodGroup: "B+",
    volume: 480,
    donationDate: "2024-01-14",
    screeningStatus: "Cleared",
  },
  {
    id: 4,
    donorId: "D-2024-004",
    bloodGroup: "AB+",
    volume: 440,
    donationDate: "2024-01-14",
    screeningStatus: "Rejected",
  },
  {
    id: 5,
    donorId: "D-2024-005",
    bloodGroup: "O+",
    volume: 460,
    donationDate: "2024-01-13",
    screeningStatus: "Cleared",
  },
  {
    id: 6,
    donorId: "D-2024-006",
    bloodGroup: "A-",
    volume: 430,
    donationDate: "2024-01-13",
    screeningStatus: "Pending",
  },
]

// Mock data for Transfusions tab
export const TRANSFUSIONS_DATA = [
  {
    id: 1,
    patientId: "P-10234",
    patientName: "John Doe",
    patientAge: "45",
    patientGender: "Male",
    bloodGroup: "A+",
    unitsRequested: 3,
    unitsUsed: 2,
    dateTime: "2024-01-15 14:30",
    ward: "Emergency",
    doctor: "Dr. Smith",
    clinicalIndication: "Trauma / Haemorrhage",
    urgencyLevel: "Emergency",
    status: "Completed",
    loggedBy: "AO",
  },
  {
    id: 2,
    patientId: "P-10235",
    patientName: "Jane Smith",
    patientAge: "32",
    patientGender: "Female",
    bloodGroup: "O-",
    unitsRequested: 4,
    unitsUsed: 3,
    dateTime: "2024-01-15 10:15",
    ward: "ICU",
    doctor: "Dr. Johnson",
    clinicalIndication: "Anaemia",
    urgencyLevel: "Urgent",
    status: "Issued",
    loggedBy: "BJ",
  },
  {
    id: 3,
    patientId: "P-10236",
    patientName: "Michael Brown",
    patientAge: "56",
    patientGender: "Male",
    bloodGroup: "B+",
    unitsRequested: 2,
    unitsUsed: 1,
    dateTime: "2024-01-14 16:45",
    ward: "Surgical Suite",
    doctor: "Dr. Williams",
    clinicalIndication: "Surgical Blood Loss",
    urgencyLevel: "Routine",
    status: "Completed",
    loggedBy: "MC",
  },
  {
    id: 4,
    patientId: "P-10237",
    patientName: "Sarah Johnson",
    patientAge: "28",
    patientGender: "Female",
    bloodGroup: "AB+",
    unitsRequested: 3,
    unitsUsed: 2,
    dateTime: "2024-01-14 09:00",
    ward: "General Ward",
    doctor: "Dr. Brown",
    clinicalIndication: "Obstetric Emergency",
    urgencyLevel: "Urgent",
    status: "Pending",
    loggedBy: "LD",
  },
  {
    id: 5,
    patientId: "P-10238",
    patientName: "Robert Wilson",
    patientAge: "62",
    patientGender: "Male",
    bloodGroup: "O+",
    unitsRequested: 5,
    unitsUsed: 4,
    dateTime: "2024-01-13 22:30",
    ward: "Emergency",
    doctor: "Dr. Davis",
    clinicalIndication: "Haematological Disorder",
    urgencyLevel: "Emergency",
    status: "Issued",
    loggedBy: "NE",
  },
  {
    id: 6,
    patientId: "P-10239",
    patientName: "Emily Taylor",
    patientAge: "35",
    patientGender: "Female",
    bloodGroup: "A-",
    unitsRequested: 2,
    unitsUsed: 1,
    dateTime: "2024-01-13 11:00",
    ward: "Maternity Ward",
    doctor: "Dr. Miller",
    clinicalIndication: "Neonatal Transfusion",
    urgencyLevel: "Routine",
    status: "Completed",
    loggedBy: "PF",
  },
]

export const URGENCY_LEVELS = ["Routine", "Urgent", "Emergency"]

export const TRANSFUSION_STATUSES = ["Pending", "Issued", "Completed", "Cancelled"]

export const GENDERS = ["Male", "Female", "Other"]