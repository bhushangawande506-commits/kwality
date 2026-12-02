import { AppRoute } from "../router";
import { OPERATIONS_DATA } from "../data/corporateData";
import { Reveal } from "../components/motion";
import PageHero from "../components/PageHero";
import DemoNotice from "../components/DemoNotice";
import { ArrowRightIcon, FactoryIcon, ImageFrameIcon } from "../components/Icons";

interface NewFactoryPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function NewFactoryPage({ onNavigate }: NewFactoryPageProps) {
  const { newFactory } = OPERATIONS_DATA;

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      <PageHero
        variant="editorial-split"
        eyebrow="Operations &amp; Infrastructure · Expansion"
        title="New Factory &amp; Production Modernization"
        subtitle="Building upon Pure Ice Cream Co. L.L.C.'s pioneering 1977 Sharjah facility with automated processing, extrusion, and cold-storage scale."
        breadcrumbs={[
          { label: "Operations & Infrastructure" },
          { label: "New Factory" },
        ]}
        onNavigate={onNavigate}
        bgImage="/assets/kwality/gallery/Gulf Food 2017.webp"
        imageAlt="Kwality Sharjah Production & Multi-Category Showcase"
        objectPosition="object-[center_35%]"
      />

      <section className="py-12 md:py-18 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <DemoNotice
              label="Illustrative Expansion Notice"
              message={newFactory.note}
            />
          </div>

          {/* 12-Col Editorial Narrative + Numbered Plant Capabilities */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal direction="left">
                <div className="eyebrow-label mb-3">Manufacturing Foundation</div>
                <h2
                  className="text-3xl font-bold text-[#24235C] mb-4 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  Evolving the UAE&apos;s First Creamery Since 1977
                </h2>
                <p className="text-slate-600 text-base leading-relaxed mb-4">
                  In 1977, Pure Ice Cream Co. L.L.C. commissioned the very first
                  commercial ice cream factory in the UAE. Subsequent milestones
                  added proprietary continuous extrusion (2000), central cold storage
                  with regulated loading bays (2017), and expanded dairy food lines
                  (2021).
                </p>
                <p className="text-slate-600 text-base leading-relaxed m-0">
                  Our New Factory program represents the next phase of industrial
                  capacity—structured to support owned brands, international partners,
                  and large-scale private label runs.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {newFactory.verifiedExistingCapabilities.map((cap, idx) => (
                  <div
                    key={cap.title}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                  >
                    <div className="sm:col-span-2 text-xs font-bold text-[#265CAA] tracking-widest pt-1">
                      0{idx + 1}
                    </div>
                    <div className="sm:col-span-10">
                      <h3
                        className="text-lg font-bold text-[#24235C] mb-1 mt-0"
                        style={{ fontFamily: "Lora, Georgia, serif" }}
                      >
                        {cap.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed m-0">
                        {cap.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Factory Expansion Columns (Clean Top Borders + Placeholders) */}
      <section
        className="py-16 md:py-20 px-4 sm:px-6"
        style={{ backgroundColor: "#F0F4FA", borderTop: "1px solid #E2E8F0" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <div className="eyebrow-label mb-2">Future-Ready Design</div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#24235C] mb-2 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              New Factory Architecture Focus
            </h2>
            <p className="text-sm text-slate-600 m-0">
              Engineering metrics, square footage, and commissioning dates remain
              placeholders until confirmed client documentation is provided.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {newFactory.illustrativeExpansionFocus.map((item, idx) => (
              <Reveal key={item.title} direction="up" delay={idx * 70}>
                <div className="pt-5 border-t-2 border-[#24235C] flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#265CAA] mb-2">
                      <FactoryIcon size={15} />
                      <span>Pillar 0{idx + 1}</span>
                    </div>
                    <h3
                      className="text-xl font-bold text-[#24235C] mb-2 mt-0"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {item.desc}
                    </p>
                  </div>
                  <div className="text-xs text-slate-500 border-l-2 border-[#D4BC8A] pl-3 py-0.5">
                    {item.placeholderSpec}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* 3 Clean Architectural Media Slots (Zero Emojis) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              "New Facility Exterior & Site Layout",
              "Automated Extrusion & Filling Lines",
              "Microbiological QA & Tasting Lab",
            ].map((slot) => (
              <div key={slot} className="demo-slot-frame bg-white">
                <ImageFrameIcon size={24} className="mx-auto mb-2.5 text-slate-400" />
                <div className="text-sm font-semibold text-[#24235C] mb-1">
                  {slot}
                </div>
                <div className="text-xs text-slate-500">
                  Illustrative media slot · Awaiting plant photography
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Link Band */}
      <section className="py-12 px-4 sm:px-6 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2
              className="text-2xl font-bold text-[#24235C] mb-1 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Contract Manufacturing &amp; Food Safety Standards
            </h2>
            <p className="text-sm text-slate-600 m-0">
              See how our facilities support private label partners and strict QA.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              className="btn-primary"
              onClick={() => onNavigate("/brands/other-private-labels")}
            >
              <span>Other Private Labels</span>
              <ArrowRightIcon size={15} className="btn-arrow" />
            </button>
            <button
              className="btn-outline"
              onClick={() =>
                onNavigate("/operations-and-infrastructure/certifications")
              }
            >
              <span>Certifications</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
