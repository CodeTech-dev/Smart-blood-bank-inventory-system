const BASE_URL = import.meta.env.VITE_API_URL

export async function login(username: string, password: string): Promise<void> {
  const formData = new URLSearchParams()
  formData.append("username", username)
  formData.append("password", password)

  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: formData.toString(),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Login failed" }))
    throw new Error(error.detail || "Login failed")
  }

  const data = await response.json()
  localStorage.setItem("access_token", data.access_token)
}

export async function register(
  username: string,
  email: string,
  password: string
): Promise<void> {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Registration failed" }))
    throw new Error(error.detail || "Registration failed")
  }
}

export function logout(): void {
  localStorage.removeItem("access_token")
  window.location.href = "/login"
}

export function isLoggedIn(): boolean {
  return !!localStorage.getItem("access_token")
}
