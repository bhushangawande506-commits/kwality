import { useState, useEffect } from "react";
import { AppRoute } from "../router";
import { PRODUCTS, ProductItem, TESTIMONIALS } from "../data/kwalityData";
import { Reveal } from "../components/motion";
import { ArrowRightIcon } from "../components/Icons";

interface BrandKwalityPageProps {
  onNavigate: (route: AppRoute) => void;
}

type CategoryFilter = "all" | "retail" | "bulkpack" | "horeca" | "food";

export default function BrandKwalityPage({ onNavigate }: BrandKwalityPageProps) {
  const kwalityProducts = PRODUCTS.filter((p) => p.category !== "privatelabel");
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    if (selectedProduct) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProduct]);

  const filteredProducts =
    activeCategory === "all"
      ? kwalityProducts
      : kwalityProducts.filter((p) => p.category === activeCategory);

  const categories = [
    { key: "all" as CategoryFilter, label: "All Kwality Lines", count: kwalityProducts.length },
    {
      key: "retail" as CategoryFilter,
      label: "Retail Ice Cream",
      count: kwalityProducts.filter((p) => p.category === "retail").length,
    },
    {
      key: "bulkpack" as CategoryFilter,
      label: "Bulk Pack 4L",
      count: kwalityProducts.filter((p) => p.category === "bulkpack").length,
    },
    {
      key: "horeca" as CategoryFilter,
      label: "HoReCa Gourmet",
      count: kwalityProducts.filter((p) => p.category === "horeca").length,
    },
    {
      key: "food" as CategoryFilter,
      label: "Kwality Foods",
      count: kwalityProducts.filter((p) => p.category === "food").length,
    },
  ];

  const consumerQuotes = TESTIMONIALS.filter(
    (t) => t.name === "Ritu Chaturvedi" || t.name === "Akanksha Baswant"
  );

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      {/* Flagship Kwality Brand Hero */}
      <section
        style={{ backgroundColor: "#24235C", color: "#FFFFFF" }}
        className="py-14 md:py-20 px-4 sm:px-6 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300 mb-6">
              <button
                onClick={() => onNavigate("/")}
                className="bg-transparent border-0 p-0 text-slate-300 hover:text-[#D4BC8A] cursor-pointer"
              >
                Home
              </button>
              <span className="opacity-45">/</span>
              <button
                onClick={() => onNavigate("/brands")}
                className="bg-transparent border-0 p-0 text-slate-300 hover:text-[#D4BC8A] cursor-pointer"
              >
                Brands
              </button>
              <span className="opacity-45">/</span>
              <span className="text-[#D4BC8A] font-medium">Kwality</span>
            </nav>

            <div className="flex items-center gap-3 mb-5">
              <img
                src="/assets/kwality/company/Kwality Logo - White English-01.webp"
                alt="Kwality Official Brand Mark"
                width={640}
                height={452}
                fetchPriority="high"
                decoding="async"
                className="h-9 w-auto"
              />
              <span className="eyebrow-label-light">Flagship Brand · Since 1977</span>
            </div>

            <h1
              className="text-3xl sm:text-5xl font-bold text-white leading-[1.12] mb-4 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Kwality Ice Cream &amp; Heritage Indian Foods
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-7 max-w-2xl">
              The Gulf&apos;s very first locally manufactured ice cream brand (1977)
              and pioneer of Malai Pista Kulfi (1978) and fresh packaged paneer
              (1998)—serving Retail, Bulk 4L Catering, HoReCa Parlors, and Heritage
              Foods.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#kwality-catalog" className="btn-primary">
                <span>Browse Portfolio ({kwalityProducts.length})</span>
              </a>
              <button
                onClick={() => onNavigate("/contact/consumer-brand-collaboration")}
                className="py-3 px-6 rounded font-medium text-sm text-white bg-transparent border border-white/40 cursor-pointer hover:bg-white hover:text-[#24235C] transition-colors"
              >
                Wholesale &amp; Trade Enquiry
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center items-end gap-3">
            <img
              src="/assets/kwality/retail/JumboCone.webp"
              alt="Kwality Jumbo Cone"
              width={720}
              height={720}
              fetchPriority="high"
              decoding="async"
              className="w-28 sm:w-36 h-auto object-contain drop-shadow-2xl"
            />
            <img
              src="/assets/kwality/horeca/Pistachio.webp"
              alt="Kwality Pistachio Gourmet Tub"
              width={720}
              height={720}
              fetchPriority="high"
              decoding="async"
              className="w-44 sm:w-56 h-auto object-contain drop-shadow-2xl"
            />
            <img
              src="/assets/kwality/retail/RoyalKoolfiSunde.webp"
              alt="Kwality Royal Koolfi Sundae"
              width={720}
              height={720}
              fetchPriority="high"
              decoding="async"
              className="w-24 sm:w-32 h-auto object-contain drop-shadow-2xl hidden sm:block"
            />
          </div>
        </div>
      </section>

      {/* Sticky Category Filter Tabs */}
      <div
        id="kwality-catalog"
        className="bg-white border-b border-slate-200 sticky top-[64px] sm:top-[96px] z-40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className="bg-transparent border-0 cursor-pointer py-4 px-3.5 text-xs sm:text-sm whitespace-nowrap flex items-center gap-2 transition-colors"
                style={{
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? "#24235C" : "#64748B",
                  borderBottom: isActive
                    ? "2px solid #265CAA"
                    : "2px solid transparent",
                }}
              >
                <span>{cat.label}</span>
                <span className="text-[11px] text-slate-400">({cat.count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Info Strip */}
      <div className="bg-[#F8FAFC] py-3 px-4 sm:px-6 border-b border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2 text-xs text-slate-600">
          <div>
            Showing <strong className="text-[#24235C]">{filteredProducts.length}</strong>{" "}
            products in{" "}
            <strong className="text-[#24235C]">
              {categories.find((c) => c.key === activeCategory)?.label}
            </strong>
          </div>
          <div className="flex flex-wrap gap-4 text-slate-500">
            <span>100% Pure Cow&apos;s Milk</span>
            <span>·</span>
            <span>Export Standard Packaging</span>
            <span>·</span>
            <span>100% Halal</span>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section className="py-12 md:py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((p, idx) => (
            <Reveal key={p.id} direction="up" delay={Math.min((idx % 6) * 40, 200)}>
              <div className="card h-full flex flex-col justify-between">
                <div>
                  <div className="bg-[#F0F4FA] h-56 flex items-center justify-center p-6 border-b border-slate-100 relative overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.name}
                      width={360}
                      height={360}
                      loading="lazy"
                      decoding="async"
                      className="card-img-zoom max-h-44 max-w-full object-contain drop-shadow-md"
                    />
                    {p.packSize && (
                      <span className="absolute bottom-3 left-3 bg-[#24235C] text-white text-[11px] font-medium px-2.5 py-0.5 rounded">
                        {p.packSize}
                      </span>
                    )}
                    {p.subCategory && (
                      <span className="absolute top-3 right-3 text-[11px] font-semibold text-[#265CAA] bg-white px-2.5 py-0.5 rounded border border-slate-200">
                        {p.subCategory}
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <h3
                      className="text-xl font-bold text-[#24235C] mb-1 mt-0"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      {p.name}
                    </h3>
                    <div className="text-xs text-[#265CAA] font-medium italic mb-3">
                      {p.tagline}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {p.description}
                    </p>
                    {p.features && p.features.length > 0 && (
                      <ul className="m-0 pl-4 text-xs text-slate-500 space-y-1">
                        {p.features.slice(0, 3).map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex gap-2.5">
                  <button
                    className="btn-primary flex-1 text-xs py-2.5"
                    onClick={() => onNavigate("/contact/consumer-brand-collaboration")}
                  >
                    <span>Trade Enquiry</span>
                    <ArrowRightIcon size={14} className="btn-arrow" />
                  </button>
                  <button
                    className="btn-outline text-xs py-2.5 px-4"
                    onClick={() => setSelectedProduct(p)}
                  >
                    Details
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Consumer & Culinary Endorsements (Editorial Quotes) */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ backgroundColor: "#F0F4FA", borderTop: "1px solid #E2E8F0" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <div className="eyebrow-label mb-2">Consumer &amp; Culinary Voices</div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#24235C] m-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Trusted Across UAE Kitchens &amp; Celebrations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {consumerQuotes.map((q) => (
              <div key={q.name} className="flex flex-col justify-between">
                <blockquote
                  className="text-base sm:text-lg text-slate-700 italic leading-relaxed m-0 mb-5"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  &ldquo;{q.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3.5">
                  {q.image && (
                    <img
                      src={q.image}
                      alt={q.name}
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-full object-cover object-top border border-[#D4BC8A]"
                    />
                  )}
                  <div>
                    <div className="font-semibold text-sm text-[#24235C]">
                      {q.name}
                    </div>
                    <div className="text-xs text-[#265CAA] font-medium">
                      {q.role}
                    </div>
                    <div className="text-xs text-slate-500">{q.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          className="modal-backdrop-animate fixed inset-0 bg-slate-900/75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="modal-content-animate bg-white rounded-md max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product dialog"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 border border-slate-200 text-slate-600 font-bold cursor-pointer hover:bg-[#24235C] hover:text-white transition-colors"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 bg-[#F0F4FA] p-6 rounded text-center border border-slate-200">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="max-h-52 max-w-full object-contain mx-auto drop-shadow-lg"
                />
              </div>
              <div className="sm:col-span-7">
                <div className="text-xs text-[#265CAA] font-bold uppercase tracking-wider mb-1">
                  {selectedProduct.subCategory || "Kwality Portfolio"}
                </div>
                <h2
                  className="text-2xl font-bold text-[#24235C] mb-1 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {selectedProduct.name}
                </h2>
                <div className="text-sm text-slate-500 italic mb-3">
                  {selectedProduct.tagline}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {selectedProduct.description}
                </p>
                {selectedProduct.packSize && (
                  <div className="text-sm text-[#24235C] mb-2">
                    <strong>Format:</strong> {selectedProduct.packSize}
                  </div>
                )}
                {selectedProduct.features && (
                  <ul className="pl-4 text-xs text-slate-600 space-y-1 m-0">
                    {selectedProduct.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end gap-3">
              <button
                className="btn-outline text-sm"
                onClick={() => setSelectedProduct(null)}
              >
                Close
              </button>
              <button
                className="btn-primary text-sm"
                onClick={() => {
                  setSelectedProduct(null);
                  onNavigate("/contact/consumer-brand-collaboration");
                }}
              >
                <span>Inquire for Institutional Supply</span>
                <ArrowRightIcon size={14} className="btn-arrow" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
