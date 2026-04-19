import Link from 'next/link'

export default function CartPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12 text-white">
      <h1 className="text-4xl font-bold">Your cart</h1>
      <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="flex items-center justify-between py-4 border-b border-white/10"><span>Pokemon Alt-Art</span><span>$39.99</span></div>
        <div className="flex items-center justify-between py-4 border-b border-white/10"><span>One Piece Leader</span><span>$18.00</span></div>
        <div className="mt-6 flex items-center justify-between text-lg font-semibold"><span>Total</span><span>$57.99</span></div>
        <div className="mt-6 flex gap-3"><Link href="/checkout" className="rounded-xl bg-violet-500 px-5 py-3 font-semibold">Checkout</Link><Link href="/shop" className="rounded-xl border border-white/10 px-5 py-3 font-semibold">Continue shopping</Link></div>
      </div>
    </main>
  )
}
