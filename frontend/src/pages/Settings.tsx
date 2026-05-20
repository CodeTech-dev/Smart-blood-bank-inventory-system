import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
// import { Switch } from "@/components/ui/switch"
import { apiFetch } from "@/services/apiClient"

const bloodGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]

const defaultThresholds: Record<string, number> = {
  "A+": 50,
  "A-": 25,
  "B+": 40,
  "B-": 20,
  "O+": 60,
  "O-": 30,
  "AB+": 35,
  "AB-": 15,
}

export default function SettingsPage() {
  const toBackend = (t: Record<string, number>) => ({
    a_pos: t["A+"] ?? 50, a_neg: t["A-"] ?? 25,
    b_pos: t["B+"] ?? 40, b_neg: t["B-"] ?? 20,
    o_pos: t["O+"] ?? 60, o_neg: t["O-"] ?? 30,
    ab_pos: t["AB+"] ?? 35, ab_neg: t["AB-"] ?? 15,
  })

  const fromBackend = (d: Record<string, number>): Record<string, number> => ({
    "A+": d.a_pos, "A-": d.a_neg,
    "B+": d.b_pos, "B-": d.b_neg,
    "O+": d.o_pos, "O-": d.o_neg,
    "AB+": d.ab_pos, "AB-": d.ab_neg,
  })

  const [thresholds, setThresholds] = useState<Record<string, number>>(defaultThresholds)
  // const [facilityName, setFacilityName] = useState("Central Blood Bank")
  // const [storageTemp, setStorageTemp] = useState("4.2")
  // const [emailNotifications, setEmailNotifications] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const handleThresholdChange = (bloodGroup: string, value: string) => {
    setThresholds({
      ...thresholds,
      [bloodGroup]: parseInt(value) || 0,
    })
  }

  useEffect(() => {
    const load = async () => {
      try {
        const res = await apiFetch("/settings/")
        const data = await res.json()
        setThresholds(fromBackend(data))
      } catch {
        // keep defaults if fetch fails
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await apiFetch("/settings/", {
        method: "PUT",
        body: JSON.stringify(toBackend(thresholds)),
      })
      alert("Settings saved successfully!")
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to save settings.")
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-sm text-gray-500">Loading settings...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Configure alert thresholds and system preferences</p>
      </div>

      {/* Alert Thresholds */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Alert Thresholds</CardTitle>
          <CardDescription>
            Set minimum stock levels for each blood group. When inventory falls below these levels, a low stock alert will be triggered.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bloodGroups.map((group) => (
              <div key={group} className="flex items-center gap-4">
                <Label className="w-16 font-medium text-gray-900">{group}</Label>
                <div className="flex-1">
                  <div className="relative">
                    <Input
                      type="number"
                      min="0"
                      value={thresholds[group]}
                      onChange={(e) => handleThresholdChange(group, e.target.value)}
                      className="pr-12"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
                      units
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Settings */}
      {/* <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">System</CardTitle>
          <CardDescription>
            General system configuration and notification preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="facilityName">Facility Name</Label>
            <Input
              id="facilityName"
              value={facilityName}
              onChange={(e) => setFacilityName(e.target.value)}
              placeholder="Enter facility name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="storageTemp">Default Storage Temperature (°C)</Label>
            <Input
              id="storageTemp"
              type="number"
              step="0.1"
              value={storageTemp}
              onChange={(e) => setStorageTemp(e.target.value)}
              placeholder="Enter temperature"
              className="w-32"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="emailNotifications">Email Notifications</Label>
              <p className="text-sm text-gray-500">
                Receive email alerts for critical stock levels and expiring units
              </p>
            </div>
            <Switch
              id="emailNotifications"
              checked={emailNotifications}
              onCheckedChange={setEmailNotifications}
            />
          </div>
        </CardContent>
      </Card> */}

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          className="bg-[#A32D2D] hover:bg-[#8a2626] text-white px-8"
          onClick={handleSave}
          disabled={isSaving}
        >
          {isSaving ? "Saving..." : "Save Settings"}
        </Button>
      </div>
    </div>
  )
}
