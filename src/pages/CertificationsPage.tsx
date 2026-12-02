import { useState } from "react";
import { AppRoute } from "../router";
import { OPERATIONS_DATA } from "../data/corporateData";
import { Reveal } from "../components/motion";
import PageHero from "../components/PageHero";
import DemoNotice from "../components/DemoNotice";
import { ArrowRightIcon, ShieldCheckIcon } from "../components/Icons";

interface CertificationsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function CertificationsPage({
  onNavigate,
}: CertificationsPageProps) {
  const { certifications } = OPERATIONS_DATA;
  const [previewCert, setPreviewCert] = useState<{
    title: string;
    image: string;
    status: string;
  } | null>(null);

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      <PageHero
        variant="clean-light"
        eyebrow="Operations &amp; Infrastructure · Compliance &amp; Awards"
        title="Certifications &amp; Quality Assurance"
        subtitle="FSSC 22000, HACCP, and UAE Halal National Mark compliance records paired with regional trade and manufacturing recognitions."
        breadcrumbs={[
          { label: "Operations & Infrastructure" },
          { label: "Certifications" },
        ]}
        onNavigate={onNavigate}
      />

      <section className="py-12 md:py-18 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <DemoNotice
              label="Archived Certificate Notice"
              message={certifications.note}
            />
          </div>

          <div className="mb-10">
            <div className="eyebrow-label mb-2">Recovered Food Safety Records</div>
            <h2
              className="text-3xl font-bold text-[#24235C] m-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Certifications &amp; Compliance Documentation
            </h2>
          </div>

          {/* Audit-Style Hairline Ledger with Real Certificate Scans */}
          <div className="divide-y divide-slate-200 border-t border-b border-slate-200 mb-16">
            {certifications.items.map((cert, idx) => (
              <Reveal key={cert.id} direction="up" delay={idx * 60}>
                <div className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-2 flex justify-start">
                    <button
                      onClick={() =>
                        setPreviewCert({
                          title: cert.title,
                          image: cert.image,
                          status: cert.status,
                        })
                      }
                      className="group relative w-28 h-36 rounded border border-slate-200 overflow-hidden bg-slate-50 cursor-pointer p-0"
                      title="Inspect Certificate Scan"
                    >
                      <img
                        src={cert.image.replace(/\.webp$/, "-thumb.webp")}
                        alt={cert.title}
                        width={420}
                        height={594}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain bg-white group-hover:scale-105 transition-transform"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-[#24235C]/90 text-[#D4BC8A] text-[10px] font-semibold py-1 text-center">
                        View Scan
                      </span>
                    </button>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-2 mb-1.5">
                      <ShieldCheckIcon size={16} className="text-[#265CAA]" />
                      <span className="text-xs font-bold uppercase tracking-wider text-[#265CAA]">
                        {cert.code}
                      </span>
                    </div>
                    <h3
                      className="text-xl font-bold text-[#24235C] mb-1.5 mt-0"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      {cert.title}
                    </h3>
                    <div className="text-xs font-medium text-slate-700 mb-2">
                      {cert.certNumber}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed m-0">
                      {cert.scope}
                    </p>
                  </div>

                  <div className="lg:col-span-4">
                    <div className="text-xs text-slate-600 bg-[#F8FAFC] border-l-2 border-[#D4BC8A] px-4 py-3">
                      {cert.status}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Recovered Corporate Awards & Recognitions */}
          <div>
            <div className="mb-10">
              <div className="eyebrow-label mb-2">Industry Recognitions</div>
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#24235C] m-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Corporate Awards &amp; Honours
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {certifications.awards.map((award) => (
                <div
                  key={award.title}
                  className="card p-5 flex flex-col justify-between text-center"
                >
                  <div className="h-36 flex items-center justify-center bg-[#F8FAFC] rounded mb-4 p-3">
                    <img
                      src={award.image}
                      alt={award.title}
                      width={600}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="max-h-28 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <h3
                      className="text-sm font-bold text-[#24235C] mb-1 mt-0"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      {award.title}
                    </h3>
                    <div className="text-[11px] text-slate-500 leading-snug">
                      {award.issuer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Navy 3-Stage QA Discipline Band */}
      <section style={{ backgroundColor: "#24235C", color: "#FFFFFF" }} className="py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <div className="eyebrow-label-light mb-2">Quality Discipline</div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-white m-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              End-to-End Assurance From Farm Dairy to Freezer
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15 border-t border-b border-white/15">
            {[
              {
                step: "01",
                title: "Pure Ingredient Sourcing",
                desc: "100% pure cow's milk dairy bases, Alphonso mango pulp, roasted nuts, and natural spices—with zero artificial binders in our paneer range.",
              },
              {
                step: "02",
                title: "In-Line Hygiene & Process Control",
                desc: "Automated continuous extrusion, sealed filling lines, and batch traceability built to satisfy multinational licensing and retail audits.",
              },
              {
                step: "03",
                title: "Verified Cold-Chain Custody",
                desc: "Sub-zero warehousing, climate-regulated loading docks, and refrigerated fleet delivery across the UAE, GCC, and export corridors.",
              },
            ].map((pillar) => (
              <div
                key={pillar.step}
                className="py-8 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <div
                  className="text-sm font-bold text-[#D4BC8A] mb-2"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  Stage {pillar.step}
                </div>
                <h3
                  className="text-xl font-bold text-white mb-2 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed m-0">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2
              className="text-2xl font-bold text-[#24235C] mb-1 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Require Current Renewal Copies or Co-Packing Specs?
            </h2>
            <p className="text-sm text-slate-600 m-0">
              Connect with our procurement and technical quality teams in Sharjah.
            </p>
          </div>
          <button
            className="btn-primary"
            onClick={() => onNavigate("/contact/supplier-vendor")}
          >
            <span>Contact QA &amp; Procurement</span>
            <ArrowRightIcon size={15} className="btn-arrow" />
          </button>
        </div>
      </section>

      {/* Lightbox Modal for Archived Certificate Inspection */}
      {previewCert && (
        <div
          className="modal-backdrop-animate fixed inset-0 bg-slate-900/80 flex items-center justify-center z-50 p-4"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="modal-content-animate bg-white rounded-md max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <h3
                  className="text-lg font-bold text-[#24235C] m-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {previewCert.title}
                </h3>
                <div className="text-xs text-slate-500 mt-0.5">
                  {previewCert.status}
                </div>
              </div>
              <button
                onClick={() => setPreviewCert(null)}
                className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 text-slate-600 font-bold cursor-pointer hover:bg-[#24235C] hover:text-white"
              >
                ✕
              </button>
            </div>
            <img
              src={previewCert.image}
              alt={previewCert.title}
              className="w-full h-auto rounded border border-slate-200"
            />
          </div>
        </div>
      )}
    </div>
  );
}
