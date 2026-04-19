
import productsRaw from "./enlightenedtcg24_sample_products.json"

const products = productsRaw.map((p: any) => ({
  ...p,
  price: parseFloat(p.price.replace("$", "")),
  quantity: parseInt(p.quantity),
}))

export function getProducts(filter?: { game?: string; type?: string; condition?: string }) {
  let result = products
  if (filter?.game) result = result.filter(p => p.game.toLowerCase() === filter.game.toLowerCase())
  if (filter?.type) result = result.filter(p => p.type === filter.type)
  if (filter?.condition) result = result.filter(p => p.condition === filter.condition)
  return result
}

export function getProduct(id: string) {
  return products.find(p => p.id === id)
}
