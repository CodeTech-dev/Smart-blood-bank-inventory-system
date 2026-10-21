import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { apiFetch } from "@/services/apiClient"
import { useToast } from "@/hooks/use-toast"

const bloodGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]

const defaultThresholds: Record<string, number> = {
  "A+": 0,
  "A-": 0,
  "B+": 0,
  "B-": 0,
  "O+": 0,
  "O-": 0,
  "AB+": 0,
  "AB-": 0,
}

export default function SettingsPage() {
  const { toast } = useToast()

  const toBackend = (t: Record<string, number>) => ({
    a_pos: t["A+"] ?? 0, a_neg: t["A-"] ?? 0,
    b_pos: t["B+"] ?? 0, b_neg: t["B-"] ?? 0,
    o_pos: t["O+"] ?? 0, o_neg: t["O-"] ?? 0,
    ab_pos: t["AB+"] ?? 0, ab_neg: t["AB-"] ?? 0,
  })

  const fromBackend = (d: Record<string, number>): Record<string, number> => ({
    "A+": d.a_pos, "A-": d.a_neg,
    "B+": d.b_pos, "B-": d.b_neg,
    "O+": d.o_pos, "O-": d.o_neg,
    "AB+": d.ab_pos, "AB-": d.ab_neg,
  })

  const [thresholds, setThresholds] = useState<Record<string, number>>(defaultThresholds)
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
      toast({ title: "Success", description: "Threshold settings saved successfully" })
    } catch (err) {
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : "Failed to save settings",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-sm text-muted-foreground">Loading settings...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Configure alert thresholds and system preferences</p>
      </div>

      {/* Alert Thresholds */}
      <Card>
        <CardHeader className="border-b border-border">
          <CardTitle className="text-lg font-semibold text-foreground">Alert Thresholds</CardTitle>
          <CardDescription>
            Set minimum stock levels for each blood group. When inventory falls below these levels, a low stock alert will be triggered.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground mb-4">
            Set a minimum unit count per blood group. A value of 0 means not configured and no alerts will fire.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bloodGroups.map((group) => (
              <div key={group} className="flex items-center gap-4">
                <Label className="tnum text-sm font-bold text-foreground w-16">{group}</Label>
                <div className="flex-1">
                  <div className="relative">
                    <Input
                      type="number"
                      min={0}
                      value={thresholds[group]}
                      onChange={(e) => handleThresholdChange(group, e.target.value)}
                      className="pr-12"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                      units
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          className="bg-primary hover:bg-primary-hover text-primary-foreground px-8"
          onClick={handleSave}
          disabled={isSaving}
        >
          {isSaving ? "Saving..." : "Save Settings"}
        </Button>
      </div>
    </div>
  )
}
