import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BLOOD_GROUPS,
  TRANSFUSION_STATUSES, BLOOD_COMPONENTS
} from "../constants"
import { TransfusionFormProps } from "../types"

export default function TransfusionForm({
  formData, setFormData, onClose, onSave, isLoading = false,
}: TransfusionFormProps) {
  return (
    <div className="space-y-4">

      {/* Patient Info */}
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 border-b border-border pb-1 pt-2">
        Patient Info
      </p>
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">Patient ID <span className="text-status-critical">*</span></Label>
        <Input
          placeholder="Enter patient ID"
          value={formData.patientId}
          onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
        />
      </div>

      {/* Blood & Units */}
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 border-b border-border pb-1 pt-2">
        Blood Request
      </p>
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">Blood Group <span className="text-status-critical">*</span></Label>
        <Select value={formData.bloodGroup} onValueChange={(v) => setFormData({ ...formData, bloodGroup: v })}>
          <SelectTrigger><SelectValue placeholder="Select blood group" /></SelectTrigger>
          <SelectContent>
            {BLOOD_GROUPS.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">Blood Component <span className="text-status-critical">*</span></Label>
        <Select value={formData.component} onValueChange={(v) => setFormData({ ...formData, component: v })}>
          <SelectTrigger><SelectValue placeholder="Select component" /></SelectTrigger>
          <SelectContent>
            {BLOOD_COMPONENTS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="flex gap-3">
        <div className="flex-1 space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">Units Requested <span className="text-status-critical">*</span></Label>
          <Input
            type="number"
            placeholder="Requested"
            value={formData.unitsRequested}
            onChange={(e) => setFormData({ ...formData, unitsRequested: e.target.value })}
          />
        </div>
        <div className="flex-1 space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">Units Issued</Label>
          <Input
            type="number"
            placeholder="Issued"
            value={formData.unitsUsed}
            onChange={(e) => setFormData({ ...formData, unitsUsed: e.target.value })}
          />
        </div>
      </div>

      {/* Clinical Info */}
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 border-b border-border pb-1 pt-2">
        Clinical Info
      </p>
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">Clinical Indication <span className="text-status-critical">*</span></Label>
        <Input
          placeholder="Enter clinical indication"
          value={formData.clinicalIndication}
          onChange={(e) => setFormData({ ...formData, clinicalIndication: e.target.value })}
        />
      </div>
      {/* Logistics */}
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 border-b border-border pb-1 pt-2">
        Logistics
      </p>
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">Requesting Ward <span className="text-status-critical">*</span></Label>
        <Input
          placeholder="Enter requesting ward"
          value={formData.ward}
          onChange={(e) => setFormData({ ...formData, ward: e.target.value })}
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">Date & Time <span className="text-status-critical">*</span></Label>
        <Input
          type="datetime-local"
          value={formData.dateTime}
          onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">Status <span className="text-status-critical">*</span></Label>
        <Select value={formData.transfusionStatus} onValueChange={(v) => setFormData({ ...formData, transfusionStatus: v })}>
          <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
          <SelectContent>
            {TRANSFUSION_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">Logged By (Initials)</Label>
        <Input
          placeholder="e.g. AO"
          value={formData.loggedBy}
          onChange={(e) => setFormData({ ...formData, loggedBy: e.target.value })}
        />
      </div>
      {/* Buttons */}
      <div className="flex gap-3 pt-4">
        <Button variant="outline" className="flex-1" onClick={onClose} disabled={isLoading}>
          Cancel
        </Button>
        <Button
          className="flex-1 bg-primary hover:bg-primary-hover text-primary-foreground"
          onClick={onSave}
          disabled={isLoading}
        >
          {isLoading ? "Saving..." : "Save"}
        </Button>
      </div>
    </div>
  )
}
