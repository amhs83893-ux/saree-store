import Link from "next/link";

export default function ShippingPolicyPage() {
  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#1f2937]">
      <div className="bg-[#2b1d16] text-[#ede3d8] border-b border-[#4a3429]">
        <div className="max-w-4xl mx-auto px-4 py-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#cbb8a6]">Shri Sharda Saree</p>
            <h1 className="text-2xl font-bold text-white mt-1">Shipping Policy</h1>
          </div>
          <Link href="/" className="px-4 py-2 rounded-md bg-[#f5e6d3] text-[#2b1d16] text-sm font-semibold">
            Back to Store
          </Link>
        </div>
      </div>

      <section className="max-w-4xl mx-auto px-4 py-10 space-y-6">
        <div className="rounded-xl bg-[#3d291f] text-[#ede3d8] p-6 border border-[#5a3f32] space-y-3">
          <h2 className="text-lg font-semibold text-white">Dispatch &amp; Delivery</h2>
          <p className="text-sm text-[#e6d7c8]">
            Orders are packed and dispatched from Khairabad Bazar, Mohamdabad Gohna, Mau, Uttar Pradesh.
          </p>
          <ul className="list-disc pl-5 text-sm text-[#cbb8a6] space-y-1.5">
            <li>Retail ₹699 orders are typically dispatched within 1–2 working days.</li>
            <li>Wholesale / B2B lots are coordinated via WhatsApp (+91 92367 60668) for courier or transport booking.</li>
            <li>Tracking details are shared once the parcel is handed over to the courier partner.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
