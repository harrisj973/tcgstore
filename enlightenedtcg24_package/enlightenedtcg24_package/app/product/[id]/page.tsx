
import { getProduct, type Product } from "@/lib/products"
import { addItemToCart } from "@/lib/cart"
import { useCart } from "@/hooks/useCart"
import Link from "next/link"

export default function ProductPage({
  params
}: {
  params: { id: string }
}) {
  const product = getProduct(params.id)
  const { cart, updateCart } = useCart()

  if (!product) {
    return <main className="mx-auto max-w-7xl px-6 py-12 text-white">Product not found</main>
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12 text-white">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-800 to-slate-950 p-3">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-sm text-slate-200">
                {product.condition}
              </span>
            </div>
          </div>
          <div className="mt-4 flex justify-center gap-2">
            {[1,2,3,4].map(i => (
              <img
                key={i}
                src={product.image}
                alt={`${product.name} alt ${i}`}
                className="h-16 w-12 rounded-lg border border-white/10"
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm text-slate-400">{product.game} • {product.rarity}</p>
          <h1 className="mt-1 text-4xl font-bold">{product.name}</h1>
          <p className="mt-4 text-slate-300">
            {product.description}
          </p>

          <div className="mt-6 flex items-center gap-4">
            <p className="text-3xl font-bold text-emerald-300">{product.price}</p>
            <div className="flex gap-2 text-sm">
              <span className="rounded-full border border-white/10 px-3 py-1">{product.condition}</span>
              <span className="rounded-full border border-white/10 px-3 py-1">{product.rarity}</span>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              onClick={() => updateCart(addItemToCart(cart, product.id))}
              className="rounded-xl bg-violet-500 px-5 py-3 font-semibold text-white transition hover:bg-violet-400"
            >
              Add to cart
            </button>
            <Link href="/shop" className="rounded-xl border border-white/10 px-5 py-3 font-semibold text-white transition hover:border-violet-400/60 hover:bg-white/5">
              Back to shop
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
