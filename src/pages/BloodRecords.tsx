import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Plus, MoreHorizontal, Filter, ChevronLeft, ChevronRight } from "lucide-react"

type Tab = "inventory" | "donations" | "transfusions"

const bloodGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
const bloodComponents = ["Whole Blood", "Red Blood Cells", "Plasma", "Platelets"]
const statuses = ["Available", "Low", "Expired"]
const screeningStatuses = ["Pending", "Cleared", "Rejected"]
const wards = ["Emergency", "ICU", "Surgical Suite", "General Ward", "Maternity Ward"]

const inventoryData = [
  { id: 1, bloodGroup: "A+", component: "Whole Blood", quantity: 45, collectionDate: "2024-01-10", expiryDate: "2024-02-14", status: "Available" },
  { id: 2, bloodGroup: "O-", component: "Red Blood Cells", quantity: 8, collectionDate: "2024-01-05", expiryDate: "2024-02-09", status: "Low" },
  { id: 3, bloodGroup: "B+", component: "Plasma", quantity: 32, collectionDate: "2024-01-12", expiryDate: "2024-02-16", status: "Available" },
  { id: 4, bloodGroup: "AB-", component: "Platelets", quantity: 5, collectionDate: "2023-12-20", expiryDate: "2024-01-24", status: "Expired" },
  { id: 5, bloodGroup: "A-", component: "Whole Blood", quantity: 12, collectionDate: "2024-01-08", expiryDate: "2024-02-12", status: "Low" },
  { id: 6, bloodGroup: "O+", component: "Red Blood Cells", quantity: 78, collectionDate: "2024-01-15", expiryDate: "2024-02-19", status: "Available" },
  { id: 7, bloodGroup: "B-", component: "Whole Blood", quantity: 3, collectionDate: "2024-01-02", expiryDate: "2024-02-06", status: "Low" },
  { id: 8, bloodGroup: "AB+", component: "Plasma", quantity: 28, collectionDate: "2024-01-14", expiryDate: "2024-02-18", status: "Available" },
]

const donationsData = [
  { id: 1, donorId: "D-2024-001", bloodGroup: "A+", volume: 450, donationDate: "2024-01-15", screeningStatus: "Cleared" },
  { id: 2, donorId: "D-2024-002", bloodGroup: "O-", volume: 420, donationDate: "2024-01-15", screeningStatus: "Pending" },
  { id: 3, donorId: "D-2024-003", bloodGroup: "B+", volume: 480, donationDate: "2024-01-14", screeningStatus: "Cleared" },
  { id: 4, donorId: "D-2024-004", bloodGroup: "AB+", volume: 440, donationDate: "2024-01-14", screeningStatus: "Rejected" },
  { id: 5, donorId: "D-2024-005", bloodGroup: "O+", volume: 460, donationDate: "2024-01-13", screeningStatus: "Cleared" },
  { id: 6, donorId: "D-2024-006", bloodGroup: "A-", volume: 430, donationDate: "2024-01-13", screeningStatus: "Pending" },
]

const transfusionsData = [
  { id: 1, patientId: "P-10234", bloodGroup: "A+", unitsUsed: 2, dateTime: "2024-01-15 14:30", ward: "Emergency", doctor: "Dr. Smith" },
  { id: 2, patientId: "P-10235", bloodGroup: "O-", unitsUsed: 3, dateTime: "2024-01-15 10:15", ward: "ICU", doctor: "Dr. Johnson" },
  { id: 3, patientId: "P-10236", bloodGroup: "B+", unitsUsed: 1, dateTime: "2024-01-14 16:45", ward: "Surgical Suite", doctor: "Dr. Williams" },
  { id: 4, patientId: "P-10237", bloodGroup: "AB+", unitsUsed: 2, dateTime: "2024-01-14 09:00", ward: "General Ward", doctor: "Dr. Brown" },
  { id: 5, patientId: "P-10238", bloodGroup: "O+", unitsUsed: 4, dateTime: "2024-01-13 22:30", ward: "Emergency", doctor: "Dr. Davis" },
  { id: 6, patientId: "P-10239", bloodGroup: "A-", unitsUsed: 1, dateTime: "2024-01-13 11:00", ward: "Maternity Ward", doctor: "Dr. Miller" },
]

function getStatusBadge(status: string) {
  switch (status) {
    case "Available":
    case "Cleared":
      return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">{status}</Badge>
    case "Low":
    case "Pending":
      return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">{status}</Badge>
    case "Expired":
    case "Rejected":
      return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">{status}</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

function Modal({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-lg w-full max-w-md p-6 z-10">
        <h2 className="text-lg font-semibold mb-4">{title}</h2>
        {children}
      </div>
    </div>
  )
}

function Pagination({ currentPage, totalPages }: { currentPage: number; totalPages: number }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t">
      <p className="text-sm text-gray-500">Page {currentPage} of {totalPages}</p>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" disabled={currentPage === 1}><ChevronLeft className="h-4 w-4" />Previous</Button>
        <Button variant="outline" size="sm" disabled={currentPage === totalPages}>Next<ChevronRight className="h-4 w-4" /></Button>
      </div>
    </div>
  )
}

export default function BloodRecordsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("inventory")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [bloodGroupFilter, setBloodGroupFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [formData, setFormData] = useState({
    bloodGroup: "", component: "", quantity: "", collectionDate: "", expiryDate: "", status: "",
    donorId: "", volume: "", donationDate: new Date().toISOString().split("T")[0], screeningStatus: "Pending",
    patientId: "", unitsUsed: "", dateTime: new Date().toISOString().slice(0, 16), ward: "", doctor: "",
  })

  const handleCollectionDateChange = (date: string) => {
    const collectionDate = new Date(date)
    const expiryDate = new Date(collectionDate)
    expiryDate.setDate(expiryDate.getDate() + 35)
    setFormData({ ...formData, collectionDate: date, expiryDate: expiryDate.toISOString().split("T")[0] })
  }

  const tabs = [
    { id: "inventory" as Tab, label: "Inventory" },
    { id: "donations" as Tab, label: "Donations" },
    { id: "transfusions" as Tab, label: "Transfusions" },
  ]

  const getModalTitle = () => {
    switch (activeTab) {
      case "inventory": return "Add Stock"
      case "donations": return "Record Donation"
      case "transfusions": return "Record Transfusion"
    }
  }

  const getButtonLabel = () => {
    switch (activeTab) {
      case "inventory": return "+ Add Stock"
      case "donations": return "+ Record Donation"
      case "transfusions": return "+ Record Transfusion"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Blood Records</h1>
          <p className="text-sm text-gray-500 mt-1">Manage inventory, donations, and transfusions</p>
        </div>
        <Button className="bg-[#A32D2D] hover:bg-[#8a2626] text-white" onClick={() => setIsModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />{getButtonLabel()}
        </Button>
      </div>

      <div className="border-b border-gray-200">
        <nav className="flex gap-8">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id ? "border-[#A32D2D] text-[#A32D2D]" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === "inventory" && (
        <>
          <div className="flex gap-4">
            <Select value={bloodGroupFilter} onValueChange={setBloodGroupFilter}>
              <SelectTrigger className="w-[180px]"><SelectValue placeholder="All Blood Groups" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Blood Groups</SelectItem>
                {bloodGroups.map((group) => (<SelectItem key={group} value={group}>{group}</SelectItem>))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]"><SelectValue placeholder="All Statuses" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {statuses.map((status) => (<SelectItem key={status} value={status}>{status}</SelectItem>))}
              </SelectContent>
            </Select>
          </div>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Blood Group</TableHead><TableHead>Blood Component</TableHead><TableHead>Quantity</TableHead>
                  <TableHead>Collection Date</TableHead><TableHead>Expiry Date</TableHead><TableHead>Status</TableHead><TableHead className="w-[50px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inventoryData.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.bloodGroup}</TableCell>
                    <TableCell>{item.component}</TableCell><TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.collectionDate}</TableCell><TableCell>{item.expiryDate}</TableCell>
                    <TableCell>{getStatusBadge(item.status)}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button variant="ghost" size="sm"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit</DropdownMenuItem><DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Pagination currentPage={1} totalPages={3} />
          </Card>
          <div className="grid grid-cols-3 gap-4">
            <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Total Stock</p><p className="text-2xl font-semibold text-gray-900">1,247 units</p></CardContent></Card>
            <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Critical Shortage</p><p className="text-2xl font-semibold text-red-600">3 types</p></CardContent></Card>
            <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Storage Temp</p><p className="text-2xl font-semibold text-gray-900">4.2°C</p></CardContent></Card>
          </div>
        </>
      )}

      {activeTab === "donations" && (
        <>
          <div className="flex gap-4"><Button variant="outline"><Filter className="h-4 w-4 mr-2" />Filter</Button></div>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Donor ID</TableHead><TableHead>Blood Group</TableHead><TableHead>Volume (ml)</TableHead>
                  <TableHead>Donation Date</TableHead><TableHead>Screening Status</TableHead><TableHead className="w-[50px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {donationsData.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.donorId}</TableCell><TableCell>{item.bloodGroup}</TableCell>
                    <TableCell>{item.volume}</TableCell><TableCell>{item.donationDate}</TableCell>
                    <TableCell>{getStatusBadge(item.screeningStatus)}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button variant="ghost" size="sm"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit</DropdownMenuItem><DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Pagination currentPage={1} totalPages={2} />
          </Card>
          <div className="grid grid-cols-4 gap-4">
            <Card><CardContent className="p-4"><p className="text-sm text-gray-500">{"Today's Collections"}</p><p className="text-2xl font-semibold text-gray-900">12</p></CardContent></Card>
            <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Pending Screening</p><p className="text-2xl font-semibold text-amber-600">5</p></CardContent></Card>
            <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Rejected (MTD)</p><p className="text-2xl font-semibold text-red-600">3</p></CardContent></Card>
            <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Average Volume</p><p className="text-2xl font-semibold text-gray-900">447 ml</p></CardContent></Card>
          </div>
        </>
      )}

      {activeTab === "transfusions" && (
        <>
          <div className="flex gap-4">
            <Select><SelectTrigger className="w-[180px]"><SelectValue placeholder="All Wards" /></SelectTrigger>
              <SelectContent><SelectItem value="all">All Wards</SelectItem>{wards.map((ward) => (<SelectItem key={ward} value={ward}>{ward}</SelectItem>))}</SelectContent>
            </Select>
            <Select><SelectTrigger className="w-[180px]"><SelectValue placeholder="All Blood Groups" /></SelectTrigger>
              <SelectContent><SelectItem value="all">All Blood Groups</SelectItem>{bloodGroups.map((group) => (<SelectItem key={group} value={group}>{group}</SelectItem>))}</SelectContent>
            </Select>
            <Input type="date" className="w-[180px]" />
          </div>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient ID</TableHead><TableHead>Blood Group</TableHead><TableHead>Units Used</TableHead>
                  <TableHead>Date & Time</TableHead><TableHead>Ward/Doctor</TableHead><TableHead className="w-[50px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transfusionsData.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.patientId}</TableCell><TableCell>{item.bloodGroup}</TableCell>
                    <TableCell>{item.unitsUsed}</TableCell><TableCell>{item.dateTime}</TableCell>
                    <TableCell><div><p className="text-sm">{item.ward}</p><p className="text-xs text-gray-500">{item.doctor}</p></div></TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button variant="ghost" size="sm"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit</DropdownMenuItem><DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Pagination currentPage={1} totalPages={2} />
          </Card>
          <div className="grid grid-cols-4 gap-4">
            <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Daily Transfusions</p><p className="text-2xl font-semibold text-gray-900">18</p></CardContent></Card>
            <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Critical Stock Usage</p><p className="text-2xl font-semibold text-red-600">4 units</p></CardContent></Card>
            <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Top Requesting Ward</p><p className="text-2xl font-semibold text-gray-900">Emergency</p></CardContent></Card>
            <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Completion Rate</p><p className="text-2xl font-semibold text-green-600">98.5%</p></CardContent></Card>
          </div>
        </>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={getModalTitle()}>
        {activeTab === "inventory" && (
          <div className="space-y-4">
            <div><Label>Blood Group <span className="text-red-500">*</span></Label>
              <Select value={formData.bloodGroup} onValueChange={(v) => setFormData({ ...formData, bloodGroup: v })}>
                <SelectTrigger><SelectValue placeholder="Select blood group" /></SelectTrigger>
                <SelectContent>{bloodGroups.map((group) => (<SelectItem key={group} value={group}>{group}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div><Label>Blood Component <span className="text-red-500">*</span></Label>
              <Select value={formData.component} onValueChange={(v) => setFormData({ ...formData, component: v })}>
                <SelectTrigger><SelectValue placeholder="Select component" /></SelectTrigger>
                <SelectContent>{bloodComponents.map((comp) => (<SelectItem key={comp} value={comp}>{comp}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div><Label>Quantity <span className="text-red-500">*</span></Label><Input type="number" placeholder="Enter quantity" value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} /></div>
            <div><Label>Collection Date <span className="text-red-500">*</span></Label><Input type="date" value={formData.collectionDate} onChange={(e) => handleCollectionDateChange(e.target.value)} /></div>
            <div><Label>Expiry Date</Label><Input type="date" value={formData.expiryDate} onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })} /></div>
            <div><Label>Status <span className="text-red-500">*</span></Label>
              <Select value={formData.status} onValueChange={(v) => setFormData({ ...formData, status: v })}>
                <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>{statuses.map((status) => (<SelectItem key={status} value={status}>{status}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div className="flex gap-3 pt-4"><Button variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>Cancel</Button><Button className="flex-1 bg-[#A32D2D] hover:bg-[#8a2626] text-white" onClick={() => setIsModalOpen(false)}>Save</Button></div>
          </div>
        )}
        {activeTab === "donations" && (
          <div className="space-y-4">
            <div><Label>Donor ID <span className="text-red-500">*</span></Label><Input placeholder="Enter donor ID" value={formData.donorId} onChange={(e) => setFormData({ ...formData, donorId: e.target.value })} /></div>
            <div><Label>Blood Group <span className="text-red-500">*</span></Label>
              <Select value={formData.bloodGroup} onValueChange={(v) => setFormData({ ...formData, bloodGroup: v })}>
                <SelectTrigger><SelectValue placeholder="Select blood group" /></SelectTrigger>
                <SelectContent>{bloodGroups.map((group) => (<SelectItem key={group} value={group}>{group}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div><Label>Volume (ml) <span className="text-red-500">*</span></Label><Input type="number" placeholder="Enter volume" value={formData.volume} onChange={(e) => setFormData({ ...formData, volume: e.target.value })} /></div>
            <div><Label>Donation Date <span className="text-red-500">*</span></Label><Input type="date" value={formData.donationDate} onChange={(e) => setFormData({ ...formData, donationDate: e.target.value })} /></div>
            <div><Label>Screening Status <span className="text-red-500">*</span></Label>
              <Select value={formData.screeningStatus} onValueChange={(v) => setFormData({ ...formData, screeningStatus: v })}>
                <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>{screeningStatuses.map((status) => (<SelectItem key={status} value={status}>{status}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div className="flex gap-3 pt-4"><Button variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>Cancel</Button><Button className="flex-1 bg-[#A32D2D] hover:bg-[#8a2626] text-white" onClick={() => setIsModalOpen(false)}>Save</Button></div>
          </div>
        )}
        {activeTab === "transfusions" && (
          <div className="space-y-4">
            <div><Label>Patient ID <span className="text-red-500">*</span></Label><Input placeholder="Enter patient ID" value={formData.patientId} onChange={(e) => setFormData({ ...formData, patientId: e.target.value })} /></div>
            <div><Label>Blood Group <span className="text-red-500">*</span></Label>
              <Select value={formData.bloodGroup} onValueChange={(v) => setFormData({ ...formData, bloodGroup: v })}>
                <SelectTrigger><SelectValue placeholder="Select blood group" /></SelectTrigger>
                <SelectContent>{bloodGroups.map((group) => (<SelectItem key={group} value={group}>{group}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div><Label>Units Used <span className="text-red-500">*</span></Label><Input type="number" placeholder="Enter units" value={formData.unitsUsed} onChange={(e) => setFormData({ ...formData, unitsUsed: e.target.value })} /></div>
            <div><Label>Date & Time <span className="text-red-500">*</span></Label><Input type="datetime-local" value={formData.dateTime} onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })} /></div>
            <div><Label>Ward <span className="text-red-500">*</span></Label>
              <Select value={formData.ward} onValueChange={(v) => setFormData({ ...formData, ward: v })}>
                <SelectTrigger><SelectValue placeholder="Select ward" /></SelectTrigger>
                <SelectContent>{wards.map((ward) => (<SelectItem key={ward} value={ward}>{ward}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div><Label>{"Doctor's Name"} <span className="text-red-500">*</span></Label><Input placeholder="Enter doctor's name" value={formData.doctor} onChange={(e) => setFormData({ ...formData, doctor: e.target.value })} /></div>
            <div className="flex gap-3 pt-4"><Button variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>Cancel</Button><Button className="flex-1 bg-[#A32D2D] hover:bg-[#8a2626] text-white" onClick={() => setIsModalOpen(false)}>Save</Button></div>
          </div>
        )}
      </Modal>
    </div>
  )
}
