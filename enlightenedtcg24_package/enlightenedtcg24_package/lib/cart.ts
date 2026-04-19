
import { products } from "./products"

export type CartItem = {
  id: string
  name: string
  game: string
  price: number
  quantity: number
}

export type Cart = CartItem[]

export function addItemToCart(cart: Cart, id: string): Cart {
  const product = products.find(p => p.id === id)
  if (!product) return cart

  const existing = cart.find(item => item.id === id)
  if (existing) {
    return cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  }

  return [...cart, {
    id: product.id,
    name: product.name,
    game: product.game,
    price: product.price,
    quantity: 1,
  }]
}

export function removeItemFromCart(cart: Cart, id: string): Cart {
  const item = cart.find(i => i.id === id)
  if (!item) return cart

  if (item.quantity <= 1) {
    return cart.filter(i => i.id !== id)
  }

  return cart.map(item =>
    item.id === id
      ? { ...item, quantity: item.quantity - 1 }
      : item
  )
}

export function getCartTotal(cart: Cart): number {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
}
