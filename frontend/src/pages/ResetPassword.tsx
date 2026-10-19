import { useState } from "react"
import { useNavigate, useSearchParams, Link } from "react-router-dom"
import { resetPassword } from "@/services/authApi"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [searchParams] = useSearchParams()
  const token = searchParams.get("token")

  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <Card className="w-full max-w-md shadow-md border-slate-200">
          <CardContent className="p-8 text-center space-y-4">
            <p className="text-sm font-medium text-red-600">Invalid reset link</p>
            <p className="text-sm text-slate-500">
              This link is missing a reset token. Please request a new one.
            </p>
            <Link
              to="/forgot-password"
              className="block text-sm text-primary hover:underline font-medium"
            >
              Request new reset link
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handleReset = async () => {
    if (!password || !confirmPassword) {
      setError("Please fill in both fields")
      return
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters")
      return
    }
    try {
      setIsLoading(true)
      setError("")
      await resetPassword(token, password)
      setSuccess(true)
      toast({ title: "Password reset", description: "Your password has been updated successfully." })
      setTimeout(() => navigate("/login"), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Reset failed")
      toast({
        title: "Reset failed",
        description: err instanceof Error ? err.message : "Reset failed",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <Card className="w-full max-w-md shadow-md border-slate-200">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-3">
            <img src="/favicon.svg" alt="BloodLine" className="w-12 h-12" />
          </div>
          <CardTitle className="text-2xl text-slate-900">Set New Password</CardTitle>
          <p className="text-sm text-slate-500 mt-1">
            Choose a strong password for your account
          </p>
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          {success ? (
            <div className="text-center space-y-4 py-4">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                <span className="text-green-600 text-xl">✓</span>
              </div>
              <p className="text-sm font-medium text-slate-900">
                Password reset successfully
              </p>
              <p className="text-sm text-slate-500">
                Redirecting you to sign in...
              </p>
            </div>
          ) : (
            <>
              {error && (
                <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-3">
                  {error}
                </div>
              )}
              <div className="space-y-1">
                <Label>New Password</Label>
                <Input
                  type="password"
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>Confirm New Password</Label>
                <Input
                  type="password"
                  placeholder="Repeat your new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleReset()}
                />
              </div>
              <Button
                className="w-full bg-primary hover:bg-primary-hover text-primary-foreground"
                onClick={handleReset}
                disabled={isLoading}
              >
                {isLoading ? "Resetting..." : "Reset Password"}
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}