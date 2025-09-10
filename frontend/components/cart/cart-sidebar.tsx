"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Plus, Minus, Trash2, CreditCard, X } from "lucide-react"
import { useCart } from "@/contexts/cart-context"

export function CartSidebar() {
  const { items, itemCount, totalAmount, updateQuantity, removeItem, isLoading } = useCart()
  const [open, setOpen] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const handleQuantityChange = async (accessoryId: number, newQuantity: number) => {
    await updateQuantity(accessoryId, newQuantity)
  }

  const handleRemoveItem = async (accessoryId: number) => {
    await removeItem(accessoryId)
  }

  return (
    <>
      <Button variant="outline" size="icon" className="relative bg-transparent" onClick={() => setOpen(true)}>
        <ShoppingCart className="w-4 h-4" />
        {itemCount > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
          >
            {itemCount}
          </Badge>
        )}
      </Button>

      {open && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setOpen(false)} />

          {/* Sidebar */}
          <div className="fixed right-0 top-0 h-full w-full sm:max-w-lg bg-background border-l shadow-lg z-50 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                <h2 className="text-lg font-semibold">Carrito de Compras</h2>
                {itemCount > 0 && (
                  <Badge variant="secondary">
                    {itemCount} producto{itemCount !== 1 ? "s" : ""}
                  </Badge>
                )}
              </div>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Content */}
            <div className="flex-1 p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingCart className="w-16 h-16 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold text-muted-foreground mb-2">Tu carrito está vacío</h3>
                  <p className="text-muted-foreground mb-4">Agrega algunos accesorios para comenzar</p>
                  <Button asChild onClick={() => setOpen(false)}>
                    <Link href="/accessories">Explorar Accesorios</Link>
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col h-full">
                  <div className="flex-1 overflow-y-auto">
                    <div className="space-y-4 py-4">
                      {items.map((item) => (
                        <div key={item.accesorio_id} className="flex gap-3">
                          <div className="relative w-16 h-16 rounded-md overflow-hidden bg-muted">
                            <Image
                              src={item.imagen_url || "/placeholder.svg?height=64&width=64&query=accessory"}
                              alt={item.nombre}
                              fill
                              className="object-cover"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm line-clamp-2 mb-1">{item.nombre}</h4>
                            {item.codigo_sku && (
                              <p className="text-xs text-muted-foreground mb-2">SKU: {item.codigo_sku}</p>
                            )}

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-6 w-6 bg-transparent"
                                  onClick={() => handleQuantityChange(item.accesorio_id, item.cantidad - 1)}
                                  disabled={isLoading}
                                >
                                  <Minus className="w-3 h-3" />
                                </Button>
                                <span className="w-8 text-center text-sm font-medium">{item.cantidad}</span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-6 w-6 bg-transparent"
                                  onClick={() => handleQuantityChange(item.accesorio_id, item.cantidad + 1)}
                                  disabled={isLoading}
                                >
                                  <Plus className="w-3 h-3" />
                                </Button>
                              </div>

                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 text-destructive hover:text-destructive"
                                onClick={() => handleRemoveItem(item.accesorio_id)}
                                disabled={isLoading}
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>

                            <div className="text-sm font-medium mt-1">
                              {formatPrice(item.precio_unitario * item.cantidad)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4 space-y-4">
                    <div className="flex items-center justify-between text-lg font-semibold">
                      <span>Total:</span>
                      <span className="text-primary">{formatPrice(totalAmount)}</span>
                    </div>

                    <div className="space-y-2">
                      <Button className="w-full" size="lg" asChild>
                        <Link href="/cart" onClick={() => setOpen(false)}>
                          <CreditCard className="w-4 h-4 mr-2" />
                          Proceder al Checkout
                        </Link>
                      </Button>
                      <Button variant="outline" className="w-full bg-transparent" asChild>
                        <Link href="/accessories" onClick={() => setOpen(false)}>
                          Seguir Comprando
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  )
}
