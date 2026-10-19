import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export default function LogoutPage() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleConfirmLogout = () => {
    setIsLoggingOut(true)
    localStorage.removeItem("access_token")
    toast({ title: "Signed out", description: "You have been logged out successfully." })
    // Full page reload clears all React state cleanly
    window.location.href = "/login"
  }

  const handleCancel = () => {
    navigate(-1) // go back to wherever the user came from
  }

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="w-full max-w-sm shadow-md">
        <CardContent className="p-8 text-center space-y-6">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center">
              <svg
                className="w-7 h-7 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
            </div>
          </div>

          {/* Message */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Sign Out</h2>
            <p className="text-sm text-gray-500 mt-1">
              Are you sure you want to log out of BloodLine?
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={handleCancel}
              disabled={isLoggingOut}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-primary hover:bg-primary-hover text-primary-foreground"
              onClick={handleConfirmLogout}
              disabled={isLoggingOut}
            >
              {isLoggingOut ? "Signing out..." : "Yes, Sign Out"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
