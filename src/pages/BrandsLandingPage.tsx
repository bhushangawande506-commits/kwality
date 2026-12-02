import { AppRoute } from "../router";
import { BRANDS_PORTFOLIO } from "../data/corporateData";
import { Reveal } from "../components/motion";
import PageHero from "../components/PageHero";
import { ArrowRightIcon } from "../components/Icons";

interface BrandsLandingPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function BrandsLandingPage({
  onNavigate,
}: BrandsLandingPageProps) {
  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      <PageHero
        variant="clean-light"
        eyebrow="Portfolio Architecture · Five Brand Pillars"
        title="Our Brands"
        subtitle="Spanning our flagship Gulf dairy pioneer Kwality, partner brand showcases, and the GCC's largest Private Label contract manufacturing platform."
        breadcrumbs={[{ label: "Brands" }]}
        onNavigate={onNavigate}
      />

      {/* Editorial Alternating Brand Bands (No Repeated Box Cards) */}
      <section className="divide-y divide-slate-200 border-t border-slate-200">
        {BRANDS_PORTFOLIO.map((brand, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={brand.slug}
              style={{ backgroundColor: isEven ? "#FFFFFF" : "#F8FAFC" }}
              className="py-12 md:py-16 px-4 sm:px-6"
            >
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Visual Stage */}
                <div
                  className={`lg:col-span-5 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Reveal direction={isEven ? "right" : "left"}>
                    <div
                      className="rounded-md p-8 sm:p-10 flex items-center justify-center min-h-[220px] sm:min-h-[260px] overflow-hidden"
                      style={{
                        backgroundColor: brand.bgTint,
                        borderTop: `3px solid ${brand.accentColor}`,
                      }}
                    >
                      {brand.heroImage ? (
                        <img
                          src={brand.heroImage}
                          alt={brand.name}
                          width={360}
                          height={360}
                          loading="lazy"
                          decoding="async"
                          className="max-h-48 w-auto object-contain drop-shadow-lg"
                        />
                      ) : (
                        <div className="text-center">
                          <div
                            className="text-3xl font-bold mb-1"
                            style={{
                              fontFamily: "Lora, Georgia, serif",
                              color: brand.accentColor,
                            }}
                          >
                            {brand.name}
                          </div>
                          <div className="text-xs text-slate-500">
                            Dedicated Brand Page · Asset Slot
                          </div>
                        </div>
                      )}
                    </div>
                  </Reveal>
                </div>

                {/* Editorial Copy */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Reveal direction={isEven ? "left" : "right"}>
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span
                        className="text-xs font-bold uppercase tracking-widest"
                        style={{ color: brand.accentColor }}
                      >
                        0{idx + 1} · {brand.categoryLabel}
                      </span>
                      {brand.isIllustrativeDemo && (
                        <span className="text-[11px] font-medium text-slate-400">
                          · Illustrative Demo
                        </span>
                      )}
                    </div>

                    <h2
                      className="text-3xl sm:text-4xl font-bold text-[#24235C] mb-2 mt-0"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      {brand.name}
                    </h2>

                    <div
                      className="text-sm font-medium italic mb-4"
                      style={{ color: brand.accentColor }}
                    >
                      {brand.tagline}
                    </div>

                    <p className="text-slate-600 text-base leading-relaxed mb-4 max-w-2xl">
                      {brand.summary}
                    </p>

                    <div className="text-xs text-slate-500 mb-6">
                      {brand.verifiedStatusNote}
                    </div>

                    <button
                      className="btn-primary"
                      onClick={() => onNavigate(brand.route)}
                      style={{
                        backgroundColor: brand.accentColor,
                        borderColor: brand.accentColor,
                      }}
                    >
                      <span>Explore {brand.name}</span>
                      <ArrowRightIcon size={15} className="btn-arrow" />
                    </button>
                  </Reveal>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
