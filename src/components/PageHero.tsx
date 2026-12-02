import { AppRoute } from "../router";
import { Reveal } from "./motion";
import { getResponsiveSrcSet } from "../utils/responsiveImage";

interface BreadcrumbItem {
  label: string;
  route?: AppRoute;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs?: BreadcrumbItem[];
  onNavigate: (route: AppRoute) => void;
  bgImage?: string;
  variant?: "editorial-split" | "fullbleed-dark" | "clean-light";
  imageAlt?: string;
  objectPosition?: string;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  onNavigate,
  bgImage,
  variant = "fullbleed-dark",
  imageAlt = "",
  objectPosition = "object-center",
}: PageHeroProps) {
  const responsiveSrcSet = getResponsiveSrcSet(bgImage);
  const renderBreadcrumbs = (isLight: boolean) =>
    breadcrumbs &&
    breadcrumbs.length > 0 && (
      <nav
        aria-label="Breadcrumb"
        className={`flex flex-wrap items-center gap-2 text-xs mb-6 ${
          isLight ? "text-slate-500" : "text-slate-300"
        }`}
      >
        <button
          onClick={() => onNavigate("/")}
          className={`bg-transparent border-0 p-0 cursor-pointer transition-colors ${
            isLight
              ? "text-slate-500 hover:text-[#265CAA]"
              : "text-slate-300 hover:text-[#D4BC8A]"
          }`}
        >
          Home
        </button>
        {breadcrumbs.map((bc, idx) => (
          <span key={bc.label} className="inline-flex items-center gap-2">
            <span className="opacity-45">/</span>
            {bc.route && idx < breadcrumbs.length - 1 ? (
              <button
                onClick={() => onNavigate(bc.route!)}
                className={`bg-transparent border-0 p-0 cursor-pointer transition-colors ${
                  isLight
                    ? "text-slate-500 hover:text-[#265CAA]"
                    : "text-slate-300 hover:text-[#D4BC8A]"
                }`}
              >
                {bc.label}
              </button>
            ) : (
              <span
                className="font-medium"
                style={{ color: isLight ? "#24235C" : "#D4BC8A" }}
              >
                {bc.label}
              </span>
            )}
          </span>
        ))}
      </nav>
    );

  // VARIANT 1: Clean White / Alabaster Architectural Masthead (Almarai / Magnum Leadership style)
  if (variant === "clean-light") {
    return (
      <section className="bg-white border-b border-slate-200 pt-10 pb-12 md:pt-14 md:pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {renderBreadcrumbs(true)}
          <Reveal direction="fade">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <div className="eyebrow-label mb-3">{eyebrow}</div>
                <h1
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#24235C] leading-[1.12] m-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {title}
                </h1>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base text-slate-600 leading-relaxed m-0">
                  {subtitle}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  // VARIANT 2: Editorial 50/50 Split Hero (Edge-to-Edge Image)
  if (variant === "editorial-split" && bgImage) {
    return (
      <section
        style={{ backgroundColor: "#24235C", color: "#FFFFFF" }}
        className="relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 px-4 sm:px-6 lg:pr-12 py-12 md:py-16 flex flex-col justify-center">
            {renderBreadcrumbs(false)}
            <Reveal direction="fade">
              <div className="eyebrow-label-light mb-3">{eyebrow}</div>
              <h1
                className="text-3xl sm:text-4xl lg:text-[2.9rem] font-bold text-white leading-[1.14] mb-4 mt-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                {title}
              </h1>
              <p className="text-base text-slate-200 leading-relaxed m-0 max-w-xl">
                {subtitle}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[340px]">
            <img
              src={bgImage}
              srcSet={responsiveSrcSet}
              sizes="(max-width: 1024px) 100vw, 42vw"
              alt={imageAlt || title}
              width={1440}
              height={1080}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className={`w-full h-full object-cover ${objectPosition} block`}
            />
            <div
              className="hidden lg:block absolute inset-y-0 left-0 w-24 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to right, #24235C 0%, rgba(36, 35, 92, 0) 100%)",
              }}
            />
          </div>
        </div>
      </section>
    );
  }

  // VARIANT 3: Full-Bleed Atmospheric Photography Header
  return (
    <section
      style={{
        backgroundColor: "#24235C",
        color: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
      }}
      className="py-12 md:py-20 px-4 sm:px-6"
    >
      {bgImage && (
        <>
          <img
            src={bgImage}
            srcSet={responsiveSrcSet}
            sizes="100vw"
            alt={imageAlt || title}
            width={1440}
            height={1080}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover ${objectPosition}`}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg, rgba(24, 23, 64, 0.94) 0%, rgba(36, 35, 92, 0.84) 55%, rgba(36, 35, 92, 0.62) 100%)",
            }}
          />
        </>
      )}

      <div className="relative z-10 max-w-7xl mx-auto">
        {renderBreadcrumbs(false)}
        <Reveal direction="fade">
          <div className="max-w-3xl">
            <div className="eyebrow-label-light mb-3">{eyebrow}</div>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.13] mb-4 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              {title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed m-0 max-w-2xl">
              {subtitle}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
