import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { BLOOD_GROUPS, BLOOD_COMPONENTS, INVENTORY_STATUSES } from "../constants"
import { InventoryFormProps } from "../types"

/**
 * InventoryForm Component
 *
 * Collects data for adding/editing blood inventory items.
 * Features:
 * - Blood group and component selection
 * - Quantity input with auto-populated expiry date (35 days from collection)
 * - Status selection
 * - Cancel/Save buttons
 * - Required field validation indicators
 */
export default function InventoryForm({
  formData,
  setFormData,
  handleCollectionDateChange,
  onClose,
  onSave,
}: InventoryFormProps) {
  return (
    <div className="space-y-4">
      {/* Blood Group Field */}
      <div>
        <Label>
          Blood Group <span className="text-red-500">*</span>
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
      <div>
        <Label>
          Blood Component <span className="text-red-500">*</span>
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
      <div>
        <Label>
          Quantity <span className="text-red-500">*</span>
        </Label>
        <Input
          type="number"
          placeholder="Enter quantity"
          value={formData.quantity}
          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
        />
      </div>

      {/* Collection Date Field */}
      <div>
        <Label>
          Collection Date <span className="text-red-500">*</span>
        </Label>
        <Input
          type="date"
          value={formData.collectionDate}
          onChange={(e) => handleCollectionDateChange(e.target.value)}
        />
      </div>

      {/* Expiry Date Field (Auto-populated) */}
      <div>
        <Label>Expiry Date</Label>
        <Input
          type="date"
          value={formData.expiryDate}
          onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
          disabled
          className="bg-gray-50 cursor-not-allowed"
        />
        <p className="text-xs text-gray-500 mt-1">Auto-calculated (35 days from collection date)</p>
      </div>

      {/* Status Field */}
      <div>
        <Label>
          Status <span className="text-red-500">*</span>
        </Label>
        <Select value={formData.status} onValueChange={(v) => setFormData({ ...formData, status: v })}>
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            {INVENTORY_STATUSES.map((status) => (
              <SelectItem key={status} value={status}>
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button variant="outline" className="flex-1" onClick={onClose}>
          Cancel
        </Button>
        <Button className="flex-1 bg-[#A32D2D] hover:bg-[#8a2626] text-white" onClick={onSave}>
          Save
        </Button>
      </div>
    </div>
  )
}
