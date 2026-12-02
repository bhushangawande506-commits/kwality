import { AppRoute } from "../router";
import { COMPANY_INFO } from "../data/kwalityData";
import { MISSION_VISION_DEMO } from "../data/corporateData";
import { Reveal, StatCounter } from "../components/motion";
import PageHero from "../components/PageHero";
import { ArrowRightIcon } from "../components/Icons";
import { getResponsiveSrcSet } from "../utils/responsiveImage";

interface OurCompanyPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function OurCompanyPage({ onNavigate }: OurCompanyPageProps) {
  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      <PageHero
        variant="clean-light"
        eyebrow="Pure Ice Cream Co. L.L.C. · Graviss Group"
        title="Our Company"
        subtitle="Guided by dairy purity, innovation-led teamwork, and a commercial model spanning owned heritage brands, strategic partnerships, and regional co-packing."
        breadcrumbs={[
          { label: "About Us", route: "/about" },
          { label: "Our Company" },
        ]}
        onNavigate={onNavigate}
      />

      {/* Framed Panoramic Exhibition Feature (Clean Aspect Without Decapitating Cropping) */}
      <section className="py-6 sm:py-8 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="editorial-img-frame aspect-[16/10] sm:aspect-[21/9]">
            <img
              src="/assets/kwality/gallery/Gulf Foods-03.webp"
              srcSet={getResponsiveSrcSet("/assets/kwality/gallery/Gulf Foods-03.webp")}
              sizes="100vw"
              alt="Pure Ice Cream Co. L.L.C. International Exhibition Pavilion"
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

      {/* Edge-to-Edge 50/50 Official Vision & Mission Architectural Split */}
      <section>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Vision (Deep Midnight Navy) */}
          <div
            style={{ backgroundColor: "#24235C", color: "#FFFFFF" }}
            className="px-6 sm:px-12 lg:px-16 py-14 md:py-20 flex flex-col justify-between"
          >
            <Reveal direction="left">
              <div className="max-w-lg lg:ml-auto">
                <div className="eyebrow-label-light mb-4">Our Vision</div>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-5 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {MISSION_VISION_DEMO.vision.title}
                </h2>
                <p
                  className="text-xl sm:text-2xl text-slate-100 leading-relaxed m-0 italic"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  &ldquo;{MISSION_VISION_DEMO.vision.statement}&rdquo;
                </p>
              </div>
            </Reveal>
          </div>

          {/* Mission (Soft Ice Neutral) */}
          <div
            style={{ backgroundColor: "#F0F4FA", color: "#0F172A" }}
            className="px-6 sm:px-12 lg:px-16 py-14 md:py-20 flex flex-col justify-between"
          >
            <Reveal direction="right">
              <div className="max-w-lg">
                <div className="eyebrow-label mb-4">Our Mission</div>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-[#24235C] leading-snug mb-5 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {MISSION_VISION_DEMO.mission.title}
                </h2>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed m-0">
                  {MISSION_VISION_DEMO.mission.statement}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Official Core Values Strip recovered from kwality.ae/mission.html */}
        <div className="bg-white border-b border-slate-200 py-8 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-xs font-bold uppercase tracking-widest text-[#265CAA] mb-4">
              Official Corporate Values (Kwality UAE)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              {MISSION_VISION_DEMO.coreValues.map((val, idx) => (
                <div key={val} className="pt-3 sm:pt-0 sm:pl-4 first:pl-0">
                  <span className="text-[11px] font-bold text-[#D4BC8A] block mb-0.5">
                    0{idx + 1}
                  </span>
                  <span
                    className="text-sm font-semibold text-[#24235C]"
                    style={{ fontFamily: "Lora, Georgia, serif" }}
                  >
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Business Architecture — 3 Vertical Divider Columns */}
      <section className="py-16 md:py-22 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <Reveal direction="up">
            <div className="max-w-2xl mb-12">
              <div className="eyebrow-label mb-3">Business Model</div>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#24235C] mb-3 mt-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Three Complementary Value Pillars
              </h2>
              <p className="text-slate-600 m-0 leading-relaxed">
                {COMPANY_INFO.overview}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 border-t border-b border-slate-200">
            {MISSION_VISION_DEMO.pillars.map((p, idx) => (
              <div
                key={p.title}
                className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <div
                  className="text-sm font-bold text-[#265CAA] mb-3"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  0{idx + 1}
                </div>
                <h3
                  className="text-xl font-bold text-[#24235C] mb-3 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {p.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Graviss Group Stewardship & Emirates Red Crescent CSR */}
      <section className="py-16 md:py-20 px-4 sm:px-6" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <Reveal direction="left">
              <div className="editorial-img-frame aspect-[4/3]">
                <img
                  src="/assets/kwality/recovered/training/training-06.webp"
                  srcSet={getResponsiveSrcSet("/assets/kwality/recovered/training/training-06.webp")}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  alt="Pure Ice Cream Co. Corporate Team Briefing Session"
                  width={1440}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: "center 30%" }}
                />
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal direction="right">
              <div className="eyebrow-label mb-3">
                Parent Group · Founded {MISSION_VISION_DEMO.gravissGroup.foundedYear}
              </div>
              <h2
                className="text-3xl font-bold text-[#24235C] mb-4 mt-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Backed by the Graviss Group
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                {MISSION_VISION_DEMO.gravissGroup.overview}
              </p>

              {/* Official CSR Affiliation (Emirates Red Crescent) */}
              <div className="bg-white p-5 rounded-md border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-7">
                <img
                  src={MISSION_VISION_DEMO.csr.logo}
                  alt="Emirates Red Crescent"
                  width={382}
                  height={98}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-auto object-contain shrink-0"
                />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#265CAA] mb-1">
                    CSR · {MISSION_VISION_DEMO.csr.partner} (Since {MISSION_VISION_DEMO.csr.since})
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed m-0">
                    {MISSION_VISION_DEMO.csr.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  className="btn-primary"
                  onClick={() => onNavigate("/about/story")}
                >
                  <span>Explore Our Story</span>
                  <ArrowRightIcon size={15} className="btn-arrow" />
                </button>
                <button
                  className="btn-outline bg-white"
                  onClick={() => onNavigate("/about/leadership")}
                >
                  <span>Meet Leadership</span>
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Light Scale KPI Band */}
      <section className="py-10 px-4 sm:px-6 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          {COMPANY_INFO.stats.slice(0, 4).map((s) => (
            <StatCounter
              key={s.label}
              value={s.value}
              label={s.label}
              subtext={s.subtext}
              variant="light"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
