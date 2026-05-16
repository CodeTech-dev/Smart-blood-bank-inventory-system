import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { logout } from "@/services/authApi"

export default function LogoutPage() {
  const navigate = useNavigate()

  useEffect(() => {
    logout()
    navigate("/login", { replace: true })
  }, [])

  return (
    <div className="flex items-center justify-center h-full">
      <p className="text-gray-500 text-sm">Signing out...</p>
    </div>
  )
}
