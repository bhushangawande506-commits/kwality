import { AppRoute } from "../router";
import { ArrowRightIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer
      style={{
        backgroundColor: "#24235C",
        color: "#CBD5E1",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {/* Clean Corporate Top Strip */}
      <div
        style={{
          backgroundColor: "#1B1A46",
          borderTop: "3px solid #265CAA",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
        className="py-7 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
          <div className="flex items-center gap-4">
            <img
              src="/assets/kwality/company/Kwality Logo - White English-01.webp"
              alt="Kwality"
              width={640}
              height={452}
              loading="lazy"
              decoding="async"
              className="h-9 w-auto block shrink-0"
            />
            <div className="border-l border-white/15 pl-4">
              <div
                className="font-bold text-base sm:text-lg text-white leading-tight"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Pure Ice Cream Co. L.L.C.
              </div>
              <div className="text-xs text-[#D4BC8A] mt-0.5">
                Part of the Graviss Group · Established 1977 in Sharjah, UAE
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate("/contact/consumer-brand-collaboration")}
              className="btn-primary text-xs sm:text-sm py-2.5 px-5"
              style={{
                backgroundColor: "#265CAA",
                borderColor: "#D4BC8A",
              }}
            >
              <span>Partner With Us</span>
              <ArrowRightIcon size={14} />
            </button>
            <button
              onClick={() => onNavigate("/brands/other-private-labels")}
              className="bg-transparent text-white text-xs sm:text-sm font-medium py-2.5 px-5 rounded cursor-pointer transition-colors hover:border-[#D4BC8A] hover:text-[#D4BC8A]"
              style={{ border: "1px solid rgba(255, 255, 255, 0.35)" }}
            >
              Other Private Labels
            </button>
          </div>
        </div>
      </div>

      {/* Main 4-Column Corporate Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10">
          {/* Col 1: Corporate Summary */}
          <div className="lg:col-span-4">
            <h4
              className="font-bold text-base text-white mb-4 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              About Pure Ice Cream Co. L.L.C.
            </h4>
            <p className="text-sm text-slate-300/90 leading-relaxed mb-4 mt-0 max-w-sm">
              Established in 1977 in Sharjah, we pioneered commercial ice cream
              manufacturing in the Middle East—crafting pure dairy desserts and
              authentic Indian heritage foods across the Gulf and 20+ export
              markets.
            </p>
            <div className="text-xs text-[#D4BC8A] font-medium tracking-wide">
              9,000+ GCC Retail Outlets · 6,000+ Direct UAE Outlets
            </div>
          </div>

          {/* Col 2: Corporate & Operations */}
          <div className="lg:col-span-3">
            <h4
              className="font-semibold text-sm uppercase tracking-wider text-[#D4BC8A] mb-4 mt-0"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Company &amp; Operations
            </h4>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "About Us", route: "/about" as AppRoute },
                { label: "Our Company", route: "/about/our-company" as AppRoute },
                { label: "Story", route: "/about/story" as AppRoute },
                { label: "Leadership", route: "/about/leadership" as AppRoute },
                {
                  label: "Where We Are Present",
                  route: "/operations-and-infrastructure/where-we-are-present" as AppRoute,
                },
                {
                  label: "New Factory",
                  route: "/operations-and-infrastructure/new-factory" as AppRoute,
                },
                {
                  label: "Distribution Capability",
                  route: "/operations-and-infrastructure/distribution-capability" as AppRoute,
                },
                {
                  label: "Certifications",
                  route: "/operations-and-infrastructure/certifications" as AppRoute,
                },
              ].map((item) => (
                <button
                  key={item.route}
                  onClick={() => onNavigate(item.route)}
                  className="bg-transparent border-0 p-0 text-left text-slate-300 text-xs sm:text-[13px] cursor-pointer hover:text-[#D4BC8A] transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3: Brands & Careers */}
          <div className="lg:col-span-2">
            <h4
              className="font-semibold text-sm uppercase tracking-wider text-[#D4BC8A] mb-4 mt-0"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Brands &amp; People
            </h4>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "Brands Overview", route: "/brands" as AppRoute },
                { label: "Kwality", route: "/brands/kwality" as AppRoute },
                { label: "HERSHEY'S & REESE'S", route: "/brands/hersheys-reeses" as AppRoute },
                { label: "Del Monte", route: "/brands/del-monte" as AppRoute },
                { label: "Baskin Robbins", route: "/brands/baskin-robbins" as AppRoute },
                { label: "Other Private Labels", route: "/brands/other-private-labels" as AppRoute },
                { label: "Careers", route: "/careers" as AppRoute },
              ].map((item) => (
                <button
                  key={item.route}
                  onClick={() => onNavigate(item.route)}
                  className="bg-transparent border-0 p-0 text-left text-slate-300 text-xs sm:text-[13px] cursor-pointer hover:text-[#D4BC8A] transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Col 4: HQ & Enquiry Categories */}
          <div className="lg:col-span-3">
            <h4
              className="font-semibold text-sm uppercase tracking-wider text-[#D4BC8A] mb-4 mt-0"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Head Office &amp; Contact
            </h4>
            <div className="flex flex-col gap-3 text-xs sm:text-[13px] text-slate-300">
              <div className="flex gap-2.5 items-start">
                <MapPinIcon size={15} className="text-[#D4BC8A] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Al Wasit Street, Industrial Area No. 2, Invest Bank Signal,
                  Opposite Caterpillar, Sharjah UAE, PO BOX 6172 SHJ
                </span>
              </div>
              <div className="flex gap-2.5 items-center text-white">
                <PhoneIcon size={14} className="text-[#D4BC8A] shrink-0" />
                <span>+971 65332153</span>
              </div>
              <div className="flex gap-2.5 items-center text-white">
                <MailIcon size={14} className="text-[#D4BC8A] shrink-0" />
                <span>pureices@emirates.net.ae</span>
              </div>
              <div className="pt-3 mt-1 border-t border-white/10 flex flex-col gap-1.5">
                <button
                  onClick={() => onNavigate("/contact/customer-feedback")}
                  className="bg-transparent border-0 p-0 text-left text-xs text-[#D4BC8A] hover:underline cursor-pointer"
                >
                  Customer Feedback
                </button>
                <button
                  onClick={() => onNavigate("/contact/consumer-brand-collaboration")}
                  className="bg-transparent border-0 p-0 text-left text-xs text-[#D4BC8A] hover:underline cursor-pointer"
                >
                  Consumer &amp; Brand Collaboration
                </button>
                <button
                  onClick={() => onNavigate("/contact/supplier-vendor")}
                  className="bg-transparent border-0 p-0 text-left text-xs text-[#D4BC8A] hover:underline cursor-pointer"
                >
                  Supplier &amp; Vendor
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Compliance Bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-slate-400"
          style={{ borderTop: "1px solid rgba(255, 255, 255, 0.1)" }}
        >
          <div>
            © 2026 Pure Ice Cream Co. L.L.C. (Kwality). All Rights Reserved. Part of
            Graviss Group.
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <span className="text-[#D4BC8A]">Pioneer in GCC Since 1977</span>
            <span>HACCP &amp; ISO Quality Standards</span>
            <span>UAE · GCC · 20+ Export Markets</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
