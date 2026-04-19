
import { getProducts } from "@/lib/products"
import Link from "next/link"

export default function ShopPage({ searchParams }: { searchParams: { game?: string } }) {
  const products = getProducts({ game: searchParams.game })
  return (
    <main className="mx-auto max-w-7xl px-6 py-12 text-white">
      <h1 className="text-4xl font-bold">Shop ({products.length} items)</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {products.slice(0, 12).map((p) => (
          <Link key={p.id} href={\`/product/\${p.id}\`} className="group rounded-3xl border border-white/10 bg-white/5 p-4 hover:-translate-y-1">
            <div className="h-40 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900" />
            <p className="mt-3 text-sm text-slate-400">{p.game}</p>
            <div className="mt-1 flex items-center justify-between">
              <p className="font-semibold">{p.name}</p>
              <p className="text-lg font-bold text-emerald-300">{p.price}</p>
            </div>
            <p className="mt-2 text-xs text-slate-500">{p.condition} • {p.rarity}</p>
          </Link>
        ))}
      </div>
    </main>
  )
}
