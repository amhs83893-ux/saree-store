 "use client";

import React, { useState } from "react";

const WHATSAPP_NUMBER = "919236760688"; // अपना 10 अंकों का WhatsApp नंबर (91 के साथ) डालें
const PRICE_PER_SAREE = 699;

type SareeItem = {
  id: string;
  category: "Powerloom" | "Kashmiri Linen" | "Banarasi Silk" | "Cotton Silk";
  badge: string;
  title: string;
  price: number;
  fabric: string;
  borderInfo: string;
  note: string;
  image: string;
};

const collections: SareeItem[] = [
  {
    id: "powerloom-saree",
    category: "Powerloom",
    badge: "पावरलूम",
    title: "पावरलूम साड़ी (Powerloom Saree)",
    price: PRICE_PER_SAREE,
    fabric: "टिकाऊ पावरलूम बुनाई",
    borderInfo: "स्पष्ट बॉर्डर व संतुलित पल्लू पैटर्न",
    note: "दैनिक उपयोग और थोक/खुदरा दोनों के लिए उपयुक्त",
    image: "/images/powerloom-saree.jpg",
  },
  {
    id: "kashmiri-linen-saree",
    category: "Kashmiri Linen",
    badge: "कश्मीरी लिनेन",
    title: "कश्मीरी लिनेन साड़ी (Kashmiri Linen Saree)",
    price: PRICE_PER_SAREE,
    fabric: "हल्का व आरामदायक लिनेन टेक्सचर",
    borderInfo: "साफ़ बॉर्डर और पारंपरिक पल्लू धारियाँ",
    note: "हर मौसम में पहनने के लिए मुलायम और आकर्षक",
    image: "/images/kashmiri-linen-saree.jpg",
  },
  {
    id: "banarasi-silk-saree",
    category: "Banarasi Silk",
    badge: "बनारसी सिल्क",
    title: "बनारसी सिल्क साड़ी (Banarasi Silk Saree)",
    price: PRICE_PER_SAREE,
    fabric: "समृद्ध बनारसी सिल्क बुनाई",
    borderInfo: "पारंपरिक बॉर्डर और आकर्षक पल्लू डिज़ाइन",
    note: "त्योहार, समारोह और खास मौकों के लिए शानदार विकल्प",
    image: "/images/banarasi-silk-saree.jpg",
  },
  {
    id: "cotton-silk-saree",
    category: "Cotton Silk",
    badge: "कॉटन सिल्क",
    title: "कॉटन सिल्क साड़ी (Cotton Silk Saree)",
    price: PRICE_PER_SAREE,
    fabric: "मुलायम कॉटन सिल्क मिश्रित बुनाई",
    borderInfo: "साफ़ बॉर्डर और संतुलित पल्लू फिनिश",
    note: "आसान ड्रेप, हल्की चमक और रोज़मर्रा के लिए भरोसेमंद",
    image: "/images/cotton-silk-saree.jpg",
  },
];

const filterOptions: Array<"All" | SareeItem["category"]> = [
  "All",
  "Powerloom",
  "Kashmiri Linen",
  "Banarasi Silk",
  "Cotton Silk",
];

const filterLabels: Record<"All" | SareeItem["category"], string> = {
  All: "सभी साड़ियाँ",
  Powerloom: "पावरलूम साड़ी",
  "Kashmiri Linen": "कश्मीरी लिनेन",
  "Banarasi Silk": "बनारसी सिल्क",
  "Cotton Silk": "कॉटन सिल्क साड़ी",
};

function getWhatsAppLink(itemTitle: string, price?: number) {
  const message =
    price !== undefined
      ? "नमस्ते श्री शारदा साड़ी, मुझे " +
        itemTitle +
        " (दाम: ₹" +
        price +
        ") के बारे में जानकारी और उपलब्धता जाननी है।"
      : "नमस्ते श्री शारदा साड़ी, मुझे " +
        itemTitle +
        " के बारे में जानकारी और उपलब्धता जाननी है।";
  return (
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message)
  );
}

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | SareeItem["category"]>("All");

  const visibleItems =
    selectedCategory === "All"
      ? collections
      : collections.filter((item) => item.category === selectedCategory);

  const generalWhatsAppLink = getWhatsAppLink("साड़ी कलेक्शन");

  return (
    <main className="min-h-screen bg-[#faf7f2] text-[#231914]">
      {/* Top Announcement Bar */}
      <div className="bg-[#231914] px-4 py-2 text-center text-xs font-medium tracking-wide text-[#f7efe4]">
        श्री शारदा साड़ी • हर साड़ी ₹{PRICE_PER_SAREE} • सीधे WhatsApp पर आसान पूछताछ व ऑर्डर
      </div>

      {/* Top Header */}
      <header className="sticky top-0 z-20 border-b border-[#e6ddd0] bg-[#fffdf9]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a4b26]">
              shrishardasaree.com
            </p>
            <h1 className="text-xl font-bold tracking-tight text-[#231914] sm:text-2xl">
              Shri Sharda Saree
            </h1>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#4a3b33] md:flex">
            <a href="#collections" className="transition hover:text-[#8a4b26]">
              कलेक्शन
            </a>
            <a href="#highlights" className="transition hover:text-[#8a4b26]">
              विशेषताएँ
            </a>
            <a href="#footer-info" className="transition hover:text-[#8a4b26]">
              संपर्क
            </a>
          </nav>

          <a
            href={generalWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#1f7a4c] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#175e3a]"
          >
            WhatsApp पर संपर्क करें
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 sm:pt-14 sm:pb-10">
        <div className="rounded-2xl border border-[#e6ddd0] bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-block rounded-full bg-[#f6ece3] px-3.5 py-1 text-xs font-semibold text-[#8a4b26]">
              श्री शारदा साड़ी • आधिकारिक कलेक्शन
            </span>
            <span className="rounded-full border border-[#e6ddd0] bg-[#faf7f2] px-3.5 py-1 text-xs font-bold text-[#231914]">
              विशेष रेट: ₹{PRICE_PER_SAREE} प्रति साड़ी
            </span>
          </div>

          <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-[#231914] sm:text-4xl">
            असली बुनाई, सही रंग और भरोसेमंद साड़ी कलेक्शन
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#57473e]">
            यहाँ आपको हमारी चुनिंदा साड़ियों की श्रेणियाँ मिलेंगी—पावरलूम साड़ी, कश्मीरी लिनेन साड़ी,
            बनारसी सिल्क साड़ी और कॉटन सिल्क साड़ी। हर साड़ी का रेट ₹{PRICE_PER_SAREE} है और
            उपलब्धता व रंग की जानकारी के लिए सीधे WhatsApp पर संदेश भेजें।
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#collections"
              className="rounded-lg bg-[#8a4b26] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#6e3a1c]"
            >
              कलेक्शन देखें
            </a>
            <a
              href={generalWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[#d6c7b5] bg-[#fffdf9] px-5 py-3 text-sm font-semibold text-[#231914] transition hover:bg-[#f5eee6]"
            >
              WhatsApp से पूछें
            </a>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section id="collections" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#e6ddd0] pb-5 lg:flex-row lg:items-end">
          <div>
            <h3 className="text-2xl font-bold text-[#231914]">प्रमुख साड़ी कलेक्शन</h3>
            <p className="mt-1 text-sm text-[#57473e]">
              फ़ोटो, बॉर्डर और पल्लू का विवरण असल साड़ी के अनुसार ही रखा गया है।
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => {
              const active = selectedCategory === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedCategory(option)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#231914] text-white"
                      : "border border-[#dfd3c3] bg-white text-[#4a3b33] hover:bg-[#f5eee6]"
                  }`}
                >
                  {filterLabels[option]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#e6ddd0] bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f3ede4]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#231914] shadow-sm">
                    {item.badge}
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-md bg-[#231914]/90 px-2.5 py-1 text-xs font-bold text-white">
                    ₹{item.price}
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-base font-bold leading-snug text-[#231914]">
                      {item.title}
                    </h4>
                    <span className="shrink-0 text-base font-bold text-[#8a4b26]">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-[#4a3b33]">
                    <strong className="font-semibold">कपड़ा/बुनाई:</strong> {item.fabric}
                  </p>
                  <p className="mt-1 text-sm text-[#4a3b33]">
                    <strong className="font-semibold">बॉर्डर व पल्लू:</strong> {item.borderInfo}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#6b594f]">{item.note}</p>
                </div>
              </div>

              <div className="border-t border-[#efe7dc] bg-[#fffdf9] p-4">
                <a
                  href={getWhatsAppLink(item.title, item.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-lg bg-[#1f7a4c] px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#175e3a]"
                >
                  WhatsApp पर पूछताछ करें • ₹{item.price}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Store Highlights Section */}
      <section id="highlights" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#e6ddd0] bg-white p-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm font-bold text-[#231914]">स्पष्ट व पारदर्शी रेट</p>
            <p className="mt-1 text-xs leading-relaxed text-[#57473e]">
              कलेक्शन की हर साड़ी ₹{PRICE_PER_SAREE} के स्पष्ट दाम पर उपलब्ध।
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-[#231914]">सही बॉर्डर व पल्लू विवरण</p>
            <p className="mt-1 text-xs leading-relaxed text-[#57473e]">
              बुनाई, बॉर्डर और पल्लू की जानकारी बिना बढ़ा-चढ़ाए साफ लिखी गई है।
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-[#231914]">सीधा WhatsApp संपर्क</p>
            <p className="mt-1 text-xs leading-relaxed text-[#57473e]">
              पसंदीदा साड़ी चुनें और एक क्लिक में सीधे WhatsApp पर बात करें।
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-[#231914]">खुदरा व नियमित कलेक्शन</p>
            <p className="mt-1 text-xs leading-relaxed text-[#57473e]">
              रोज़मर्रा से लेकर खास अवसरों तक के लिए उपयोगी साड़ी विकल्प।
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer-info" className="border-t border-[#e6ddd0] bg-[#fffdf9]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 text-sm text-[#57473e] sm:grid-cols-3 sm:px-6">
          <div>
            <p className="text-base font-bold text-[#231914]">Shri Sharda Saree (श्री शारदा साड़ी)</p>
            <p className="mt-1.5 text-xs leading-relaxed">
              खैराबाद बाजार, मोहंदाबाद गोहना, मऊ
            </p>
            <p className="mt-1 text-xs text-[#736056]">
              वेबसाइट: shrishardasaree.com
            </p>
          </div>

          <div>
            <p className="font-semibold text-[#231914]">कलेक्शन श्रेणियाँ</p>
            <ul className="mt-2 space-y-1.5 text-xs">
              <li>पावरलूम साड़ी (Powerloom Saree) — ₹{PRICE_PER_SAREE}</li>
              <li>कश्मीरी लिनेन साड़ी (Kashmiri Linen Saree) — ₹{PRICE_PER_SAREE}</li>
              <li>बनारसी सिल्क साड़ी (Banarasi Silk Saree) — ₹{PRICE_PER_SAREE}</li>
              <li>कॉटन सिल्क साड़ी (Cotton Silk Saree) — ₹{PRICE_PER_SAREE}</li>
            </ul>
          </div>

          <div className="sm:text-right">
            <p className="font-semibold text-[#231914]">सीधी सहायता</p>
            <p className="mt-1.5 text-xs">रंग, स्टॉक या ऑर्डर के लिए संदेश भेजें।</p>
            <div className="mt-3 sm:flex sm:justify-end">
              <a
                href={generalWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-lg border border-[#1f7a4c] px-3.5 py-2 text-xs font-semibold text-[#1f7a4c] transition hover:bg-[#1f7a4c] hover:text-white"
              >
                WhatsApp पर चैट करें
              </a>
            </div>
            <p className="mt-4 text-xs text-[#736056]">
              © {new Date().getFullYear()} Shri Sharda Saree. सर्वाधिकार सुरक्षित।
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
