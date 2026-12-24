"use client";

import React, { useMemo, useState } from "react";

const WHATSAPP_NUMBER = "919236760668";

interface SareeVariant {
  sku: string;
  color: string;
  swatchHex: string;
  price: number;
  weightKg: number;
  imageUrl: string;
  stock: number;
}

interface SareeParent {
  parentId: string;
  title: string;
  fabric: string;
  hsn: string;
  variants: SareeVariant[];
}

interface ServiceabilityState {
  checked: boolean;
  available: boolean;
  courierName?: string;
  rate?: number;
  etd?: string;
  error?: string;
}

const INITIAL_SAREES: SareeParent[] = [
  {
    parentId: "SSS-1261",
    title: "Khairabad Powerloom Zari Border Saree",
    fabric: "Cotton Blend Powerloom",
    hsn: "5407",
    variants: [
      {
        sku: "SSS-1261-LAV",
        color: "Lavender & Teal",
        swatchHex: "#9b8bc4",
        price: 1299,
        weightKg: 0.72,
        imageUrl: "/images/sarees/saree-lavender-teal.jpg",
        stock: 25,
      },
      {
        sku: "SSS-1261-ROS",
        color: "Rose Pink & Teal",
        swatchHex: "#c98ca7",
        price: 1299,
        weightKg: 0.72,
        imageUrl: "/images/sarees/saree-rose-teal.jpg",
        stock: 18,
      },
      {
        sku: "SSS-1261-DRP",
        color: "Dusty Rose & Purple",
        swatchHex: "#b87a8d",
        price: 1299,
        weightKg: 0.72,
        imageUrl: "/images/sarees/saree-dusty-rose-purple.jpg",
        stock: 14,
      },
      {
        sku: "SSS-1261-PIS",
        color: "Pistachio Green & Purple",
        swatchHex: "#8fb86e",
        price: 1299,
        weightKg: 0.72,
        imageUrl: "/images/sarees/saree-pista-purple.jpg",
        stock: 22,
      },
      {
        sku: "SSS-1261-BLU",
        color: "Royal Blue & Purple",
        swatchHex: "#1d6ec2",
        price: 1299,
        weightKg: 0.72,
        imageUrl: "/images/sarees/saree-royal-blue-purple.jpg",
        stock: 16,
      },
      {
        sku: "SSS-1261-MUS",
        color: "Mustard & Purple",
        swatchHex: "#cf8d3a",
        price: 1299,
        weightKg: 0.72,
        imageUrl: "/images/sarees/saree-mustard-purple.jpg",
        stock: 20,
      },
    ],
  },
];

export default function SareeStorePage() {
  const [catalog] = useState<SareeParent[]>(INITIAL_SAREES);
  const [search, setSearch] = useState("");
  const [selectedSkuByParent, setSelectedSkuByParent] = useState<Record<string, string>>({
    "SSS-1261": "SSS-1261-LAV",
  });
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const [pincode, setPincode] = useState("");
  const [serviceability, setServiceability] = useState<Record<string, ServiceabilityState>>({});
  const [bookingSku, setBookingSku] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
  });

  const filteredCatalog = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return catalog;
    return catalog.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.parentId.toLowerCase().includes(q) ||
        p.variants.some(
          (v) => v.sku.toLowerCase().includes(q) || v.color.toLowerCase().includes(q)
        )
    );
  }, [catalog, search]);

  function getActiveVariant(parent: SareeParent): SareeVariant {
    const chosenSku = selectedSkuByParent[parent.parentId];
    return parent.variants.find((v) => v.sku === chosenSku) || parent.variants[0];
  }

  async function checkPincode(parent: SareeParent, variant: SareeVariant) {
    if (!/^\d{6}$/.test(pincode)) {
      setServiceability((prev) => ({
        ...prev,
        [parent.parentId]: { checked: true, available: false, error: "6 अंकों का पिनकोड डालें" },
      }));
      return;
    }

    try {
      const res = await fetch(
        `/api/shipping?pincode=${encodeURIComponent(pincode)}&weight=${variant.weightKg}&cod=0`
      );
      const data = await res.json();
      const couriers = data?.data?.available_courier_companies || [];

      if (res.ok && couriers.length > 0) {
        const cheapest = [...couriers].sort(
          (a, b) => Number(a.rate ?? a.freight_charge ?? 999) - Number(b.rate ?? b.freight_charge ?? 999)
        )[0];

        setServiceability((prev) => ({
          ...prev,
          [parent.parentId]: {
            checked: true,
            available: true,
            courierName: cheapest.courier_name,
            rate: Number(cheapest.rate ?? cheapest.freight_charge ?? 0),
            etd: cheapest.etd,
          },
        }));
      } else {
        setServiceability((prev) => ({
          ...prev,
          [parent.parentId]: {
            checked: true,
            available: false,
            error: "इस पिनकोड पर कूरियर उपलब्ध नहीं है",
          },
        }));
      }
    } catch {
      setServiceability((prev) => ({
        ...prev,
        [parent.parentId]: { checked: true, available: false, error: "पिनकोड जाँच में त्रुटि" },
      }));
    }
  }

  function buildWhatsAppUrl(parent: SareeParent, variant: SareeVariant) {
    const text = [
      "नमस्ते श्री शारदा साड़ी,",
      `डिज़ाइन: ${parent.title}`,
      `SKU: ${variant.sku}`,
      `रंग: ${variant.color}`,
      `मूल्य: ₹${variant.price}`,
      pincode ? `डिलीवरी पिनकोड: ${pincode}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  async function createShiprocketOrder(parent: SareeParent, variant: SareeVariant) {
    if (!customer.name || !/^\d{10}$/.test(customer.phone) || !customer.address || !/^\d{6}$/.test(pincode)) {
      setStatusMessage("कृपया ग्राहक का नाम, 10 अंकों का फ़ोन, पूरा पता और 6 अंकों का पिनकोड भरें।");
      return;
    }

    setBookingSku(variant.sku);
    setStatusMessage(null);

    try {
      const orderId = `SSS-${Date.now()}`;
      const payload = {
        order_id: orderId,
        order_date: new Date().toISOString().slice(0, 16).replace("T", " "),
        pickup_location: "work",
        billing_customer_name: customer.name,
        billing_last_name: "",
        billing_address: customer.address,
        billing_city: customer.city || "Mau",
        billing_pincode: pincode,
        billing_state: customer.state || "Uttar Pradesh",
        billing_country: "India",
        billing_email: "orders@shrishardasaree.com",
        billing_phone: customer.phone,
        shipping_is_billing: true,
        order_items: [
          {
            name: `${parent.title} (${variant.color})`,
            sku: variant.sku,
            units: 1,
            selling_price: variant.price,
          },
        ],
        payment_method: "Prepaid",
        sub_total: variant.price,
        length: 35,
        breadth: 28,
        height: 5,
        weight: variant.weightKg,
      };

      const res = await fetch("/api/shipping", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok && data?.order_id) {
        setStatusMessage(`Shiprocket ऑर्डर बन गया: #${data.order_id} (SKU: ${variant.sku})`);
      } else {
        setStatusMessage(`ऑर्डर त्रुटि: ${data?.message || data?.error || "क्रिएट नहीं हो सका"}`);
      }
    } catch {
      setStatusMessage("Shiprocket API से संपर्क नहीं हो सका।");
    } finally {
      setBookingSku(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f4ef] text-[#1f1c18] px-4 py-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e2dbd0] pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#7a6f62]">
              Khairabad Bazar, Mau • 276403
            </p>
            <h1 className="text-3xl font-serif tracking-tight mt-1">Shri Sharda Saree</h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              placeholder="SKU या रंग खोजें (जैसे SSS-1261)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white border border-[#d8cfc2] rounded-md px-3.5 py-2 text-sm w-64"
            />
            <input
              type="text"
              maxLength={6}
              placeholder="Delivery Pincode"
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
              className="bg-white border border-[#d8cfc2] rounded-md px-3.5 py-2 text-sm w-40"
            />
          </div>
        </header>

        {statusMessage && (
          <div className="bg-white border border-[#c9b99f] rounded-md px-4 py-3 text-sm">
            {statusMessage}
          </div>
        )}

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredCatalog.map((parent) => {
              const active = getActiveVariant(parent);
              const svc = serviceability[parent.parentId];
              const isBroken = brokenImages[active.sku];

              return (
                <article
                  key={parent.parentId}
                  className="bg-white border border-[#e5ddd2] rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[3/4] bg-[#ece7df] overflow-hidden flex items-center justify-center">
                    {!isBroken ? (
                      <img
                        src={active.imageUrl}
                        alt={`${parent.title} - ${active.color}`}
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [active.sku]: true }))
                        }
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="p-6 text-center space-y-2">
                        <span
                          className="inline-block w-10 h-10 rounded-full border border-[#cbbda8]"
                          style={{ backgroundColor: active.swatchHex }}
                        />
                        <p className="text-sm font-medium text-[#2d2721]">{active.color}</p>
                        <p className="text-xs text-[#7a6f62]">
                          Image pending: {active.imageUrl}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-[#7a6f62]">
                        <span>SKU: {active.sku}</span>
                        <span>GST 5% (HSN {parent.hsn})</span>
                      </div>
                      <h2 className="text-lg font-medium">{parent.title}</h2>
                      <p className="text-sm text-[#5b5349]">
                        {active.color} • ₹{active.price.toLocaleString("en-IN")}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {parent.variants.map((v) => {
                          const isSelected = v.sku === active.sku;
                          return (
                            <button
                              key={v.sku}
                              type="button"
                              onClick={() =>
                                setSelectedSkuByParent((prev) => ({
                                  ...prev,
                                  [parent.parentId]: v.sku,
                                }))
                              }
                              title={`${v.color} (${v.sku})`}
                              className={`h-7 w-7 rounded-full border transition ${
                                isSelected ? "ring-2 ring-[#1f1c18] ring-offset-2" : "border-[#cfc6b8]"
                              }`}
                              style={{ backgroundColor: v.swatchHex }}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-2 border-t border-[#efeae2]">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => checkPincode(parent, active)}
                          className="flex-1 border border-[#1f1c18] text-[#1f1c18] rounded-md py-2 text-xs font-medium hover:bg-[#1f1c18] hover:text-white transition"
                        >
                          Check Pincode
                        </button>
                        <a
                          href={buildWhatsAppUrl(parent, active)}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 bg-[#1f1c18] text-white rounded-md py-2 text-xs font-medium text-center hover:opacity-90 transition"
                        >
                          WhatsApp Order
                        </a>
                      </div>

                      <button
                        type="button"
                        disabled={bookingSku === active.sku}
                        onClick={() => createShiprocketOrder(parent, active)}
                        className="w-full bg-[#6d583c] text-white rounded-md py-2 text-xs font-medium disabled:opacity-50"
                      >
                        {bookingSku === active.sku ? "Booking..." : "Book via Shiprocket"}
                      </button>

                      {svc?.checked && (
                        <p className="text-xs text-[#4b453d]">
                          {svc.available
                            ? `उपलब्ध: ${svc.courierName} • ₹${svc.rate} • ETD ${svc.etd}`
                            : svc.error}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="bg-white border border-[#e5ddd2] rounded-xl p-6 h-fit space-y-4">
            <h3 className="text-lg font-medium">Dispatch Details</h3>
            <p className="text-xs text-[#6f665b]">
              Shiprocket API ऑर्डर बनाने के लिए ग्राहक का विवरण भरें।
            </p>
            <input
              type="text"
              placeholder="ग्राहक का नाम"
              value={customer.name}
              onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
              className="w-full border border-[#d8cfc2] rounded-md px-3 py-2 text-sm"
            />
            <input
              type="tel"
              maxLength={10}
              placeholder="10 अंकों का मोबाइल नंबर"
              value={customer.phone}
              onChange={(e) =>
                setCustomer({ ...customer, phone: e.target.value.replace(/\D/g, "") })
              }
              className="w-full border border-[#d8cfc2] rounded-md px-3 py-2 text-sm"
            />
            <textarea
              rows={3}
              placeholder="पूरा डिलीवरी पता"
              value={customer.address}
              onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
              className="w-full border border-[#d8cfc2] rounded-md px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="शहर"
                value={customer.city}
                onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                className="border border-[#d8cfc2] rounded-md px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="राज्य"
                value={customer.state}
                onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                className="border border-[#d8cfc2] rounded-md px-3 py-2 text-sm"
              />
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
