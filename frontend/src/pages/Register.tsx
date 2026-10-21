import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { register } from "@/services/authApi"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { ArrowRight } from "lucide-react"
import AuthLayout, { authLabelClass } from "@/components/auth/AuthLayout"
import PasswordInput from "@/components/auth/PasswordInput"
import PasswordStrength from "@/components/auth/PasswordStrength"

export default function RegisterPage() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleRegister = async () => {
    if (!username || !email || !password || !confirmPassword) {
      setError("Please fill in all fields")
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
      await register(username, email, password)
      toast({ title: "Account created", description: "You can now sign in with your new account." })
      navigate("/login")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed")
      toast({
        title: "Registration failed",
        description: err instanceof Error ? err.message : "Registration failed",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthLayout title="Create account" subtitle="Register for BloodLine access">
      <div className="space-y-4">
        {error && (
          <div className="rounded border border-status-critical-border bg-status-critical-bg px-3 py-2 text-sm text-status-critical-text">
            {error}
          </div>
        )}

        <div className="space-y-1.5">
          <Label className={authLabelClass}>Username</Label>
          <Input
            placeholder="Choose a username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <Label className={authLabelClass}>Email</Label>
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <Label className={authLabelClass}>Password</Label>
          <PasswordInput
            placeholder="At least 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <PasswordStrength password={password} />
        </div>

        <div className="space-y-1.5">
          <Label className={authLabelClass}>Confirm Password</Label>
          <PasswordInput
            placeholder="Repeat your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleRegister()}
          />
          {confirmPassword && confirmPassword !== password && (
            <p className="text-xs text-status-critical-text">Passwords do not match</p>
          )}
        </div>

        <Button
          className="w-full bg-primary hover:bg-primary-hover text-primary-foreground"
          onClick={handleRegister}
          disabled={isLoading}
        >
          {isLoading ? "Creating account..." : "Create Account"}
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline font-medium">Sign in</Link>
        </p>
      </div>
    </AuthLayout>
  )
}
