import { useNavigate } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export default function LogoutPage() {
  const navigate = useNavigate()

  const handleLogout = () => {
    // In a real app, this would clear auth tokens/session
    alert("Logged out successfully!")
    navigate("/")
  }

  const handleCancel = () => {
    navigate(-1)
  }

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 p-3 bg-red-50 rounded-full w-fit">
            <LogOut className="h-8 w-8 text-[#A32D2D]" />
          </div>
          <CardTitle className="text-xl">Confirm Logout</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-center text-gray-500">
            Are you sure you want to log out of BloodBank MS?
          </p>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={handleCancel}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-[#A32D2D] hover:bg-[#8a2626] text-white"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
