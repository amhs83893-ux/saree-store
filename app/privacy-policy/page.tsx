import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#1f2937]">
      <div className="bg-[#2b1d16] text-[#ede3d8] border-b border-[#4a3429]">
        <div className="max-w-4xl mx-auto px-4 py-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#cbb8a6]">Shri Sharda Saree</p>
            <h1 className="text-2xl font-bold text-white mt-1">Privacy Policy</h1>
          </div>
          <Link href="/" className="px-4 py-2 rounded-md bg-[#f5e6d3] text-[#2b1d16] text-sm font-semibold">
            Back to Store
          </Link>
        </div>
      </div>

      <section className="max-w-4xl mx-auto px-4 py-10 space-y-6">
        <div className="rounded-xl bg-[#3d291f] text-[#ede3d8] p-6 border border-[#5a3f32] space-y-3">
          <h2 className="text-lg font-semibold text-white">Customer Information</h2>
          <p className="text-sm text-[#e6d7c8]">
            We only collect details needed to process saree orders, GST/wholesale quotes, and delivery support.
          </p>
          <ul className="list-disc pl-5 text-sm text-[#cbb8a6] space-y-1.5">
            <li>Payments are processed securely via Razorpay; we do not store card PINs or UPI credentials.</li>
            <li>Contact details are used solely for order updates and customer support.</li>
            <li>For data removal or queries, email shrishardasareefizr@gmail.com.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
