import { useState } from "react"
import { Link } from "react-router-dom"
import { forgotPassword } from "@/services/authApi"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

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
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <Card className="w-full max-w-md shadow-md border-slate-200">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-3">
            <img src="/favicon.svg" alt="BloodLine" className="w-12 h-12" />
          </div>
          <CardTitle className="text-2xl text-slate-900">Forgot Password</CardTitle>
          <p className="text-sm text-slate-500 mt-1">
            Enter your email and we'll send you a reset link
          </p>
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          {submitted ? (
            <div className="text-center space-y-4 py-4">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                <span className="text-green-600 text-xl">✓</span>
              </div>
              <p className="text-sm font-medium text-slate-900">Check your email</p>
              <p className="text-sm text-slate-500">
                If an account with <strong>{email}</strong> exists, a reset
                link has been sent. Check your inbox and spam folder.
              </p>
              <p className="text-sm text-slate-500">
                The link expires in <strong>60 minutes</strong>.
              </p>
              <Link
                to="/login"
                className="block text-sm text-primary hover:underline font-medium"
              >
                Back to Sign In
              </Link>
            </div>
          ) : (
            <>
              {error && (
                <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-3">
                  {error}
                </div>
              )}
              <div className="space-y-1">
                <Label>Email Address</Label>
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
              <p className="text-center text-sm text-slate-500">
                Remember your password?{" "}
                <Link to="/login" className="text-primary hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}