import { useState, useEffect, useRef } from "react";
import { AppRoute } from "../router";
import { ArrowRightIcon, MailIcon, PhoneIcon } from "./Icons";

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

interface SubNavItem {
  label: string;
  route: AppRoute;
  desc?: string;
}

interface NavGroup {
  id: string;
  label: string;
  route?: AppRoute;
  matchPrefixes: string[];
  children?: SubNavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: "home",
    label: "Home",
    route: "/",
    matchPrefixes: ["/"],
  },
  {
    id: "about",
    label: "About Us",
    route: "/about",
    matchPrefixes: ["/about"],
    children: [
      { label: "About", route: "/about", desc: "Corporate profile & heritage overview" },
      { label: "Our Company", route: "/about/our-company", desc: "Mission, Vision & Graviss Group" },
      { label: "Story", route: "/about/story", desc: "1977–Present milestones & archive" },
      { label: "Leadership", route: "/about/leadership", desc: "Executive & management roster" },
    ],
  },
  {
    id: "operations",
    label: "Operations & Infrastructure",
    route: "/operations-and-infrastructure/where-we-are-present",
    matchPrefixes: ["/operations-and-infrastructure"],
    children: [
      {
        label: "Where We Are Present",
        route: "/operations-and-infrastructure/where-we-are-present",
        desc: "UAE, GCC & 20+ export countries",
      },
      {
        label: "New Factory",
        route: "/operations-and-infrastructure/new-factory",
        desc: "Manufacturing expansion & lines",
      },
      {
        label: "Distribution Capability",
        route: "/operations-and-infrastructure/distribution-capability",
        desc: "Unbroken cold-chain logistics",
      },
      {
        label: "Certifications",
        route: "/operations-and-infrastructure/certifications",
        desc: "Food safety, Halal & QA systems",
      },
    ],
  },
  {
    id: "brands",
    label: "Brands",
    route: "/brands",
    matchPrefixes: ["/brands"],
    children: [
      { label: "All Brands Overview", route: "/brands", desc: "Our five brand pillars" },
      { label: "Kwality", route: "/brands/kwality", desc: "Ice cream, kulfi & dairy foods" },
      { label: "HERSHEY'S & REESE'S", route: "/brands/hersheys-reeses", desc: "Chocolate & peanut butter treats" },
      { label: "Del Monte", route: "/brands/del-monte", desc: "Fruit heritage & quality portfolio" },
      { label: "Baskin Robbins", route: "/brands/baskin-robbins", desc: "Parlor legacy & group alignment" },
      { label: "Other Private Labels", route: "/brands/other-private-labels", desc: "GCC #1 co-packing partner" },
    ],
  },
  {
    id: "careers",
    label: "Careers",
    route: "/careers",
    matchPrefixes: ["/careers"],
  },
  {
    id: "contact",
    label: "Contact Us",
    route: "/contact/customer-feedback",
    matchPrefixes: ["/contact"],
    children: [
      {
        label: "Customer Feedback",
        route: "/contact/customer-feedback",
        desc: "Consumer care & product quality",
      },
      {
        label: "Consumer & Brand Collaboration",
        route: "/contact/consumer-brand-collaboration",
        desc: "Trade, partnerships & creator collabs",
      },
      {
        label: "Supplier & Vendor",
        route: "/contact/supplier-vendor",
        desc: "Procurement & co-packing inquiries",
      },
    ],
  },
];

export default function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const isGroupActive = (group: NavGroup) => {
    if (group.id === "home") return currentRoute === "/";
    return group.matchPrefixes.some((p) => currentRoute.startsWith(p));
  };

  const handleNav = (route: AppRoute) => {
    onNavigate(route);
    setOpenDropdown(null);
    setMenuOpen(false);
  };

  return (
    <header
      ref={navRef}
      style={{
        backgroundColor: "#24235C",
        borderBottom: "1px solid rgba(212, 188, 138, 0.22)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: scrolled
          ? "0 8px 28px rgba(18, 17, 50, 0.28)"
          : "0 2px 12px rgba(18, 17, 50, 0.12)",
        transition: "box-shadow 0.25s ease",
      }}
    >
      {/* Top Corporate Strip — Clean, Minimal, Zero Emojis */}
      <div
        style={{
          backgroundColor: "#1B1A46",
          color: "#CBD5E1",
          borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
        }}
        className="hidden sm:block px-4 sm:px-6 py-1.5 text-[11px]"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
          <div className="flex items-center gap-2.5 text-slate-300">
            <span className="font-medium text-white">Pure Ice Cream Co. L.L.C.</span>
            <span className="opacity-35">|</span>
            <span>Part of Graviss Group</span>
            <span className="opacity-35">|</span>
            <span className="text-[#D4BC8A]">Sharjah, UAE · Est. 1977</span>
          </div>
          <div className="flex items-center gap-5 text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <PhoneIcon size={12} className="text-[#D4BC8A]" />
              <span>+971 65332153</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MailIcon size={12} className="text-[#D4BC8A]" />
              <span>pureices@emirates.net.ae</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          className="flex items-center justify-between transition-all duration-200"
          style={{ height: scrolled ? "64px" : "72px" }}
        >
          {/* Official Kwality Brand Mark — Unboxed Editorial Lockup */}
          <button
            onClick={() => handleNav("/")}
            className="bg-transparent border-0 p-0 cursor-pointer flex items-center gap-3.5 shrink-0"
          >
            <img
              src="/assets/kwality/company/Kwality Logo - White English-01.webp"
              alt="Kwality Logo"
              width={640}
              height={452}
              decoding="async"
              className="w-auto object-contain block transition-all duration-200"
              style={{ height: scrolled ? "34px" : "38px" }}
            />
            <div className="text-left border-l border-white/15 pl-3">
              <div
                className="font-bold text-base sm:text-lg text-white leading-none tracking-wide"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                KWALITY
              </div>
              <div className="text-[10px] text-[#D4BC8A] font-medium tracking-[0.14em] uppercase mt-1">
                Pure Ice Cream Co. L.L.C.
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-6"
            aria-label="Primary navigation"
          >
            {NAV_GROUPS.map((group) => {
              const active = isGroupActive(group);
              const isOpen = openDropdown === group.id;
              const hasChildren = Boolean(group.children && group.children.length > 0);

              return (
                <div
                  key={group.id}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenDropdown(group.id)}
                  onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                >
                  <button
                    onClick={() => {
                      if (hasChildren) {
                        setOpenDropdown(isOpen ? null : group.id);
                      } else if (group.route) {
                        handleNav(group.route);
                      }
                    }}
                    aria-expanded={hasChildren ? isOpen : undefined}
                    className="bg-transparent border-0 cursor-pointer py-2 text-[13.5px] font-medium flex items-center gap-1.5 transition-colors relative whitespace-nowrap"
                    style={{
                      color: active || isOpen ? "#D4BC8A" : "#FFFFFF",
                      fontFamily: "Poppins, sans-serif",
                    }}
                  >
                    <span>{group.label}</span>
                    {hasChildren && (
                      <svg
                        className={`w-3.5 h-3.5 opacity-75 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                    <span
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D4BC8A] transition-transform duration-200 origin-left"
                      style={{ transform: active ? "scaleX(1)" : "scaleX(0)" }}
                    />
                  </button>

                  {hasChildren && isOpen && (
                    <div
                      className="absolute left-0 top-full pt-2.5 w-72 z-50"
                      role="menu"
                    >
                      <div
                        className="rounded-md p-2 shadow-2xl"
                        style={{
                          backgroundColor: "#1B1A46",
                          border: "1px solid rgba(212, 188, 138, 0.25)",
                        }}
                      >
                        {group.children!.map((sub) => {
                          const subActive = currentRoute === sub.route;
                          return (
                            <button
                              key={sub.route}
                              onClick={() => handleNav(sub.route)}
                              role="menuitem"
                              className="w-full text-left px-3.5 py-2.5 rounded border-0 cursor-pointer transition-colors block"
                              style={{
                                backgroundColor: subActive
                                  ? "rgba(38, 92, 170, 0.4)"
                                  : "transparent",
                              }}
                              onMouseEnter={(e) => {
                                if (!subActive)
                                  e.currentTarget.style.backgroundColor =
                                    "rgba(255, 255, 255, 0.06)";
                              }}
                              onMouseLeave={(e) => {
                                if (!subActive)
                                  e.currentTarget.style.backgroundColor = "transparent";
                              }}
                            >
                              <div
                                className="text-[13px] font-semibold"
                                style={{ color: subActive ? "#D4BC8A" : "#FFFFFF" }}
                              >
                                {sub.label}
                              </div>
                              {sub.desc && (
                                <div className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                                  {sub.desc}
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <button
              className="py-2 px-4 rounded text-xs font-semibold cursor-pointer inline-flex items-center gap-2 transition-colors shrink-0"
              onClick={() => handleNav("/contact/consumer-brand-collaboration")}
              style={{
                backgroundColor: "transparent",
                border: "1px solid #D4BC8A",
                color: "#D4BC8A",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#D4BC8A";
                e.currentTarget.style.color = "#24235C";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#D4BC8A";
              }}
            >
              <span>Partner Enquiry</span>
              <ArrowRightIcon size={14} />
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="xl:hidden bg-transparent border-0 cursor-pointer flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span
              className="w-6 h-0.5 bg-white block transition-transform duration-200"
              style={{
                transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
              }}
            />
            <span
              className="w-6 h-0.5 bg-white block transition-opacity duration-200"
              style={{ opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="w-6 h-0.5 bg-white block transition-transform duration-200"
              style={{
                transform: menuOpen ? "rotate(-45deg) translate(6px, -6px)" : "none",
              }}
            />
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div
            className="xl:hidden pb-5 pt-2 overflow-y-auto max-h-[80vh]"
            style={{
              backgroundColor: "#1B1A46",
              borderTop: "1px solid rgba(212, 188, 138, 0.2)",
            }}
          >
            {NAV_GROUPS.map((group) => {
              const active = isGroupActive(group);
              const hasChildren = Boolean(group.children && group.children.length > 0);
              const expanded = mobileExpanded === group.id;

              return (
                <div
                  key={group.id}
                  className="border-b border-white/10 last:border-b-0"
                >
                  <button
                    onClick={() => {
                      if (hasChildren) {
                        setMobileExpanded(expanded ? null : group.id);
                      } else if (group.route) {
                        handleNav(group.route);
                      }
                    }}
                    className="w-full text-left px-4 py-3.5 bg-transparent border-0 cursor-pointer text-sm font-medium flex items-center justify-between"
                    style={{ color: active ? "#D4BC8A" : "#FFFFFF" }}
                  >
                    <span>{group.label}</span>
                    {hasChildren && (
                      <span className="text-xs text-[#D4BC8A] font-semibold">
                        {expanded ? "−" : "+"}
                      </span>
                    )}
                  </button>

                  {hasChildren && expanded && (
                    <div className="bg-[#141336] px-4 py-2 space-y-1">
                      {group.children!.map((sub) => {
                        const subActive = currentRoute === sub.route;
                        return (
                          <button
                            key={sub.route}
                            onClick={() => handleNav(sub.route)}
                            className="w-full text-left px-3 py-2.5 rounded border-0 cursor-pointer text-xs font-medium block"
                            style={{
                              backgroundColor: subActive
                                ? "rgba(38, 92, 170, 0.35)"
                                : "transparent",
                              color: subActive ? "#D4BC8A" : "#E2E8F0",
                            }}
                          >
                            {sub.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="px-4 pt-4 space-y-3">
              <button
                className="btn-primary w-full text-sm justify-center"
                onClick={() => handleNav("/contact/consumer-brand-collaboration")}
                style={{ border: "1px solid #D4BC8A" }}
              >
                <span>Partner & Trade Enquiry</span>
                <ArrowRightIcon size={15} />
              </button>
              <div className="text-[11px] text-slate-400 text-center">
                +971 65332153 · pureices@emirates.net.ae
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
