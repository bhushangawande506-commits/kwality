import { AppRoute } from "../router";
import { TESTIMONIALS } from "../data/kwalityData";
import { OPERATIONS_DATA } from "../data/corporateData";
import { Reveal } from "../components/motion";
import PageHero from "../components/PageHero";
import { ArrowRightIcon, TruckIcon } from "../components/Icons";
import { getResponsiveSrcSet } from "../utils/responsiveImage";

interface DistributionCapabilityPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function DistributionCapabilityPage({
  onNavigate,
}: DistributionCapabilityPageProps) {
  const { distribution } = OPERATIONS_DATA;
  const logisticsVoices = TESTIMONIALS.filter(
    (t) => t.name === "Raju P Joy" || t.name === "V. Gurusamy"
  );

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      <PageHero
        variant="clean-light"
        eyebrow="Operations &amp; Infrastructure · Cold Chain"
        title="Distribution Capability"
        subtitle="Specialized temperature-controlled warehousing, climate-regulated loading bays, and refrigerated fleet operations reaching 9,000+ GCC outlets."
        breadcrumbs={[
          { label: "Operations & Infrastructure" },
          { label: "Distribution Capability" },
        ]}
        onNavigate={onNavigate}
      />

      {/* Framed Cold-Chain Fleet & Depot Panorama (Natural Proportions Without Distortion) */}
      <section className="py-6 sm:py-8 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="editorial-img-frame aspect-[16/10] sm:aspect-[21/9]">
            <img
              src="/assets/kwality/recovered/training/training-05.webp"
              srcSet={getResponsiveSrcSet("/assets/kwality/recovered/training/training-05.webp")}
              sizes="100vw"
              alt="Pure Ice Cream Co. L.L.C. Refrigerated Fleet & Logistics Yard"
              width={1440}
              height={1080}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              style={{ objectPosition: "center 38%" }}
            />
          </div>
        </div>
      </section>

      {/* 4-Stage Cold-Chain Progression (Hairline Columns) */}
      <section className="py-16 md:py-22 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <div className="eyebrow-label mb-3">Unbroken Temperature Custody</div>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#24235C] mb-3 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Four-Stage Cold-Chain Infrastructure
            </h2>
            <p className="text-slate-600 text-base m-0">
              Anchored by our centralized cold-storage warehouse commissioned in
              2017 to protect crystal texture across Gulf temperatures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-t border-b border-slate-200">
            {distribution.steps.map((s) => (
              <div
                key={s.step}
                className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-2xl font-bold text-[#265CAA]"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      {s.step}
                    </span>
                    <TruckIcon size={16} className="text-[#D4BC8A]" />
                  </div>
                  <h3
                    className="text-lg font-bold text-[#24235C] mb-2 mt-0"
                    style={{ fontFamily: "Lora, Georgia, serif" }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed m-0">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trade & Channel Execution — Authentic UAE Penetration Graphic + Channels */}
      <section
        className="py-16 md:py-20 px-4 sm:px-6"
        style={{ backgroundColor: "#F0F4FA", borderTop: "1px solid #E2E8F0" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="eyebrow-label mb-2">Channel Coverage</div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#24235C] m-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Direct UAE Penetration &amp; Multi-Channel Execution
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="bg-white p-5 rounded-md border border-slate-200">
                <img
                  src="/assets/kwality/recovered/operations/uae-distribution-map.webp"
                  alt="Kwality UAE Retail & Foodservice Channel Penetration"
                  width={682}
                  height={517}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto"
                />
                <div className="text-xs text-slate-500 mt-3 text-center">
                  Official UAE direct trade channel model (kwality.ae)
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
              {distribution.channels.map((ch, idx) => (
                <Reveal key={ch.title} direction="up" delay={idx * 60}>
                  <div className="pl-5 border-l-2 border-[#265CAA]">
                    <h3
                      className="text-xl font-bold text-[#24235C] mb-2 mt-0"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      {ch.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed m-0">
                      {ch.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Frontline Logistics Veterans */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <div className="eyebrow-label mb-2">Logistics Stewardship</div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#24235C] m-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Multi-Decade Fleet &amp; Operations Dedication
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-10 border-b border-slate-200">
            {logisticsVoices.map((v) => (
              <div key={v.name} className="flex flex-col justify-between">
                <blockquote
                  className="text-base sm:text-lg text-slate-700 italic leading-relaxed m-0 mb-5"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  &ldquo;{v.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3.5">
                  {v.image && (
                    <img
                      src={v.image}
                      alt={v.name}
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-full object-cover object-top border border-[#265CAA]"
                    />
                  )}
                  <div>
                    <div className="font-semibold text-sm text-[#24235C]">
                      {v.name}
                    </div>
                    <div className="text-xs text-[#265CAA] font-medium">
                      {v.role}
                    </div>
                    <div className="text-xs text-slate-500">{v.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 flex flex-wrap gap-3">
            <button
              className="btn-primary"
              onClick={() => onNavigate("/contact/consumer-brand-collaboration")}
            >
              <span>Trade &amp; Distribution Enquiry</span>
              <ArrowRightIcon size={15} className="btn-arrow" />
            </button>
            <button
              className="btn-outline"
              onClick={() => onNavigate("/contact/supplier-vendor")}
            >
              <span>Logistics Vendor Registration</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
