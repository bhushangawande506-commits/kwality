import { useState } from "react";
import { AppRoute } from "../router";
import { TESTIMONIALS } from "../data/kwalityData";
import { OPERATIONS_DATA } from "../data/corporateData";
import { StatCounter } from "../components/motion";
import PageHero from "../components/PageHero";
import { ArrowRightIcon, GlobeIcon, MapPinIcon } from "../components/Icons";

interface WhereWeArePresentPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function WhereWeArePresentPage({
  onNavigate,
}: WhereWeArePresentPageProps) {
  const [selectedRegion, setSelectedRegion] = useState<
    "uae" | "gcc" | "international"
  >("uae");

  const activeRegion =
    OPERATIONS_DATA.whereWeArePresent.find((r) => r.id === selectedRegion) ||
    OPERATIONS_DATA.whereWeArePresent[0];

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      <PageHero
        variant="fullbleed-dark"
        eyebrow="Operations &amp; Infrastructure · Footprint"
        title="Where We Are Present"
        subtitle="Headquartered in Sharjah since 1977, delivering directly to 6,000+ UAE outlets, 9,000+ GCC stores, and over 20 international export markets."
        breadcrumbs={[
          { label: "Operations & Infrastructure" },
          { label: "Where We Are Present" },
        ]}
        onNavigate={onNavigate}
        bgImage="/assets/kwality/gallery/Gulf Food 2013.webp"
        imageAlt="Kwality Global Trade & Distributor Pavilion"
        objectPosition="object-[center_35%]"
      />

      {/* Scale Metrics Hairline Strip */}
      <section
        style={{
          backgroundColor: "#1B1A46",
          borderTop: "1px solid rgba(212, 188, 138, 0.25)",
        }}
        className="py-8 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          <StatCounter
            value="6,000+"
            label="UAE Direct Retail Outlets"
            subtext="Served across all 7 Emirates"
          />
          <StatCounter
            value="9,000+"
            label="GCC Retail Outlets"
            subtext="UAE, Oman, Bahrain, Qatar, Kuwait & KSA"
          />
          <StatCounter
            value="20+"
            label="Global Export Markets"
            subtext="UK, Africa, Asia & North America"
          />
        </div>
      </section>

      {/* Regional Explorer with Crisp Underline Tabs */}
      <section className="py-16 md:py-22 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-4 border-b border-slate-200">
            <div>
              <div className="eyebrow-label mb-2">Market Coverage</div>
              <h2
                className="text-3xl font-bold text-[#24235C] m-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Domestic, Regional &amp; Global Reach
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {OPERATIONS_DATA.whereWeArePresent.map((reg) => {
                const active = reg.id === selectedRegion;
                return (
                  <button
                    key={reg.id}
                    onClick={() => setSelectedRegion(reg.id)}
                    className="px-4 py-2 text-xs sm:text-sm font-medium cursor-pointer transition-colors bg-transparent border-0"
                    style={{
                      color: active ? "#24235C" : "#64748B",
                      fontWeight: active ? 600 : 500,
                      borderBottom: active
                        ? "2px solid #265CAA"
                        : "2px solid transparent",
                    }}
                  >
                    {reg.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Summary Panel + Authentic Export Map */}
            <div className="lg:col-span-5 space-y-5">
              <div
                className="rounded-md p-7 sm:p-9 text-white"
                style={{ backgroundColor: "#24235C" }}
              >
                <div className="flex items-center gap-2 text-[#D4BC8A] text-xs font-semibold uppercase tracking-widest mb-3">
                  <GlobeIcon size={15} />
                  <span>Active Market Spotlight</span>
                </div>
                <h3
                  className="text-2xl sm:text-3xl font-bold text-white mb-2 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {activeRegion.title}
                </h3>
                <div className="text-sm font-semibold text-[#D4BC8A] mb-4">
                  {activeRegion.headlineStat}
                </div>
                <p className="text-sm text-slate-200 leading-relaxed mb-6">
                  {activeRegion.description}
                </p>

                <div className="pt-5 border-t border-white/15 flex items-center gap-2.5 text-xs text-slate-300">
                  <MapPinIcon size={14} className="text-[#D4BC8A] shrink-0" />
                  <span>Origin Hub: Sharjah Industrial Area No. 2, UAE</span>
                </div>
              </div>

              <div className="rounded-md overflow-hidden border border-slate-200 bg-slate-950 p-2">
                <img
                  src="/assets/kwality/recovered/operations/export-map.webp"
                  srcSet="/assets/kwality/recovered/operations/export-map-mobile.webp 800w, /assets/kwality/recovered/operations/export-map.webp 1600w"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  alt="Kwality UAE Global Export Footprint Map"
                  width={1600}
                  height={1132}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded"
                />
                <div className="text-[11px] text-slate-300 px-2 pt-2 pb-1">
                  Official export reach map (kwality.ae) spanning GCC, UK, Africa,
                  South/East Asia, Mauritius &amp; USA.
                </div>
              </div>
            </div>

            {/* Right Hairline Ledger of Countries & Partners */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {activeRegion.markets.map((m) => (
                  <div
                    key={m.name}
                    className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <h4
                        className="text-lg font-bold text-[#24235C] mb-1 mt-0"
                        style={{ fontFamily: "Lora, Georgia, serif" }}
                      >
                        {m.name}
                      </h4>
                      <p className="text-sm text-slate-600 m-0 leading-relaxed">
                        {m.detail}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#265CAA] shrink-0 bg-[#F0F4FA] px-3 py-1 rounded">
                      {m.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Partner Endorsements (Editorial Hairline Band) */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ backgroundColor: "#F0F4FA", borderTop: "1px solid #E2E8F0" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <div className="eyebrow-label mb-2">GCC Distribution Partners</div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#24235C] m-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              National Distributor Relationships
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-10 border-b border-slate-300/60">
            {TESTIMONIALS.slice(0, 2).map((t) => (
              <div key={t.name} className="flex flex-col justify-between">
                <blockquote
                  className="text-base sm:text-lg text-slate-700 italic leading-relaxed m-0 mb-5"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3.5">
                  {t.image && (
                    <img
                      src={t.image}
                      alt={t.name}
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-full object-cover object-top border border-[#D4BC8A]"
                    />
                  )}
                  <div>
                    <div className="font-semibold text-sm text-[#24235C]">
                      {t.name}
                    </div>
                    <div className="text-xs text-[#265CAA] font-medium">
                      {t.role}
                    </div>
                    <div className="text-xs text-slate-500">{t.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 flex flex-wrap gap-3">
            <button
              className="btn-primary"
              onClick={() =>
                onNavigate("/operations-and-infrastructure/distribution-capability")
              }
            >
              <span>Explore Distribution Capability</span>
              <ArrowRightIcon size={15} className="btn-arrow" />
            </button>
            <button
              className="btn-outline bg-white"
              onClick={() => onNavigate("/contact/consumer-brand-collaboration")}
            >
              <span>Trade &amp; Export Enquiry</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
