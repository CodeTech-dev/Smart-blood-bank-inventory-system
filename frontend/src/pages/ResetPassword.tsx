import { useState } from "react"
import { useNavigate, useSearchParams, Link } from "react-router-dom"
import { resetPassword } from "@/services/authApi"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { AlertTriangle, Check } from "lucide-react"
import AuthLayout, { authLabelClass } from "@/components/auth/AuthLayout"
import PasswordInput from "@/components/auth/PasswordInput"
import PasswordStrength from "@/components/auth/PasswordStrength"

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
      <AuthLayout
        title="Invalid reset link"
        subtitle="This link is missing a reset token"
      >
        <div className="flex flex-col items-center text-center space-y-4">
          <AlertTriangle className="h-8 w-8 text-status-critical" />
          <p className="text-sm text-muted-foreground">
            This link is missing a reset token. Please request a new one.
          </p>
          <Link to="/forgot-password" className="text-primary hover:underline font-medium">
            Request a new reset link
          </Link>
        </div>
      </AuthLayout>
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
    <AuthLayout
      title="Set new password"
      subtitle="Choose a strong password for your account"
    >
      {success ? (
        <div className="flex flex-col items-center text-center space-y-4 py-4">
          <div className="w-12 h-12 rounded-full bg-status-ok-bg border border-status-ok-border flex items-center justify-center">
            <Check className="h-6 w-6 text-status-ok" />
          </div>
          <p className="font-semibold text-foreground">Password reset successfully</p>
          <p className="text-sm text-muted-foreground">Redirecting you to sign in...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {error && (
            <div className="rounded border border-status-critical-border bg-status-critical-bg px-3 py-2 text-sm text-status-critical-text">
              {error}
            </div>
          )}
          <div className="space-y-1.5">
            <Label className={authLabelClass}>New Password</Label>
            <PasswordInput
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <PasswordStrength password={password} />
          </div>
          <div className="space-y-1.5">
            <Label className={authLabelClass}>Confirm New Password</Label>
            <PasswordInput
              placeholder="Repeat your new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleReset()}
            />
            {confirmPassword && confirmPassword !== password && (
              <p className="text-xs text-status-critical-text">Passwords do not match</p>
            )}
          </div>
          <Button
            className="w-full bg-primary hover:bg-primary-hover text-primary-foreground"
            onClick={handleReset}
            disabled={isLoading}
          >
            {isLoading ? "Resetting..." : "Reset Password"}
          </Button>
        </div>
      )}
    </AuthLayout>
  )
}