import { AppRoute } from "../router";
import { COMPANY_INFO, TESTIMONIALS } from "../data/kwalityData";
import { BRANDS_PORTFOLIO } from "../data/corporateData";
import { Reveal, StatCounter } from "../components/motion";
import { ArrowRightIcon } from "../components/Icons";
import { getResponsiveSrcSet } from "../utils/responsiveImage";

interface HomePageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const kwalityBrand = BRANDS_PORTFOLIO[0];
  const partnerAndPrivateBrands = BRANDS_PORTFOLIO.slice(1);

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      {/* =========================================================================
          1. HERO: Architectural Full-Width Showcase (Magnum / Almarai inspired)
          ========================================================================= */}
      <section
        style={{
          backgroundColor: "#24235C",
          color: "#FFFFFF",
          position: "relative",
          overflow: "hidden",
        }}
        className="min-h-[78vh] lg:min-h-[84vh] flex items-center"
      >
        {/* Background Atmospheric Photography */}
        <picture>
          <source
            media="(max-width: 768px)"
            srcSet="/assets/kwality/gallery/Gulf Food 2020-mobile.webp"
            type="image/webp"
          />
          <source
            srcSet="/assets/kwality/gallery/Gulf Food 2020.webp"
            type="image/webp"
          />
          <img
            src="/assets/kwality/gallery/Gulf Food 2020.webp"
            alt="Kwality International Exhibition Presence"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            width={1920}
            height={1440}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </picture>

        {/* Directional Readability Gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(100deg, rgba(22, 21, 58, 0.96) 0%, rgba(28, 27, 72, 0.88) 46%, rgba(36, 35, 92, 0.52) 100%)",
          }}
        />

        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-14 lg:py-20 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7 text-left">
            <Reveal direction="fade" delay={40}>
              <div className="eyebrow-label-light mb-5">
                Pure Ice Cream Co. L.L.C. · Sharjah, UAE · Since 1977
              </div>
            </Reveal>

            <Reveal direction="up" delay={120}>
              <h1
                className="font-bold text-white leading-[1.1] mb-5 mt-0"
                style={{
                  fontFamily: "Lora, Georgia, serif",
                  fontSize: "clamp(2.25rem, 4.4vw, 3.85rem)",
                }}
              >
                Crafting Dairy Excellence &amp; Authentic Foods Across the Gulf
              </h1>
            </Reveal>

            <Reveal direction="up" delay={200}>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8 max-w-xl font-normal">
                In 1977, we commissioned the very first commercial ice cream factory
                in the United Arab Emirates. Today, backed by the Graviss Group,
                Kwality reaches 9,000+ GCC outlets and exports to over 20 countries.
              </p>
            </Reveal>

            <Reveal direction="up" delay={260}>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  className="btn-primary py-3.5 px-7"
                  onClick={() => onNavigate("/brands")}
                  style={{
                    backgroundColor: "#265CAA",
                    borderColor: "#D4BC8A",
                  }}
                >
                  <span>Explore Our Brands</span>
                  <ArrowRightIcon size={16} className="btn-arrow" />
                </button>

                <button
                  onClick={() => onNavigate("/about/our-company")}
                  className="py-3.5 px-6 rounded text-sm font-medium text-white bg-transparent cursor-pointer transition-colors hover:bg-white hover:text-[#24235C]"
                  style={{ border: "1px solid rgba(255, 255, 255, 0.42)" }}
                >
                  Our Company
                </button>
              </div>
            </Reveal>
          </div>

          {/* Clean Product Cutout Stage (Desktop & Intentional Mobile Row) */}
          <div className="lg:col-span-5">
            <Reveal direction="right" delay={160}>
              <div className="flex items-end justify-center gap-2 sm:gap-4 max-w-md mx-auto lg:max-w-none pt-2 lg:pt-0">
                <img
                  src="/assets/kwality/retail/RoyalKoolfiSunde.webp"
                  alt="Kwality Royal Koolfi Sundae"
                  decoding="async"
                  fetchPriority="high"
                  width={720}
                  height={720}
                  className="w-24 sm:w-32 lg:w-36 h-auto object-contain -mb-1"
                  style={{
                    filter: "drop-shadow(0 18px 28px rgba(0, 0, 0, 0.55))",
                  }}
                />
                <img
                  src="/assets/kwality/horeca/Pistachio.webp"
                  alt="Kwality Signature Gourmet Pistachio Tub"
                  decoding="async"
                  fetchPriority="high"
                  width={720}
                  height={720}
                  className="w-44 sm:w-56 lg:w-72 h-auto object-contain relative z-10"
                  style={{
                    filter: "drop-shadow(0 28px 42px rgba(0, 0, 0, 0.6))",
                  }}
                />
                <img
                  src="/assets/kwality/retail/JumboCone.webp"
                  alt="Kwality Jumbo Cone"
                  decoding="async"
                  fetchPriority="high"
                  width={720}
                  height={720}
                  className="w-24 sm:w-32 lg:w-40 h-auto object-contain -mb-1"
                  style={{
                    filter: "drop-shadow(0 18px 28px rgba(0, 0, 0, 0.55))",
                  }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. AT A GLANCE KPI STRIP (Borderless Hairline Columns — Zero Boxes)
          ========================================================================= */}
      <section
        style={{
          backgroundColor: "#1B1A46",
          borderTop: "1px solid rgba(212, 188, 138, 0.25)",
        }}
        className="py-8 sm:py-10 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {COMPANY_INFO.stats.map((stat) => (
            <StatCounter
              key={stat.label}
              value={stat.value}
              label={stat.label}
              subtext={stat.subtext}
            />
          ))}
        </div>
      </section>

      {/* =========================================================================
          3. CORPORATE HERITAGE SPLIT (Editorial Photography + Clean Hairline Grid)
          ========================================================================= */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <Reveal direction="left">
              <div className="editorial-img-frame aspect-[4/3]">
                <img
                  src="/assets/kwality/gallery/Gulf Foods-02.webp"
                  srcSet={getResponsiveSrcSet("/assets/kwality/gallery/Gulf Foods-02.webp")}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  alt="Pure Ice Cream Co. L.L.C. International Exhibition Pavilion"
                  width={1440}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: "center 35%" }}
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 text-white"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(24, 23, 64, 0.9) 0%, transparent 100%)",
                  }}
                >
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-[#D4BC8A]">
                    Sharjah Industrial Area No. 2
                  </div>
                  <div
                    className="text-lg sm:text-xl font-bold mt-0.5"
                    style={{ fontFamily: "Lora, Georgia, serif" }}
                  >
                    The UAE&apos;s First Ice Cream Factory
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal direction="right" delay={100}>
              <div className="eyebrow-label mb-3">Four Decades of Regional Trust</div>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#24235C] leading-tight mb-5 mt-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                From Pioneering Gulf Dairy in 1977 to Multi-Category Excellence
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-4">
                Originating around 1961 in India, Kwality expanded to the Emirates
                in 1977 as <strong className="text-[#24235C]">Pure Ice Cream Co. L.L.C.</strong>
                —establishing the first commercial ice cream facility in the UAE and
                producing the GCC&apos;s first homegrown brand.
              </p>
              <p className="text-slate-600 text-base leading-relaxed mb-7">
                Managed by the Mumbai-based{" "}
                <strong className="text-[#24235C]">Graviss Group</strong>, PIC
                unites continuous extrusion automation, unbroken cold-chain fleets,
                and product innovation spanning frozen desserts and authentic Indian
                foods.
              </p>

              {/* Hairline 2x2 Milestone Row (No Heavy Boxes) */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-b border-slate-200 py-5 mb-7">
                {[
                  { yr: "1977", desc: "1st ice cream factory in UAE" },
                  { yr: "1978", desc: "First Malai Pista Kulfi in Gulf" },
                  { yr: "1990", desc: "GCC private label co-packing" },
                  { yr: "1998", desc: "1st packaged paneer in UAE" },
                ].map((m) => (
                  <div key={m.yr}>
                    <div
                      className="text-xl font-bold text-[#265CAA]"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      {m.yr}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-600">{m.desc}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  className="btn-primary"
                  onClick={() => onNavigate("/about/story")}
                >
                  <span>Read Our Story</span>
                  <ArrowRightIcon size={15} className="btn-arrow" />
                </button>
                <button
                  className="btn-outline"
                  onClick={() => onNavigate("/about/leadership")}
                >
                  <span>Executive Leadership</span>
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. BRAND PORTFOLIO: Flagship Feature + 4-Column Hairline Brand Band
          ========================================================================= */}
      <section className="py-16 md:py-24 px-4 sm:px-6" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="max-w-7xl mx-auto">
          <Reveal direction="fade">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 pb-6 border-b border-slate-200">
              <div>
                <div className="eyebrow-label mb-3">Our Brands Portfolio</div>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-[#24235C] m-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  Five Distinct Brand &amp; Co-Packing Pillars
                </h2>
              </div>
              <button
                className="btn-outline self-start md:self-auto"
                onClick={() => onNavigate("/brands")}
              >
                <span>Brands Overview</span>
                <ArrowRightIcon size={15} className="btn-arrow" />
              </button>
            </div>
          </Reveal>

          {/* Flagship Brand Hero Feature (Kwality) */}
          <Reveal direction="up">
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center mb-10">
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#265CAA] mb-2">
                  01 · Flagship Owned Brand
                </div>
                <h3
                  className="text-2xl sm:text-3xl font-bold text-[#24235C] mb-3 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {kwalityBrand.name}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                  {kwalityBrand.summary}
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    className="btn-primary"
                    onClick={() => onNavigate(kwalityBrand.route)}
                  >
                    <span>Explore Kwality Catalog</span>
                    <ArrowRightIcon size={15} className="btn-arrow" />
                  </button>
                </div>
              </div>

              <div
                className="lg:col-span-6 p-8 flex items-center justify-center gap-4 sm:gap-5 min-h-[260px]"
                style={{ backgroundColor: "#F0F4FA" }}
              >
                <img
                  src="/assets/kwality/retail/JumboCone.webp"
                  alt="Kwality Jumbo Cone"
                  width={720}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="h-36 sm:h-44 w-auto object-contain drop-shadow-lg"
                />
                <img
                  src="/assets/kwality/bulkpack/Malai Pista Kulfi 4Ltr.webp"
                  alt="Kwality Malai Pista Kulfi 4L"
                  width={360}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="h-40 sm:h-48 w-auto object-contain drop-shadow-lg"
                />
                <img
                  src="/assets/kwality/recovered/foods/frozen-malai-paneer.webp"
                  alt="Kwality Fresh & Frozen Malai Paneer"
                  width={360}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="h-32 sm:h-40 w-auto object-contain drop-shadow-lg hidden sm:block"
                />
                <img
                  src="/assets/kwality/recovered/foods/badam-drink-can.webp"
                  alt="Kwality Badam Dairy Beverage"
                  width={360}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="h-32 sm:h-36 w-auto object-contain drop-shadow-lg hidden md:block"
                />
              </div>
            </div>
          </Reveal>

          {/* 4-Column Clean Hairline Grid for Partner Brands & Private Labels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-4">
            {partnerAndPrivateBrands.map((brand, idx) => (
              <Reveal key={brand.slug} direction="up" delay={idx * 70}>
                <div
                  onClick={() => onNavigate(brand.route)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") onNavigate(brand.route);
                  }}
                  className="group cursor-pointer pt-5 border-t-2 flex flex-col justify-between h-full transition-colors"
                  style={{ borderTopColor: brand.accentColor }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className="text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: brand.accentColor }}
                      >
                        0{idx + 2}
                      </span>
                      {brand.isIllustrativeDemo && (
                        <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                          Demo Showcase
                        </span>
                      )}
                    </div>
                    <h3
                      className="text-xl font-bold text-[#24235C] group-hover:text-[#265CAA] transition-colors mb-2 mt-0"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      {brand.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {brand.summary}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#265CAA] group-hover:gap-2.5 transition-all">
                    <span>View Brand Page</span>
                    <ArrowRightIcon size={13} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. OPERATIONS & INFRASTRUCTURE: Full-Width 50/50 Dark Architectural Split
          ========================================================================= */}
      <section style={{ backgroundColor: "#24235C", color: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden">
            <img
              src="/assets/kwality/gallery/Gulf Food 2015.webp"
              srcSet={getResponsiveSrcSet("/assets/kwality/gallery/Gulf Food 2015.webp")}
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt="Pure Ice Cream Co. L.L.C. Operations & Product Showcase"
              width={1440}
              height={1080}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-[center_35%] block"
            />
          </div>

          <div className="lg:col-span-6 p-7 sm:p-12 lg:p-16 flex flex-col justify-center">
            <Reveal direction="fade">
              <div className="eyebrow-label-light mb-3">
                Operations &amp; Infrastructure
              </div>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-4 mt-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Built for Quality, Cold-Chain Integrity &amp; Scale
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-7">
                From Sharjah Industrial Area No. 2 to 20+ export destinations, our
                operations unite automated extrusion, temperature-regulated storage,
                and rigorous food safety compliance.
              </p>

              <div className="divide-y divide-white/15 border-t border-b border-white/15">
                {[
                  {
                    num: "01",
                    title: "Where We Are Present",
                    meta: "UAE · GCC · 20+ Export Markets",
                    route: "/operations-and-infrastructure/where-we-are-present" as AppRoute,
                  },
                  {
                    num: "02",
                    title: "New Factory",
                    meta: "Production Modernization & Lines",
                    route: "/operations-and-infrastructure/new-factory" as AppRoute,
                  },
                  {
                    num: "03",
                    title: "Distribution Capability",
                    meta: "2017 Cold Hub & Direct Fleet",
                    route: "/operations-and-infrastructure/distribution-capability" as AppRoute,
                  },
                  {
                    num: "04",
                    title: "Certifications",
                    meta: "HACCP · ISO · 100% Halal QA",
                    route: "/operations-and-infrastructure/certifications" as AppRoute,
                  },
                ].map((op) => (
                  <button
                    key={op.route}
                    onClick={() => onNavigate(op.route)}
                    className="w-full py-4 bg-transparent border-0 text-left cursor-pointer flex items-center justify-between gap-4 group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-semibold text-[#D4BC8A]">
                        {op.num}
                      </span>
                      <div>
                        <div className="text-base font-semibold text-white group-hover:text-[#D4BC8A] transition-colors">
                          {op.title}
                        </div>
                        <div className="text-xs text-slate-400">{op.meta}</div>
                      </div>
                    </div>
                    <ArrowRightIcon
                      size={16}
                      className="text-[#D4BC8A] group-hover:translate-x-1 transition-transform shrink-0"
                    />
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. EXHIBITIONS ASYMMETRIC GALLERY + PARTNER ENDORSEMENTS
          ========================================================================= */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <Reveal direction="fade">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="eyebrow-label mb-3">International Presence</div>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-[#24235C] m-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  Gulfood Exhibitions &amp; Distributor Trust
                </h2>
              </div>
              <button
                className="btn-outline self-start md:self-auto"
                onClick={() => onNavigate("/about/story")}
              >
                <span>View Full Archive</span>
                <ArrowRightIcon size={15} className="btn-arrow" />
              </button>
            </div>
          </Reveal>

          {/* Editorial Asymmetric Photo Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-16">
            <div className="lg:col-span-7">
              <div className="editorial-img-frame h-72 sm:h-[420px]">
                <img
                  src="/assets/kwality/gallery/Gulf Food 2020.webp"
                  srcSet="/assets/kwality/gallery/Gulf Food 2020-mobile.webp 960w, /assets/kwality/gallery/Gulf Food 2020.webp 1920w"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  alt="Gulfood Exhibition Dubai 2020"
                  width={1920}
                  height={1440}
                  loading="lazy"
                  decoding="async"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-6 text-white"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(24,23,64,0.88) 0%, transparent 100%)",
                  }}
                >
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#D4BC8A]">
                    Gulfood Dubai 2020
                  </div>
                  <div
                    className="text-xl font-bold mt-0.5"
                    style={{ fontFamily: "Lora, Georgia, serif" }}
                  >
                    Global B2B &amp; Export Pavilion
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              <div className="editorial-img-frame h-52 sm:h-[198px]">
                <img
                  src="/assets/kwality/gallery/Gulf Food 2017.webp"
                  srcSet={getResponsiveSrcSet("/assets/kwality/gallery/Gulf Food 2017.webp")}
                  sizes="(max-width: 1024px) 50vw, 40vw"
                  alt="Gulfood Exhibition 2017"
                  width={1440}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: "center 35%" }}
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-4 text-white"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(24,23,64,0.88) 0%, transparent 100%)",
                  }}
                >
                  <div className="text-[11px] font-semibold text-[#D4BC8A]">
                    Gulfood 2017 · Regional Expansion
                  </div>
                </div>
              </div>
              <div className="editorial-img-frame h-52 sm:h-[198px]">
                <img
                  src="/assets/kwality/gallery/Events-07.webp"
                  srcSet={getResponsiveSrcSet("/assets/kwality/gallery/Events-07.webp")}
                  sizes="(max-width: 1024px) 50vw, 40vw"
                  alt="Kwality Regional Trade Activation"
                  width={1440}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: "center 35%" }}
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-4 text-white"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(24,23,64,0.88) 0%, transparent 100%)",
                  }}
                >
                  <div className="text-[11px] font-semibold text-[#D4BC8A]">
                    Brand Activations &amp; Community
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2-Column Editorial Partner Endorsements (No Boxy Card Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-slate-200">
            {TESTIMONIALS.slice(0, 2).map((item) => (
              <div key={item.name} className="flex flex-col justify-between">
                <blockquote
                  className="text-base sm:text-lg text-slate-700 italic leading-relaxed m-0 mb-6"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3.5">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-full object-cover object-top border border-[#D4BC8A]"
                    />
                  )}
                  <div>
                    <div className="font-semibold text-sm text-[#24235C]">
                      {item.name}
                    </div>
                    <div className="text-xs text-[#265CAA] font-medium">
                      {item.role}
                    </div>
                    <div className="text-xs text-slate-500">{item.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. CLEAN CONTRAST CLOSURE (Separates cleanly from Dark Footer)
          ========================================================================= */}
      <section
        style={{ backgroundColor: "#F0F4FA", borderTop: "1px solid #E2E8F0" }}
        className="py-14 md:py-18 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="eyebrow-label mb-2">Connect With Sharjah HQ</div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#24235C] mb-2 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Commercial Partnerships, Suppliers &amp; Careers
            </h2>
            <p className="text-slate-600 text-sm sm:text-base m-0">
              Reach the right department directly—from consumer feedback and brand
              collaborations to private label supply and UAE career opportunities.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              className="btn-primary"
              onClick={() => onNavigate("/contact/consumer-brand-collaboration")}
            >
              <span>Contact Commercial Desk</span>
              <ArrowRightIcon size={15} className="btn-arrow" />
            </button>
            <button
              className="btn-outline bg-white"
              onClick={() => onNavigate("/careers")}
            >
              <span>Explore Careers</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
