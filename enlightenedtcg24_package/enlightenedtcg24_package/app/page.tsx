import Link from 'next/link'

const categories = [
  { name: 'Pokemon', href: '/shop?game=pokemon' },
  { name: 'Yu-Gi-Oh!', href: '/shop?game=yugioh' },
  { name: 'One Piece', href: '/shop?game=one-piece' },
  { name: 'Digimon', href: '/shop?game=digimon' },
  { name: 'Gundam', href: '/shop?game=gundam' },
]

const featured = [
  { name: 'Alt-Art Spotlight', game: 'Pokemon', price: '$39.99', tag: 'Near Mint' },
  { name: 'Meta Staple', game: 'Yu-Gi-Oh!', price: '$24.99', tag: 'Rare' },
  { name: 'Leader Card', game: 'One Piece', price: '$18.00', tag: 'Trending' },
  { name: 'Sealed Booster Box', game: 'Gundam', price: '$89.99', tag: 'New Drop' },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="inline-flex rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-200">
              Premium TCG marketplace
            </p>
            <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl">
              enlightenedtcg24
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              A modern, collector-first storefront for Pokemon, Yu-Gi-Oh!, One Piece, Digimon, and Gundam.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="rounded-xl bg-violet-500 px-5 py-3 font-semibold text-white transition hover:bg-violet-400">
                Shop now
              </Link>
              <Link href="/categories" className="rounded-xl border border-white/10 px-5 py-3 font-semibold text-white transition hover:border-violet-400/60 hover:bg-white/5">
                Browse categories
              </Link>
            </div>
          </div>
          <div className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-violet-950/40">
            <div className="rounded-2xl bg-gradient-to-br from-violet-500/20 to-emerald-400/10 p-6">
              <h2 className="text-2xl font-semibold">Featured drops</h2>
              <p className="mt-2 text-slate-300">Clean cards, fast search, and a premium buying experience.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {categories.map((c) => (
                <Link key={c.name} href={c.href} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 transition hover:border-emerald-400/40 hover:bg-slate-900">
                  <p className="text-sm text-slate-400">Shop</p>
                  <p className="mt-1 text-lg font-semibold">{c.name}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold">Featured products</h2>
            <p className="mt-2 text-slate-400">Built for quick browsing and conversion.</p>
          </div>
          <Link href="/shop" className="text-sm font-semibold text-violet-300 hover:text-violet-200">View all</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((item) => (
            <Link key={item.name} href="/product/sample-item" className="group rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1 hover:border-violet-400/40">
              <div className="flex h-44 items-start justify-between rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 p-4">
                <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-slate-200">{item.tag}</span>
                <span className="text-sm text-slate-400">{item.game}</span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-slate-400">Collector favorite</p>
                </div>
                <p className="text-lg font-bold text-emerald-300">{item.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
