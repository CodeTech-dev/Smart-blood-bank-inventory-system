import { useState } from "react"
import { Link } from "react-router-dom"
import { forgotPassword } from "@/services/authApi"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Check } from "lucide-react"
import AuthLayout, { authLabelClass } from "@/components/auth/AuthLayout"

export default function ForgotPasswordPage() {
  const { toast } = useToast()
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async () => {
    if (!email) {
      setError("Please enter your email address")
      return
    }
    try {
      setIsLoading(true)
      setError("")
      await forgotPassword(email)
      setSubmitted(true)
      toast({ title: "Reset link sent", description: "Check your email for the password reset link." })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
      toast({
        title: "Request failed",
        description: err instanceof Error ? err.message : "Something went wrong",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Forgot password"
      subtitle="Enter your email and we'll send you a reset link"
    >
      {submitted ? (
        <div className="flex flex-col items-center text-center space-y-4 py-4">
          <div className="w-12 h-12 rounded-full bg-status-ok-bg border border-status-ok-border flex items-center justify-center">
            <Check className="h-6 w-6 text-status-ok" />
          </div>
          <p className="font-semibold text-foreground">Check your email</p>
          <p className="text-sm text-muted-foreground">
            If an account with <strong>{email}</strong> exists, a reset link has
            been sent. Check your inbox and spam folder.
          </p>
          <p className="text-sm text-muted-foreground">
            The link expires in <strong>60 minutes</strong>.
          </p>
          <Link
            to="/login"
            className="flex items-center justify-center gap-1 text-sm text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to sign in
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {error && (
            <div className="rounded border border-status-critical-border bg-status-critical-bg px-3 py-2 text-sm text-status-critical-text">
              {error}
            </div>
          )}
          <div className="space-y-1.5">
            <Label className={authLabelClass}>Email</Label>
            <Input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>
          <Button
            className="w-full bg-primary hover:bg-primary-hover text-primary-foreground"
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? "Sending..." : "Send Reset Link"}
          </Button>
          <Link
            to="/login"
            className="flex items-center justify-center gap-1 text-sm text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to sign in
          </Link>
        </div>
      )}
    </AuthLayout>
  )
}