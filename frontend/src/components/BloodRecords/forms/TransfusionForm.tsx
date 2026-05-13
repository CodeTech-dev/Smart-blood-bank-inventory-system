import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { BLOOD_GROUPS, WARDS } from "../constants"
import { TransfusionFormProps } from "../types"


export default function TransfusionForm({
  formData,
  setFormData,
  onClose,
  onSave,
  isLoading = false,
}: TransfusionFormProps) {
  return (
    <div className="space-y-4">
      {/* Patient ID Field */}
      <div>
        <Label>
          Patient ID <span className="text-red-500">*</span>
        </Label>
        <Input
          placeholder="Enter patient ID"
          value={formData.patientId}
          onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
        />
      </div>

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

      {/* Units Used Field */}
      <div>
        <Label>
          Units Used <span className="text-red-500">*</span>
        </Label>
        <Input
          type="number"
          placeholder="Enter units"
          value={formData.unitsUsed}
          onChange={(e) => setFormData({ ...formData, unitsUsed: e.target.value })}
        />
      </div>

      {/* Date & Time Field */}
      <div>
        <Label>
          Date & Time <span className="text-red-500">*</span>
        </Label>
        <Input
          type="datetime-local"
          value={formData.dateTime}
          onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
        />
      </div>

      {/* Ward Field */}
      <div>
        <Label>
          Ward <span className="text-red-500">*</span>
        </Label>
        <Select value={formData.ward} onValueChange={(v) => setFormData({ ...formData, ward: v })}>
          <SelectTrigger>
            <SelectValue placeholder="Select ward" />
          </SelectTrigger>
          <SelectContent>
            {WARDS.map((ward) => (
              <SelectItem key={ward} value={ward}>
                {ward}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Doctor Name Field */}
      <div>
        <Label>
          Doctor's Name <span className="text-red-500"></span>
        </Label>
        <Input
          placeholder="Enter doctor's name"
          value={formData.doctor}
          onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
        />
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
