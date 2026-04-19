export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12 text-white">
      <h1 className="text-4xl font-bold">Checkout</h1>
      <div className="mt-6 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-2">
        <input className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3" placeholder="Email" />
        <input className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3" placeholder="Shipping address" />
        <input className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3" placeholder="City" />
        <input className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3" placeholder="ZIP" />
        <button className="md:col-span-2 rounded-xl bg-emerald-400 px-5 py-3 font-semibold text-slate-950">Place order</button>
      </div>
    </main>
  )
}
