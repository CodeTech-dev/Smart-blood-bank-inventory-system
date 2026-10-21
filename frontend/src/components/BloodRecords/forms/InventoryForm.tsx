import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { BLOOD_GROUPS, BLOOD_COMPONENTS } from "../constants"
import { InventoryFormProps } from "../types"

export default function InventoryForm({
  formData,
  setFormData,
  handleCollectionDateChange,
  onClose,
  onSave,
  isLoading = false,
}: InventoryFormProps) {
  return (
    <div className="space-y-4">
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

      {/* Blood Component Field */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">
          Blood Component <span className="text-status-critical">*</span>
        </Label>
        <Select value={formData.component} onValueChange={(v) => setFormData({ ...formData, component: v })}>
          <SelectTrigger>
            <SelectValue placeholder="Select component" />
          </SelectTrigger>
          <SelectContent>
            {BLOOD_COMPONENTS.map((comp) => (
              <SelectItem key={comp} value={comp}>
                {comp}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Quantity Field */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">
          Quantity <span className="text-status-critical">*</span>
        </Label>
        <Input
          type="number"
          placeholder="Enter quantity"
          value={formData.quantity}
          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
        />
      </div>

      {/* Collection Date Field */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">
          Collection Date <span className="text-status-critical">*</span>
        </Label>
        <Input
          type="date"
          value={formData.collectionDate}
          onChange={(e) => handleCollectionDateChange(e.target.value)}
        />
      </div>

      {/* Expiry Date Field (Auto-populated) */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-600">Expiry Date</Label>
        <Input
          type="date"
          value={formData.expiryDate}
          onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
          disabled
          className="bg-slate-50 cursor-not-allowed"
        />
        <p className="text-xs text-muted-foreground mt-1">Auto-calculated (35 days from collection date)</p>
      </div>

      <div className="bg-slate-50 border border-border rounded p-3 text-xs text-muted-foreground">
        <p>
          ⓘ Status is automatically calculated based on quantity, 
          expiry date, and your configured thresholds in Settings.
        </p>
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
