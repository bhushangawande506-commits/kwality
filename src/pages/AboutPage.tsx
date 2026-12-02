import { AppRoute } from "../router";
import { Reveal } from "../components/motion";
import PageHero from "../components/PageHero";
import { ArrowRightIcon } from "../components/Icons";
import { getResponsiveSrcSet } from "../utils/responsiveImage";

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      <PageHero
        variant="editorial-split"
        eyebrow="Established 1977 · Sharjah, UAE"
        title="About Pure Ice Cream Co. L.L.C."
        subtitle="Over four decades of pioneering commercial dairy manufacturing and authentic Indian heritage foods across the Middle East and global export markets."
        breadcrumbs={[{ label: "About Us" }, { label: "About" }]}
        onNavigate={onNavigate}
        bgImage="/assets/kwality/gallery/Gulf Food 2019.webp"
        imageAlt="Pure Ice Cream Co. L.L.C. 40th Anniversary Exhibition Showcase"
        objectPosition="object-[center_35%]"
      />

      {/* Company Profile + Key Facts Ledger */}
      <section className="py-16 md:py-22 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <Reveal direction="left">
              <div className="eyebrow-label mb-3">Regional Pioneer</div>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#24235C] leading-tight mb-5 mt-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                The First Ice Cream Factory in the UAE &amp; GCC
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-4">
                Kwality originated in India around 1961 as one of the country&apos;s
                earliest ice cream brands. Expanding internationally in{" "}
                <strong className="text-[#24235C]">1977</strong>, our founders
                established <strong className="text-[#24235C]">Pure Ice Cream Co. L.L.C. (PIC)</strong>{" "}
                in Sharjah—setting up the very first commercial ice cream plant in
                the United Arab Emirates and launching the first locally produced
                brand in the GCC.
              </p>
              <p className="text-slate-600 text-base leading-relaxed mb-7">
                From Sharjah Industrial Area No. 2, operations expanded across Oman,
                Bahrain, Kuwait, Qatar, and Saudi Arabia, and subsequently across
                20+ export destinations in Africa, the UK, Singapore, Hong Kong,
                Mauritius, and the United States.
              </p>

              <div
                className="pl-5 py-1"
                style={{ borderLeft: "3px solid #D4BC8A" }}
              >
                <div
                  className="font-bold text-base text-[#24235C] mb-1"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  Part of the Graviss Group
                </div>
                <p className="text-sm text-slate-600 leading-relaxed m-0">
                  Founded in 1945 by Late Mr. I K Ghai, the Mumbai-based{" "}
                  <strong>Graviss Group</strong> assumed strategic management in
                  2009—bringing hospitality and dairy leadership across manufacturing
                  facilities in India, the UAE, and the UK.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Crisp Hairline Corporate Ledger (Zero Box Borders) */}
          <div className="lg:col-span-5">
            <Reveal direction="right">
              <div className="bg-[#F8FAFC] p-6 sm:p-8 rounded-md border-t-2 border-[#24235C]">
                <h3
                  className="text-xl font-bold text-[#24235C] mt-0 mb-5"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  Corporate Essentials
                </h3>
                <dl className="divide-y divide-slate-200 m-0 text-sm">
                  {[
                    { k: "Legal Entity", v: "Pure Ice Cream Co. L.L.C." },
                    { k: "Parent Group", v: "Graviss Group (Mumbai, India)" },
                    { k: "UAE Founding", v: "1977 · Sharjah, UAE" },
                    {
                      k: "Headquarters",
                      v: "Al Wasit Street, Industrial Area No. 2, PO Box 6172, Sharjah",
                    },
                    {
                      k: "Direct Reach",
                      v: "6,000+ UAE outlets · 9,000+ GCC outlets",
                    },
                    { k: "Export Footprint", v: "20+ countries globally" },
                    {
                      k: "Co-Packing Status",
                      v: "GCC's largest Private Label ice cream producer",
                    },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3"
                    >
                      <dt className="sm:col-span-4 font-semibold text-[#24235C]">
                        {row.k}
                      </dt>
                      <dd className="sm:col-span-8 text-slate-600 m-0">{row.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Guiding Principles — Editorial Numbered Columns (Zero Emojis / Zero Boxes) */}
      <section className="py-16 md:py-20 px-4 sm:px-6" style={{ backgroundColor: "#F0F4FA" }}>
        <div className="max-w-7xl mx-auto">
          <Reveal direction="up">
            <div className="mb-12 max-w-2xl">
              <div className="eyebrow-label mb-3">Our Guiding Principles</div>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#24235C] m-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Values Forged Across Four Decades
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: "01",
                title: "Quality & Purity",
                desc: "Using pure cow's milk and natural ingredients—from Malai Pista Kulfi (1978) to fresh paneer crafted with zero artificial binders.",
              },
              {
                num: "02",
                title: "People-First Culture",
                desc: "Treating employees and partners as family, reflected in team members serving 22 to 43 years with Pure Ice Cream Co.",
              },
              {
                num: "03",
                title: "Enduring Partnerships",
                desc: "Multi-decade distribution bonds including INTERCOL in Bahrain (since 1970) and Al Seer in Oman (since 2010).",
              },
              {
                num: "04",
                title: "Continuous Innovation",
                desc: "First in the Gulf to introduce Push Up Ripple, Cassata, low-calorie ice cream, frozen paneer, and licensed novelties.",
              },
            ].map((v, idx) => (
              <Reveal key={v.title} direction="up" delay={idx * 70}>
                <div className="pt-5 border-t-2 border-[#265CAA] h-full">
                  <div
                    className="text-xs font-bold text-[#265CAA] tracking-widest mb-2"
                    style={{ fontFamily: "Poppins, sans-serif" }}
                  >
                    {v.num}
                  </div>
                  <h3
                    className="text-xl font-bold text-[#24235C] mb-2.5 mt-0"
                    style={{ fontFamily: "Lora, Georgia, serif" }}
                  >
                    {v.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed m-0">
                    {v.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Editorial Directory to Sub-Pages */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <div className="eyebrow-label mb-2">Continue Exploring</div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#24235C] m-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Inside Kwality &amp; Pure Ice Cream Co.
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {[
              {
                tag: "Purpose & Strategy",
                title: "Our Company",
                desc: "Mission & Vision statements, core business verticals, and Graviss Group stewardship.",
                route: "/about/our-company" as AppRoute,
                img: "/assets/kwality/gallery/Gulf Foods-03.webp",
              },
              {
                tag: "1961 – 1977 – Present",
                title: "Story",
                desc: "Interactive chronological timeline of 19 milestones and our international Gulfood exhibition archive.",
                route: "/about/story" as AppRoute,
                img: "/assets/kwality/gallery/Gulf Food 2018.webp",
              },
              {
                tag: "Governance",
                title: "Leadership",
                desc: "Executive leadership and senior functional heads driving operations across the UAE, GCC, and UK.",
                route: "/about/leadership" as AppRoute,
                img: "/assets/kwality/leadership/vikram-seth.webp",
              },
            ].map((item) => (
              <button
                key={item.route}
                onClick={() => onNavigate(item.route)}
                className="w-full py-6 bg-transparent border-0 text-left cursor-pointer grid grid-cols-1 md:grid-cols-12 gap-5 items-center group"
              >
                <div className="md:col-span-3">
                  <div className="editorial-img-frame h-36 md:h-28">
                    <img
                      src={item.img}
                      srcSet={getResponsiveSrcSet(item.img)}
                      sizes="(max-width: 768px) 100vw, 25vw"
                      alt={item.title}
                      width={item.title === "Leadership" ? 480 : 1440}
                      height={item.title === "Leadership" ? 480 : 1080}
                      loading="lazy"
                      decoding="async"
                      className={
                        item.title === "Leadership" ? "object-top" : "object-center"
                      }
                    />
                  </div>
                </div>
                <div className="md:col-span-7">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#265CAA] mb-1">
                    {item.tag}
                  </div>
                  <div
                    className="text-2xl font-bold text-[#24235C] group-hover:text-[#265CAA] transition-colors mb-1"
                    style={{ fontFamily: "Lora, Georgia, serif" }}
                  >
                    {item.title}
                  </div>
                  <p className="text-sm text-slate-600 m-0 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="md:col-span-2 flex md:justify-end">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#265CAA] group-hover:gap-3 transition-all">
                    <span>Open</span>
                    <ArrowRightIcon size={15} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
