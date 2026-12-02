import { useState } from "react";
import { AppRoute } from "../router";
import { MILESTONES, GALLERY_ITEMS } from "../data/kwalityData";
import { Reveal } from "../components/motion";
import PageHero from "../components/PageHero";
import { ArrowRightIcon } from "../components/Icons";
import { getResponsiveSrcSet } from "../utils/responsiveImage";

interface StoryPageProps {
  onNavigate: (route: AppRoute) => void;
}

type EraFilter = "all" | "1977-1987" | "1990-2009" | "2011-2021";
type GalleryFilter = "all" | "Gulfood" | "Events";

export default function StoryPage({ onNavigate }: StoryPageProps) {
  const [eraFilter, setEraFilter] = useState<EraFilter>("all");
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>("all");

  const filteredMilestones = MILESTONES.filter((m) => {
    const yr = parseInt(m.year, 10);
    if (eraFilter === "1977-1987") return yr <= 1987;
    if (eraFilter === "1990-2009") return yr >= 1990 && yr <= 2009;
    if (eraFilter === "2011-2021") return yr >= 2011;
    return true;
  });

  const filteredGallery =
    galleryFilter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === galleryFilter);

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      <PageHero
        variant="fullbleed-dark"
        eyebrow="1961 Origins · 1977 UAE Launch · Present"
        title="Our Story &amp; Milestones"
        subtitle="Tracing Pure Ice Cream Co. L.L.C. from the Gulf's first ice cream factory in Sharjah to regional dairy and private label leadership."
        breadcrumbs={[
          { label: "About Us", route: "/about" },
          { label: "Story" },
        ]}
        onNavigate={onNavigate}
        bgImage="/assets/kwality/gallery/Gulf Food 2016.webp"
        imageAlt="Gulfood Exhibition Showcase"
        objectPosition="object-[center_35%]"
      />

      {/* Origin Chapter Split */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <Reveal direction="left">
              <div className="eyebrow-label mb-3">Heritage Chapter</div>
              <h2
                className="text-3xl font-bold text-[#24235C] mb-4 mt-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                From India&apos;s Ice Cream Roots to the Gulf&apos;s First Creamery
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-4">
                Started around <strong>1961</strong>, Kwality became India&apos;s
                oldest and largest ice cream brand until <strong>1995</strong>, when
                the Group entered a strategic alliance with Unilever to form
                &lsquo;Kwality Walls&rsquo; exclusively for the Indian domestic market.
              </p>
              <p className="text-slate-600 text-base leading-relaxed m-0">
                Earlier, in <strong>1977</strong>, our founders established{" "}
                <strong>Pure Ice Cream Co. L.L.C.</strong> in the United Arab
                Emirates—building the first commercial ice cream factory in the UAE
                and launching Kwality across the GCC as an independent regional pioneer.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal direction="right">
              <div className="editorial-img-frame aspect-[4/3]">
                <img
                  src="/assets/kwality/gallery/Gulf Food 2018.webp"
                  srcSet={getResponsiveSrcSet("/assets/kwality/gallery/Gulf Food 2018.webp")}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  alt="Kwality Heritage Exhibition"
                  width={1440}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: "center 35%" }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Editorial Vertical Timeline Rail (Zero Clunky Cards) */}
      <section
        className="py-16 md:py-22 px-4 sm:px-6"
        style={{ backgroundColor: "#F0F4FA", borderTop: "1px solid #E2E8F0" }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Era Controls */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="eyebrow-label mb-3">1977 – 2021</div>
            <h2
              className="text-3xl font-bold text-[#24235C] mb-3 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Milestones of Regional Firsts
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              All 19 documented corporate milestones preserved from Pure Ice Cream Co.
              L.L.C. records. Filter by era below.
            </p>

            <div className="flex flex-wrap lg:flex-col gap-2">
              {[
                { key: "all" as EraFilter, label: `All Milestones (${MILESTONES.length})` },
                { key: "1977-1987" as EraFilter, label: "1977–1987 · Gulf Pioneers" },
                { key: "1990-2009" as EraFilter, label: "1990–2009 · Expansion" },
                { key: "2011-2021" as EraFilter, label: "2011–2021 · Modernization" },
              ].map((tab) => {
                const active = eraFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setEraFilter(tab.key)}
                    className="px-4 py-2.5 rounded text-left text-xs sm:text-sm font-medium cursor-pointer transition-all"
                    style={{
                      backgroundColor: active ? "#24235C" : "#FFFFFF",
                      color: active ? "#D4BC8A" : "#475569",
                      border: active ? "1px solid #24235C" : "1px solid #CBD5E1",
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Continuous Hairline Timeline */}
          <div className="lg:col-span-8">
            <div className="relative pl-6 sm:pl-10 border-l-2 border-[#265CAA]/25 space-y-8">
              {filteredMilestones.map((m) => (
                <div key={m.year + m.title} className="relative">
                  <span
                    className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3 h-3 rounded-full bg-[#265CAA] ring-4 ring-[#F0F4FA]"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 mb-1">
                    <span
                      className="text-xl font-bold text-[#265CAA]"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      {m.year}
                    </span>
                    <h3
                      className="text-lg font-bold text-[#24235C] m-0"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      {m.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed m-0">
                    {m.description}
                  </p>
                </div>
              ))}

              {/* Next Chapter Placeholder */}
              <div className="relative pt-4">
                <span
                  className="absolute -left-[31px] sm:-left-[47px] top-5 w-3 h-3 rounded-full bg-[#D4BC8A] ring-4 ring-[#F0F4FA]"
                  aria-hidden="true"
                />
                <div className="demo-footnote">
                  <strong className="text-[#24235C] block mb-0.5">
                    2022–Present · Next Chapter (Illustrative Slot)
                  </strong>
                  Reserved for verified post-2021 corporate milestones and New Factory
                  commissioning updates.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Exhibition & Corporate Events Gallery */}
      <section className="py-16 md:py-22 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-5 border-b border-slate-200">
            <div>
              <div className="eyebrow-label mb-2">Visual Archive</div>
              <h2
                className="text-3xl font-bold text-[#24235C] m-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Gulfood Exhibitions &amp; Corporate Events
              </h2>
            </div>
            <div className="flex gap-2">
              {(["all", "Gulfood", "Events"] as GalleryFilter[]).map((gf) => (
                <button
                  key={gf}
                  onClick={() => setGalleryFilter(gf)}
                  className="px-4 py-2 rounded text-xs font-semibold cursor-pointer transition-colors"
                  style={{
                    backgroundColor: galleryFilter === gf ? "#24235C" : "#F8FAFC",
                    color: galleryFilter === gf ? "#D4BC8A" : "#475569",
                    border: "1px solid #CBD5E1",
                  }}
                >
                  {gf === "all" ? `All (${GALLERY_ITEMS.length})` : gf}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredGallery.map((item) => (
              <figure key={item.img} className="m-0 group">
                <div className="editorial-img-frame aspect-[4/3] mb-2.5">
                  <img
                    src={item.img}
                    srcSet={getResponsiveSrcSet(item.img)}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    alt={item.title}
                    width={1440}
                    height={1080}
                    loading="lazy"
                    decoding="async"
                    style={{
                      objectPosition:
                        item.category === "Events" ? "center 20%" : "center 35%",
                    }}
                  />
                </div>
                <figcaption>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#265CAA]">
                    {item.year}
                  </div>
                  <div
                    className="font-semibold text-sm text-[#24235C]"
                    style={{ fontFamily: "Lora, Georgia, serif" }}
                  >
                    {item.title}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Link Band */}
      <section
        style={{ backgroundColor: "#F8FAFC", borderTop: "1px solid #E2E8F0" }}
        className="py-12 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2
              className="text-2xl font-bold text-[#24235C] mb-1 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Meet the Leadership Carrying Our Story Forward
            </h2>
            <p className="text-sm text-slate-600 m-0">
              Explore our management roster and regional footprint.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              className="btn-primary"
              onClick={() => onNavigate("/about/leadership")}
            >
              <span>Executive Leadership</span>
              <ArrowRightIcon size={15} className="btn-arrow" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
