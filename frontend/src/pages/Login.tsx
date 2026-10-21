import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { login } from "@/services/authApi"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Lock, User } from "lucide-react"
import AuthLayout, { authLabelClass } from "@/components/auth/AuthLayout"
import PasswordInput from "@/components/auth/PasswordInput"

export default function LoginPage() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Please enter both username and password")
      return
    }
    try {
      setIsLoading(true)
      setError("")
      await login(username, password)
      toast({ title: "Welcome back", description: "You have successfully signed in." })
      navigate("/")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed")
      toast({
        title: "Login failed",
        description: err instanceof Error ? err.message : "Login failed",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your account">
      <div className="space-y-4">
        {error && (
          <div className="rounded border border-status-critical-border bg-status-critical-bg px-3 py-2 text-sm text-status-critical-text">
            {error}
          </div>
        )}

        <div className="space-y-1.5">
          <Label className={authLabelClass}>Username</Label>
          <div className="relative">
            <Input
              className="pr-10"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
            <User className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className={authLabelClass}>Password</Label>
          <PasswordInput
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          />
          <div className="text-right">
            <Link to="/forgot-password" className="text-sm text-primary hover:underline">
              Forgot your password?
            </Link>
          </div>
        </div>

        <Button
          className="w-full bg-primary hover:bg-primary-hover text-primary-foreground"
          onClick={handleLogin}
          disabled={isLoading}
        >
          <Lock className="h-4 w-4 mr-2" />
          {isLoading ? "Signing in..." : "Sign In"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link to="/register" className="text-primary hover:underline font-medium">Register</Link>
        </p>
      </div>
    </AuthLayout>
  )
}
