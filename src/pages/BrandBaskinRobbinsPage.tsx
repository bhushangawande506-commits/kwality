import { AppRoute } from "../router";
import { Reveal } from "../components/motion";
import DemoNotice from "../components/DemoNotice";
import { ArrowRightIcon, ImageFrameIcon } from "../components/Icons";

interface BrandBaskinRobbinsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function BrandBaskinRobbinsPage({
  onNavigate,
}: BrandBaskinRobbinsPageProps) {
  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      {/* Navy & Signature Magenta Editorial Split Hero */}
      <section
        style={{
          background:
            "linear-gradient(125deg, #24235C 0%, #5B246C 55%, #C33F97 100%)",
          color: "#FFFFFF",
        }}
        className="py-14 md:py-22 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-pink-100/80 mb-6">
              <button
                onClick={() => onNavigate("/")}
                className="bg-transparent border-0 p-0 text-pink-100/80 hover:text-[#D4BC8A] cursor-pointer"
              >
                Home
              </button>
              <span className="opacity-45">/</span>
              <button
                onClick={() => onNavigate("/brands")}
                className="bg-transparent border-0 p-0 text-pink-100/80 hover:text-[#D4BC8A] cursor-pointer"
              >
                Brands
              </button>
              <span className="opacity-45">/</span>
              <span className="text-[#D4BC8A] font-medium">Baskin Robbins</span>
            </nav>

            <div className="eyebrow-label-light mb-3">
              Graviss Group Ecosystem · Illustrative Demo
            </div>
            <h1
              className="text-3xl sm:text-5xl font-bold text-white leading-[1.12] mb-4 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Baskin Robbins
            </h1>
            <p className="text-base sm:text-lg text-pink-50/90 leading-relaxed mb-7 max-w-2xl">
              Dedicated showcase celebrating iconic scoop-parlor flavor heritage
              and shared frozen-dessert excellence aligned with the wider Graviss
              Group network.
            </p>
            <button
              className="btn-primary"
              onClick={() => onNavigate("/about/our-company")}
              style={{ backgroundColor: "#265CAA", borderColor: "#D4BC8A" }}
            >
              <span>Our Company &amp; Group Context</span>
              <ArrowRightIcon size={15} className="btn-arrow" />
            </button>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-md p-8 bg-white/95 text-center shadow-lg">
              <img
                src="/assets/kwality/recovered/company/graviss-baskin-robbins.webp"
                alt="Baskin Robbins Logo"
                width={600}
                height={600}
                fetchPriority="high"
                decoding="async"
                className="h-32 w-auto object-contain mx-auto mb-3"
              />
              <div className="text-xs text-slate-500">
                Graviss Group Foods Ecosystem (kwality.ae)
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-18 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <DemoNotice
              label="Graviss Group &amp; Brand Context"
              message="Verified from kwality.ae/graviss_group.html: The Graviss Group manages Baskin Robbins ice creams in India &amp; UK alongside Kwality Ice Cream in the Middle East &amp; UK. Specific UAE/GCC Pure Ice Cream Co. L.L.C. commercial copy for this brand page remains subject to client confirmation."
            />
          </div>

          {/* Asymmetric Context Split + 3 Vertical Accent Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-14">
            <div className="lg:col-span-5">
              <Reveal direction="left">
                <div className="eyebrow-label mb-2">Brand Positioning</div>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-[#24235C] mb-3 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  Parlor Craftsmanship &amp; Regional Hospitality Alignment
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed m-0">
                  Designed to present Baskin Robbins&apos; multi-flavor scoop
                  heritage, celebration ice cream cakes, and take-home packs within
                  the corporate brand showcase.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
              {[
                {
                  tag: "PARLOR EXPERIENCE",
                  title: "Classic & Seasonal Scoops",
                  desc: "Illustrative showcase for iconic multi-flavor scoop selections, waffle cones, and handcrafted sundae formats.",
                },
                {
                  tag: "CELEBRATIONS",
                  title: "Ice Cream Cakes & Specialty Tubs",
                  desc: "Illustrative showcase for festive ice cream cakes, pre-packed quarts, and family gifting options.",
                },
                {
                  tag: "GROUP HERITAGE",
                  title: "Graviss Group Frozen Dairy Legacy",
                  desc: "Aligned with Graviss Group's multi-generational expertise in ice cream manufacturing, cold chain, and hospitality across South Asia and the Gulf.",
                },
              ].map((item) => (
                <div key={item.title} className="py-5 pl-4 border-l-2 border-[#C33F97]">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-[#C33F97] mb-1">
                    {item.tag}
                  </div>
                  <h3
                    className="text-lg font-bold text-[#24235C] mb-1 mt-0"
                    style={{ fontFamily: "Lora, Georgia, serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed m-0">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="demo-slot-frame">
            <ImageFrameIcon size={24} className="mx-auto mb-3 text-slate-400" />
            <div className="text-sm font-semibold text-[#24235C] mb-1">
              Baskin Robbins Approved Brand Gallery &amp; Flavor Lineup Slot
            </div>
            <div className="text-xs text-slate-500">
              Reserved for official client-supplied parlor imagery and approved
              relationship copy.
            </div>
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
              Connect Regarding Our Brand Portfolio
            </h2>
            <p className="text-sm text-slate-600 m-0">
              Reach our Consumer &amp; Brand Collaboration desk or return to Brands.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              className="btn-primary"
              onClick={() => onNavigate("/contact/consumer-brand-collaboration")}
            >
              <span>Brand Collaboration Enquiry</span>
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
