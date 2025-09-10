"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { useAuth } from "./auth-context"

interface CartItem {
  item_id?: number
  accesorio_id: number
  nombre: string
  descripcion?: string
  imagen_url?: string
  codigo_sku?: string
  cantidad: number
  precio_unitario: number
}

interface CartContextType {
  items: CartItem[]
  itemCount: number
  totalAmount: number
  isLoading: boolean
  addItem: (accessoryId: number, quantity?: number) => Promise<boolean>
  updateQuantity: (accessoryId: number, quantity: number) => Promise<boolean>
  removeItem: (accessoryId: number) => Promise<boolean>
  clearCart: () => Promise<boolean>
  refreshCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const { user } = useAuth()

  // Calculate derived values
  const itemCount = items.reduce((sum, item) => sum + item.cantidad, 0)
  const totalAmount = items.reduce((sum, item) => sum + item.cantidad * item.precio_unitario, 0)

  // Get session ID for guest users
  const getSessionId = () => {
    let sessionId = localStorage.getItem("cart_session_id")
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem("cart_session_id", sessionId)
    }
    return sessionId
  }

  // Refresh cart from server
  const refreshCart = async () => {
    try {
      setIsLoading(true)
      const sessionId = user ? undefined : getSessionId()

      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(user && { Authorization: `Bearer ${localStorage.getItem("auth_token")}` }),
        },
        body: JSON.stringify({
          action: "get",
          sessionId,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setItems(data.items || [])
      }
    } catch (error) {
      console.error("Error refreshing cart:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Add item to cart
  const addItem = async (accessoryId: number, quantity = 1): Promise<boolean> => {
    try {
      setIsLoading(true)
      const sessionId = user ? undefined : getSessionId()

      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(user && { Authorization: `Bearer ${localStorage.getItem("auth_token")}` }),
        },
        body: JSON.stringify({
          action: "add",
          accessoryId,
          quantity,
          sessionId,
        }),
      })

      if (response.ok) {
        await refreshCart()
        return true
      }
      return false
    } catch (error) {
      console.error("Error adding item to cart:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  // Update item quantity
  const updateQuantity = async (accessoryId: number, quantity: number): Promise<boolean> => {
    try {
      setIsLoading(true)
      const sessionId = user ? undefined : getSessionId()

      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(user && { Authorization: `Bearer ${localStorage.getItem("auth_token")}` }),
        },
        body: JSON.stringify({
          action: "update",
          accessoryId,
          quantity,
          sessionId,
        }),
      })

      if (response.ok) {
        await refreshCart()
        return true
      }
      return false
    } catch (error) {
      console.error("Error updating cart item:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  // Remove item from cart
  const removeItem = async (accessoryId: number): Promise<boolean> => {
    try {
      setIsLoading(true)
      const sessionId = user ? undefined : getSessionId()

      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(user && { Authorization: `Bearer ${localStorage.getItem("auth_token")}` }),
        },
        body: JSON.stringify({
          action: "remove",
          accessoryId,
          sessionId,
        }),
      })

      if (response.ok) {
        await refreshCart()
        return true
      }
      return false
    } catch (error) {
      console.error("Error removing cart item:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  // Clear cart
  const clearCart = async (): Promise<boolean> => {
    try {
      setIsLoading(true)
      const sessionId = user ? undefined : getSessionId()

      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(user && { Authorization: `Bearer ${localStorage.getItem("auth_token")}` }),
        },
        body: JSON.stringify({
          action: "clear",
          sessionId,
        }),
      })

      if (response.ok) {
        setItems([])
        return true
      }
      return false
    } catch (error) {
      console.error("Error clearing cart:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  // Load cart on mount and user change
  useEffect(() => {
    refreshCart()
  }, [user])

  const value = {
    items,
    itemCount,
    totalAmount,
    isLoading,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    refreshCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
