import { AppRoute } from "../router";
import { Reveal } from "../components/motion";
import { ArrowRightIcon } from "../components/Icons";

interface BrandPrivateLabelsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function BrandPrivateLabelsPage({
  onNavigate,
}: BrandPrivateLabelsPageProps) {
  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      {/* Industrial Dark Co-Packing Hero */}
      <section
        style={{ backgroundColor: "#24235C", color: "#FFFFFF" }}
        className="py-14 md:py-20 px-4 sm:px-6 relative overflow-hidden"
      >
        <img
          src="/assets/kwality/gallery/Gulf Food 2013.webp"
          srcSet="/assets/kwality/gallery/Gulf Food 2013-mobile.webp 720w, /assets/kwality/gallery/Gulf Food 2013.webp 1440w"
          sizes="100vw"
          alt="Private Label Contract Manufacturing"
          width={1440}
          height={1080}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-[center_35%] opacity-15"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(110deg, rgba(22,21,58,0.96) 0%, rgba(36,35,92,0.88) 60%, rgba(38,92,170,0.68) 100%)",
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300 mb-6">
              <button
                onClick={() => onNavigate("/")}
                className="bg-transparent border-0 p-0 text-slate-300 hover:text-[#D4BC8A] cursor-pointer"
              >
                Home
              </button>
              <span className="opacity-45">/</span>
              <button
                onClick={() => onNavigate("/brands")}
                className="bg-transparent border-0 p-0 text-slate-300 hover:text-[#D4BC8A] cursor-pointer"
              >
                Brands
              </button>
              <span className="opacity-45">/</span>
              <span className="text-[#D4BC8A] font-medium">
                Other Private Labels
              </span>
            </nav>

            <div className="eyebrow-label-light mb-3">
              Contract Manufacturing &amp; Co-Packing Since 1990
            </div>
            <h1
              className="text-3xl sm:text-5xl font-bold text-white leading-[1.12] mb-4 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Other Private Labels &amp; Turnkey Co-Packing
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-7 max-w-2xl">
              Pure Ice Cream Co. L.L.C. is the largest Private Label ice cream
              manufacturer in the G.C.C.—providing custom dairy formulations,
              continuous extrusion, and cold-chain co-packing for retail groups and
              multinational brands.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                className="btn-primary"
                onClick={() => onNavigate("/contact/supplier-vendor")}
                style={{ borderColor: "#D4BC8A" }}
              >
                <span>Submit Co-Packing Enquiry</span>
                <ArrowRightIcon size={15} className="btn-arrow" />
              </button>
              <button
                onClick={() =>
                  onNavigate("/operations-and-infrastructure/certifications")
                }
                className="py-3 px-6 rounded font-medium text-sm text-white bg-transparent border border-white/40 cursor-pointer hover:bg-white hover:text-[#24235C] transition-colors"
              >
                QA &amp; Certifications
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {[
              { img: "/assets/kwality/bulkpack/3in1.webp", label: "Multi-Flavor Tubs" },
              { img: "/assets/kwality/bulkpack/Pistachio.webp", label: "Nut & Gourmet Tubs" },
              { img: "/assets/kwality/bulkpack/Vanilla.webp", label: "Classic Dairy Bases" },
              {
                img: "/assets/kwality/bulkpack/Malai Pista Kulfi.webp",
                label: "Heritage Formulations",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-md p-4 bg-white/10 border border-white/15 text-center"
              >
                <img
                  src={item.img}
                  alt={item.label}
                  width={360}
                  height={360}
                  decoding="async"
                  className="h-24 w-auto object-contain mx-auto mb-2 drop-shadow-md"
                />
                <div className="text-[11px] font-medium text-[#D4BC8A]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Split + 5-Point Key Credentials Ledger */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <Reveal direction="left">
              <div className="eyebrow-label mb-3">
                Over 30 Years of Co-Packing Excellence
              </div>
              <h2
                className="text-3xl font-bold text-[#24235C] mb-4 mt-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                End-to-End Contract Manufacturing for Leading Brands
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-4">
                Since launching our formal co-packing division in{" "}
                <strong>1990</strong>, Pure Ice Cream Co. L.L.C. has acted as the
                manufacturing backbone for regional hypermarkets, foodservice
                distributors, and international consumer labels.
              </p>
              <p className="text-slate-600 text-base leading-relaxed m-0">
                Our Sharjah plant combines proprietary continuous extrusion lines,
                high-speed cup and cone fillers, and temperature-controlled loading
                bays. In <strong>2019</strong>, our manufacturing capabilities were
                selected for a licensed co-branding partnership with{" "}
                <strong>Warner Bros</strong>.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal direction="right">
              <div className="bg-[#F8FAFC] p-6 sm:p-8 rounded-md border-t-2 border-[#265CAA]">
                <h3
                  className="text-xl font-bold text-[#24235C] mt-0 mb-4"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  Why Brands Partner With Kwality
                </h3>
                <dl className="divide-y divide-slate-200 m-0 text-sm">
                  {[
                    {
                      k: "30+ Years Experience",
                      v: "GCC private label co-packing pioneer since 1990.",
                    },
                    {
                      k: "Turnkey Formulation",
                      v: "Dedicated dairy specialists for bespoke recipe creation.",
                    },
                    {
                      k: "Multi-Format Lines",
                      v: "Sticks, cones, ripple cups, and 120ml to 5L tubs.",
                    },
                    {
                      k: "Licensed Credibility",
                      v: "Proven multinational audit compliance (Warner Bros 2019).",
                    },
                    {
                      k: "Full Cold Chain",
                      v: "Central cold storage and direct refrigerated GCC distribution.",
                    },
                  ].map((row) => (
                    <div key={row.k} className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1">
                      <dt className="sm:col-span-5 font-semibold text-[#24235C]">
                        {row.k}
                      </dt>
                      <dd className="sm:col-span-7 text-slate-600 m-0">{row.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Packaging Formats — 4 Hairline Columns */}
      <section
        className="py-16 md:py-20 px-4 sm:px-6"
        style={{ backgroundColor: "#F0F4FA", borderTop: "1px solid #E2E8F0" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="eyebrow-label mb-2">Packaging Capabilities</div>
            <h2
              className="text-3xl font-bold text-[#24235C] m-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Private Label &amp; Contract Formats
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-300/70 border-t border-b border-slate-300/70 mb-14">
            {[
              {
                title: "Impulse & Novelties",
                formats: "Cones, Sticks, Bars, Water Ices",
                desc: "Automated cone dispensing, chocolate spray lining, and continuous extrusion novelty lines.",
              },
              {
                title: "Cups & Family Tubs",
                formats: "100ml, 120ml, 500ml, 1L, 2L",
                desc: "High-speed filling and sealing with branded lids, foil seals, and in-mold labeling.",
              },
              {
                title: "HoReCa & Catering",
                formats: "4L & 5L Foodservice Tubs",
                desc: "Standardized institutional tubs engineered for parlor displays and banquet kitchens.",
              },
              {
                title: "Dairy Foods & Paneer",
                formats: "Fresh & IQF Paneer Blocks",
                desc: "Contract production of pure cow's milk paneer and dairy foods for retail house brands.",
              },
            ].map((s) => (
              <div
                key={s.title}
                className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#265CAA] mb-2">
                  {s.formats}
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
            ))}
          </div>

          {/* Specialty Ice Cream Varieties Produced (from kwality.ae/private_lable.html) */}
          <div className="mt-14 mb-14">
            <div className="mb-8">
              <div className="eyebrow-label mb-2">Custom R&amp;D Formulations</div>
              <h3
                className="text-2xl font-bold text-[#24235C] mb-2 mt-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Verified Ice Cream Varieties Manufactured for Partners
              </h3>
              <p className="text-sm text-slate-600 m-0">
                Custom product bases documented on kwality.ae across dairy, vegan,
                heritage Indian mithai, high-protein, and keto innovations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  group: "Fruit Based",
                  items: "Chickoo, Choco Dates, Guava, Jackfruit, Litchi, Mango",
                  img: "/assets/kwality/recovered/privatelabel/pvt-fruit-mango.webp",
                },
                {
                  group: "Indian Mithai",
                  items: "Boondi, Gajar Halwa, Gulab Jamun, Malai Peda, Rasmalai",
                  img: "/assets/kwality/recovered/privatelabel/pvt-mithai-gulab-jamun.webp",
                },
                {
                  group: "Non-Dairy (Coconut Base)",
                  items: "Coconut Chocolate, Pineapple, Swirls, Tender Coconut, Vanilla",
                  img: "/assets/kwality/recovered/privatelabel/pvt-nondairy-coconut.webp",
                },
                {
                  group: "Artisan Sorbets",
                  items: "Acai Berry, Mango Sorbet, Raspberry Sorbet",
                  img: "/assets/kwality/recovered/privatelabel/pvt-sorbet-mango.webp",
                },
                {
                  group: "High Protein & Lifestyle",
                  items: "High Protein Ice Cream, Keto Friendly, Low Calorie",
                  img: "/assets/kwality/recovered/privatelabel/pvt-high-protein.webp",
                },
                {
                  group: "Moulded Bars, Keto & Specialty",
                  items: "Biscuit Tulip, Gelato, Kulfi, Sandwich & Keto Tubs",
                  img: "/assets/kwality/recovered/privatelabel/pvt-keto.webp",
                },
              ].map((v) => (
                <div
                  key={v.group}
                  className="bg-white rounded-md border border-slate-200 p-5 flex items-center gap-4"
                >
                  <img
                    src={v.img}
                    alt={v.group}
                    width={64}
                    height={64}
                    loading="lazy"
                    decoding="async"
                    className="w-16 h-16 object-contain shrink-0"
                  />
                  <div>
                    <div
                      className="font-bold text-base text-[#24235C] mb-1"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      {v.group}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed m-0">
                      {v.items}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Step Execution Workflow */}
          <div>
            <h3
              className="text-2xl font-bold text-[#24235C] mb-6 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Turnkey Co-Packing Workflow
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Commercial Brief", desc: "Define target markets, pack formats, and quality parameters." },
                { step: "02", title: "R&D Formulation", desc: "Laboratory dairy trials, flavor matching, and sensory approval." },
                { step: "03", title: "Packaging & QA", desc: "Artwork adaptation, regulatory labeling, and safety audits." },
                { step: "04", title: "Scale & Dispatch", desc: "Continuous manufacturing, blast freezing, and GCC/export delivery." },
              ].map((w) => (
                <div key={w.step} className="bg-white p-6 rounded-md border border-slate-200">
                  <div className="text-xs font-bold text-[#265CAA] mb-1">
                    Step {w.step}
                  </div>
                  <div
                    className="font-bold text-base text-[#24235C] mb-1.5"
                    style={{ fontFamily: "Lora, Georgia, serif" }}
                  >
                    {w.title}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed m-0">
                    {w.desc}
                  </p>
                </div>
              ))}
            </div>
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
              Initiate a Private Label Consultation
            </h2>
            <p className="text-sm text-slate-600 m-0">
              Speak directly with our Sharjah production and procurement desk.
            </p>
          </div>
          <button
            className="btn-primary"
            onClick={() => onNavigate("/contact/supplier-vendor")}
          >
            <span>Submit Co-Packing Enquiry</span>
            <ArrowRightIcon size={15} className="btn-arrow" />
          </button>
        </div>
      </section>
    </div>
  );
}
