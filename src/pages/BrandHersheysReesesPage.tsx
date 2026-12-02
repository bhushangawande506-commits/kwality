import { AppRoute } from "../router";
import { Reveal } from "../components/motion";
import DemoNotice from "../components/DemoNotice";
import { ArrowRightIcon, ImageFrameIcon } from "../components/Icons";

interface BrandHersheysReesesPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function BrandHersheysReesesPage({
  onNavigate,
}: BrandHersheysReesesPageProps) {
  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      {/* Warm Cocoa & Peanut-Gold Split Hero */}
      <section
        style={{
          background:
            "linear-gradient(120deg, #2B160C 0%, #4A2511 55%, #24235C 100%)",
          color: "#FFFFFF",
        }}
        className="py-14 md:py-22 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-amber-100/80 mb-6">
              <button
                onClick={() => onNavigate("/")}
                className="bg-transparent border-0 p-0 text-amber-100/80 hover:text-[#D4BC8A] cursor-pointer"
              >
                Home
              </button>
              <span className="opacity-45">/</span>
              <button
                onClick={() => onNavigate("/brands")}
                className="bg-transparent border-0 p-0 text-amber-100/80 hover:text-[#D4BC8A] cursor-pointer"
              >
                Brands
              </button>
              <span className="opacity-45">/</span>
              <span className="text-[#D4BC8A] font-medium">
                HERSHEY&apos;S &amp; REESE&apos;S
              </span>
            </nav>

            <div className="eyebrow-label-light mb-3">
              Partner Brand Showcase · Illustrative Demo
            </div>
            <h1
              className="text-3xl sm:text-5xl font-bold text-white leading-[1.12] mb-4 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              HERSHEY&apos;S &amp; REESE&apos;S
            </h1>
            <p className="text-base sm:text-lg text-amber-50/90 leading-relaxed mb-7 max-w-2xl">
              Dedicated portfolio page presenting iconic American chocolate and
              peanut-butter confectionery flavors structured for regional frozen
              dessert and retail formats.
            </p>
            <button
              className="btn-primary"
              onClick={() => onNavigate("/contact/consumer-brand-collaboration")}
              style={{ backgroundColor: "#5C3317", borderColor: "#D4BC8A" }}
            >
              <span>Trade &amp; Collaboration Enquiry</span>
              <ArrowRightIcon size={15} className="btn-arrow" />
            </button>
          </div>

          {/* Dual Brand Identity Architectural Panels */}
          <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="rounded-md p-6 bg-white/10 border border-amber-200/30 text-center">
              <div
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                HERSHEY&apos;S
              </div>
              <div className="text-[11px] text-[#D4BC8A] mt-1">
                Official Brand Logo Slot
              </div>
            </div>
            <div className="rounded-md p-6 bg-[#E66C2C]/20 border border-orange-300/35 text-center">
              <div
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                REESE&apos;S
              </div>
              <div className="text-[11px] text-orange-200 mt-1">
                Official Brand Logo Slot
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
              message="Demonstrates the dedicated layout for HERSHEY'S & REESE'S. Commercial arrangement wording, SKU details, and official brand assets are pending client confirmation."
            />
          </div>

          {/* 50/50 Dual Brand Editorial Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 border-t border-b border-slate-200 mb-14">
            <Reveal direction="left">
              <div className="py-8 md:pr-10">
                <div className="text-xs font-bold uppercase tracking-widest text-[#5C3317] mb-2">
                  01 · Cocoa Heritage
                </div>
                <h2
                  className="text-2xl font-bold text-[#24235C] mb-3 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  HERSHEY&apos;S Signature Chocolate
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed m-0">
                  Illustrative overview slot for rich cocoa bars, cookies
                  &apos;n&apos; creme treats, and frozen novelties tailored to Modern
                  Trade and impulse retail freezers.
                </p>
              </div>
            </Reveal>

            <Reveal direction="right">
              <div className="py-8 md:pl-10">
                <div className="text-xs font-bold uppercase tracking-widest text-[#C2591B] mb-2">
                  02 · Sweet &amp; Savory Pairing
                </div>
                <h2
                  className="text-2xl font-bold text-[#24235C] mb-3 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  REESE&apos;S Peanut Butter &amp; Chocolate
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed m-0">
                  Illustrative overview slot showcasing the unmistakable peanut butter
                  and chocolate taste profile across cones, cups, and family pints.
                </p>
              </div>
            </Reveal>
          </div>

          {/* 3 Packshot Slot Frames (No Emojis) */}
          <div className="mb-6">
            <div className="eyebrow-label mb-2">Illustrative Product Architecture</div>
            <h3
              className="text-2xl font-bold text-[#24235C] m-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              SKU Showcase Placeholders
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                name: "HERSHEY'S Chocolate Novelty Line",
                format: "Impulse Bars & Cones",
              },
              {
                name: "HERSHEY'S Cookies 'N' Creme",
                format: "Sticks & Family Tubs",
              },
              {
                name: "REESE'S Peanut Butter Frozen Treats",
                format: "Cups, Cones & Pints",
              },
            ].map((slot) => (
              <div key={slot.name} className="demo-slot-frame">
                <ImageFrameIcon size={24} className="mx-auto mb-3 text-slate-400" />
                <div
                  className="text-base font-bold text-[#24235C] mb-1"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {slot.name}
                </div>
                <div className="text-xs text-slate-500">
                  {slot.format} · Approved packshot pending
                </div>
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
              Supported by 9,000+ GCC Cold-Chain Retail Outlets
            </h2>
            <p className="text-sm text-slate-600 m-0">
              See our regional distribution network or browse all five brands.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              className="btn-primary"
              onClick={() =>
                onNavigate("/operations-and-infrastructure/where-we-are-present")
              }
            >
              <span>Where We Are Present</span>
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
