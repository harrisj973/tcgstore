
'use client'

import { type Cart } from "@/lib/cart"
import { useState, createContext, useContext } from "react"

type CartContextType = {
  cart: Cart
  updateCart: (next: Cart) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>([])

  const updateCart = (next: Cart) => {
    setCart(next)
  }

  return (
    <CartContext.Provider value={{ cart, updateCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return ctx
}
