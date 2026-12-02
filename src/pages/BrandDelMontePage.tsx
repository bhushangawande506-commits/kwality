import { AppRoute } from "../router";
import PageHero from "../components/PageHero";
import DemoNotice from "../components/DemoNotice";
import { ArrowRightIcon, ImageFrameIcon } from "../components/Icons";

interface BrandDelMontePageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function BrandDelMontePage({ onNavigate }: BrandDelMontePageProps) {
  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      {/* Clean Light Architectural Hero with Fresh Orchard Band */}
      <PageHero
        variant="clean-light"
        eyebrow="Brands · Partner Showcase (Illustrative Demo)"
        title="Del Monte"
        subtitle="Dedicated brand showcase highlighting trusted global fruit heritage, refreshing beverages, and culinary quality structured for GCC retail and hospitality."
        breadcrumbs={[
          { label: "Brands", route: "/brands" },
          { label: "Del Monte" },
        ]}
        onNavigate={onNavigate}
      />

      {/* Distinct Orchard Green Brand Band */}
      <section style={{ backgroundColor: "#1E7145", color: "#FFFFFF" }} className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-200 mb-3">
              Freshness &amp; Quality Standard
            </div>
            <h2
              className="text-2xl sm:text-4xl font-bold text-white leading-snug mb-4 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Fruit-Forward Refreshment &amp; Culinary Versatility
            </h2>
            <p className="text-emerald-50/90 text-base leading-relaxed m-0 max-w-2xl">
              Structured to present Del Monte&apos;s consumer fruit offerings and
              foodservice solutions alongside Pure Ice Cream Co. L.L.C.&apos;s
              regional retail and cold-chain reach.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-md p-8 bg-white/10 border border-emerald-200/35 text-center">
              <div
                className="text-3xl font-bold text-white"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Del Monte
              </div>
              <div className="text-xs text-emerald-100 mt-1">
                Official Brand Shield Logo Slot
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-18 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <DemoNotice
              label="Illustrative Brand Demo"
              message="Demonstrates the dedicated Del Monte portfolio page structure. Verified distribution scope, product lineup, and trademarked Del Monte assets are pending client confirmation."
            />
          </div>

          {/* 3-Column Hairline Segment Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 border-t border-b border-slate-200 mb-14">
            {[
              {
                segment: "Retail & Refreshment",
                title: "Fruit-Forward Formats",
                desc: "Illustrative slot showcasing packaged fruit refreshments, juices, or frozen sorbet/fruit bar concepts for everyday retail.",
              },
              {
                segment: "HoReCa & Culinary",
                title: "Foodservice Solutions",
                desc: "Illustrative slot presenting institutional formats engineered for hospitality, banquet kitchens, and foodservice operators.",
              },
              {
                segment: "Regional Logistics",
                title: "GCC Cold & Ambient Custody",
                desc: "Supported by Sharjah warehousing and direct Modern Trade delivery across the UAE and GCC.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="py-8 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#1E7145] mb-2">
                  {card.segment}
                </div>
                <h3
                  className="text-xl font-bold text-[#24235C] mb-2 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {card.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              "Del Monte Retail Range Visual (Awaiting Client Assets)",
              "Del Monte Beverage & Culinary Showcase (Awaiting Client Assets)",
            ].map((caption) => (
              <div key={caption} className="demo-slot-frame">
                <ImageFrameIcon size={24} className="mx-auto mb-3 text-slate-400" />
                <div className="text-sm font-semibold text-[#24235C]">{caption}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{ backgroundColor: "#F0F4FA", borderTop: "1px solid #E2E8F0" }}
        className="py-12 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2
              className="text-2xl font-bold text-[#24235C] mb-1 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Interested in Retail or Foodservice Distribution?
            </h2>
            <p className="text-sm text-slate-600 m-0">
              Connect with our commercial partnerships desk or explore all 5 brands.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              className="btn-primary"
              onClick={() => onNavigate("/contact/consumer-brand-collaboration")}
            >
              <span>Commercial Enquiry</span>
              <ArrowRightIcon size={15} className="btn-arrow" />
            </button>
            <button className="btn-outline bg-white" onClick={() => onNavigate("/brands")}>
              <span>All 5 Brands</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
