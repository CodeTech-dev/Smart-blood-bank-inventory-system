import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BLOOD_GROUPS, WARDS,
  TRANSFUSION_STATUSES, CLINICAL_INDICATIONS, BLOOD_COMPONENTS
} from "../constants"
import { TransfusionFormProps } from "../types"

export default function TransfusionForm({
  formData, setFormData, onClose, onSave, isLoading = false,
}: TransfusionFormProps) {
  return (
    <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">

      {/* Patient Info */}
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide pt-2">
        Patient Info
      </p>
      <div>
        <Label>Patient ID <span className="text-red-500">*</span></Label>
        <Input
          placeholder="Enter patient ID"
          value={formData.patientId}
          onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
        />
      </div>

      {/* Blood & Units */}
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide pt-2">
        Blood Request
      </p>
      <div>
        <Label>Blood Group <span className="text-red-500">*</span></Label>
        <Select value={formData.bloodGroup} onValueChange={(v) => setFormData({ ...formData, bloodGroup: v })}>
          <SelectTrigger><SelectValue placeholder="Select blood group" /></SelectTrigger>
          <SelectContent>
            {BLOOD_GROUPS.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Blood Component <span className="text-red-500">*</span></Label>
        <Select value={formData.component} onValueChange={(v) => setFormData({ ...formData, component: v })}>
          <SelectTrigger><SelectValue placeholder="Select component" /></SelectTrigger>
          <SelectContent>
            {BLOOD_COMPONENTS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="flex gap-3">
        <div className="flex-1">
          <Label>Units Requested <span className="text-red-500">*</span></Label>
          <Input
            type="number"
            placeholder="Requested"
            value={formData.unitsRequested}
            onChange={(e) => setFormData({ ...formData, unitsRequested: e.target.value })}
          />
        </div>
        <div className="flex-1">
          <Label>Units Issued</Label>
          <Input
            type="number"
            placeholder="Issued"
            value={formData.unitsUsed}
            onChange={(e) => setFormData({ ...formData, unitsUsed: e.target.value })}
          />
        </div>
      </div>

      {/* Clinical Info */}
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide pt-2">
        Clinical Info
      </p>
      <div>
        <Label>Clinical Indication <span className="text-red-500">*</span></Label>
        <Select value={formData.clinicalIndication} onValueChange={(v) => setFormData({ ...formData, clinicalIndication: v })}>
          <SelectTrigger><SelectValue placeholder="Select indication" /></SelectTrigger>
          <SelectContent>
            {CLINICAL_INDICATIONS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      {/* Logistics */}
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide pt-2">
        Logistics
      </p>
      <div>
        <Label>Requesting Ward <span className="text-red-500">*</span></Label>
        <Select value={formData.ward} onValueChange={(v) => setFormData({ ...formData, ward: v })}>
          <SelectTrigger><SelectValue placeholder="Select ward" /></SelectTrigger>
          <SelectContent>
            {WARDS.map((w) => <SelectItem key={w} value={w}>{w}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Date & Time <span className="text-red-500">*</span></Label>
        <Input
          type="datetime-local"
          value={formData.dateTime}
          onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
        />
      </div>
      <div>
        <Label>Status <span className="text-red-500">*</span></Label>
        <Select value={formData.transfusionStatus} onValueChange={(v) => setFormData({ ...formData, transfusionStatus: v })}>
          <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
          <SelectContent>
            {TRANSFUSION_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Logged By (Initials)</Label>
        <Input
          placeholder="e.g. AO"
          value={formData.loggedBy}
          onChange={(e) => setFormData({ ...formData, loggedBy: e.target.value })}
        />
      </div>
      <div>
        <Label>Doctor / Requesting Physician</Label>
        <Input
          placeholder="Doctor name (optional)"
          value={formData.doctor}
          onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-4">
        <Button variant="outline" className="flex-1" onClick={onClose} disabled={isLoading}>
          Cancel
        </Button>
        <Button
          className="flex-1 bg-[#A32D2D] hover:bg-[#8a2626] text-white"
          onClick={onSave}
          disabled={isLoading}
        >
          {isLoading ? "Saving..." : "Save"}
        </Button>
      </div>
    </div>
  )
}
