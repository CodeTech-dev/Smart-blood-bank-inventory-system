import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { BLOOD_GROUPS, SCREENING_STATUSES } from "../constants"
import { DonationFormProps } from "../types"

export default function DonationForm({
  formData,
  setFormData,
  onClose,
  onSave,
  isLoading = false,
}: DonationFormProps) {
  return (
    <div className="space-y-4">
      {/* Donor ID Field */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">
          Donor ID <span className="text-status-critical">*</span>
        </Label>
        <Input
          placeholder="Enter donor ID"
          value={formData.donorId}
          onChange={(e) => setFormData({ ...formData, donorId: e.target.value })}
        />
      </div>

      {/* Blood Group Field */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">
          Blood Group <span className="text-status-critical">*</span>
        </Label>
        <Select value={formData.bloodGroup} onValueChange={(v) => setFormData({ ...formData, bloodGroup: v })}>
          <SelectTrigger>
            <SelectValue placeholder="Select blood group" />
          </SelectTrigger>
          <SelectContent>
            {BLOOD_GROUPS.map((group) => (
              <SelectItem key={group} value={group}>
                {group}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Quantity Field */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">
          Quantity (units) <span className="text-status-critical">*</span>
        </Label>
        <Input
          type="number"
          placeholder="Enter quantity"
          value={formData.quantity}
          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
        />
      </div>

      {/* Donation Date Field */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">
          Donation Date <span className="text-status-critical">*</span>
        </Label>
        <Input
          type="date"
          value={formData.donationDate}
          onChange={(e) => setFormData({ ...formData, donationDate: e.target.value })}
        />
      </div>

      {/* Screening Status Field */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">
          Screening Status <span className="text-status-critical">*</span>
        </Label>
        <Select value={formData.screeningStatus} onValueChange={(v) => setFormData({ ...formData, screeningStatus: v })}>
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            {SCREENING_STATUSES.map((status) => (
              <SelectItem key={status} value={status}>
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button 
          variant="outline" 
          className="flex-1" 
          onClick={onClose}
          disabled={isLoading}
        >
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
