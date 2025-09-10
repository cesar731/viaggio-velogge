// frontend/contexts/auth-context.tsx
"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { API_BASE_URL } from "@/lib/constants"

interface UserSession {
  user_id: number
  email: string
  role: string
}

interface AuthContextType {
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  user: UserSession | null
  isAuthenticated: boolean
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("token")
    const session = localStorage.getItem("session")
    if (token && session) {
      try {
        const parsedSession = JSON.parse(session)
        setUser(parsedSession)
        setIsAuthenticated(true)
      } catch (e) {
        console.error("Sesión corrupta")
        logout()
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        console.error("Login failed:", errorData)
        return false
      }

      const data = await response.json()

      localStorage.setItem("token", data.token)
      localStorage.setItem("session", JSON.stringify(data.session))

      setUser(data.session)
      setIsAuthenticated(true)

      return true
    } catch (error) {
      console.error("Network error:", error)
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("session")
    setUser(null)
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ login, logout, user, isAuthenticated, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used within AuthProvider")
  return context
}