import { useState, useEffect, useCallback } from "react";

export type AppRoute =
  | "/"
  | "/about"
  | "/about/our-company"
  | "/about/story"
  | "/about/leadership"
  | "/operations-and-infrastructure/where-we-are-present"
  | "/operations-and-infrastructure/new-factory"
  | "/operations-and-infrastructure/distribution-capability"
  | "/operations-and-infrastructure/certifications"
  | "/brands"
  | "/brands/kwality"
  | "/brands/hersheys-reeses"
  | "/brands/del-monte"
  | "/brands/baskin-robbins"
  | "/brands/other-private-labels"
  | "/careers"
  | "/contact/customer-feedback"
  | "/contact/consumer-brand-collaboration"
  | "/contact/supplier-vendor";

export const ROUTE_TITLES: Record<AppRoute, string> = {
  "/": "Kwality | Pure Ice Cream Co. L.L.C. – Official Corporate Website",
  "/about": "About Us | Kwality – Pure Ice Cream Co. L.L.C.",
  "/about/our-company": "Our Company, Mission & Vision | Kwality Corporate",
  "/about/story": "Our Story & Milestones (1977–Present) | Kwality Corporate",
  "/about/leadership": "Executive Leadership | Kwality Corporate",
  "/operations-and-infrastructure/where-we-are-present":
    "Where We Are Present | Operations & Infrastructure – Kwality",
  "/operations-and-infrastructure/new-factory":
    "New Factory | Operations & Infrastructure – Kwality",
  "/operations-and-infrastructure/distribution-capability":
    "Distribution Capability | Operations & Infrastructure – Kwality",
  "/operations-and-infrastructure/certifications":
    "Certifications & Quality Assurance | Operations & Infrastructure – Kwality",
  "/brands": "Our Brands Portfolio | Kwality Corporate",
  "/brands/kwality": "Kwality Brand & Product Portfolio | Pure Ice Cream Co. L.L.C.",
  "/brands/hersheys-reeses": "HERSHEY'S & REESE'S | Brands – Kwality Corporate",
  "/brands/del-monte": "Del Monte | Brands – Kwality Corporate",
  "/brands/baskin-robbins": "Baskin Robbins | Brands – Kwality Corporate",
  "/brands/other-private-labels":
    "Other Private Labels & Co-Packing | Brands – Kwality Corporate",
  "/careers": "Careers | Pure Ice Cream Co. L.L.C. – Kwality",
  "/contact/customer-feedback": "Customer Feedback | Contact Us – Kwality",
  "/contact/consumer-brand-collaboration":
    "Consumer & Brand Collaboration | Contact Us – Kwality",
  "/contact/supplier-vendor": "Supplier & Vendor Enquiries | Contact Us – Kwality",
};

const ROUTE_ALIASES: Record<string, AppRoute> = {
  "/operations-and-infrastructure": "/operations-and-infrastructure/where-we-are-present",
  "/contact": "/contact/customer-feedback",
  "/products": "/brands/kwality",
  "/private-label": "/brands/other-private-labels",
};

export function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean in ROUTE_ALIASES) {
    return ROUTE_ALIASES[clean];
  }
  if (clean in ROUTE_TITLES) {
    return clean as AppRoute;
  }
  return "/";
}

export function useRouter() {
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname)
  );

  useEffect(() => {
    const normalized = normalizeRoute(window.location.pathname);
    if (window.location.pathname !== normalized && window.location.pathname !== "/") {
      window.history.replaceState({}, "", normalized + window.location.hash);
      setRoute(normalized);
    }
    document.title = ROUTE_TITLES[normalized];
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const next = normalizeRoute(window.location.pathname);
      setRoute(next);
      document.title = ROUTE_TITLES[next];
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((target: AppRoute, hash?: string) => {
    const targetUrl = hash ? `${target}#${hash}` : target;
    if (window.location.pathname !== target || (hash && window.location.hash !== `#${hash}`)) {
      window.history.pushState({}, "", targetUrl);
    }
    setRoute(target);
    document.title = ROUTE_TITLES[target];

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return { route, navigate };
}
