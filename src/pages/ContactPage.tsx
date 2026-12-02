import { useState, useEffect } from "react";
import { AppRoute } from "../router";
import { COMPANY_INFO } from "../data/kwalityData";
import { CONTACT_CATEGORIES, ContactCategoryConfig } from "../data/corporateData";
import PageHero from "../components/PageHero";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "../components/Icons";

interface ContactPageProps {
  categoryId: ContactCategoryConfig["id"];
  onNavigate: (route: AppRoute) => void;
}

export default function ContactPage({
  categoryId,
  onNavigate,
}: ContactPageProps) {
  const activeCategory =
    CONTACT_CATEGORIES.find((c) => c.id === categoryId) || CONTACT_CATEGORIES[0];

  const [formData, setFormData] = useState({
    fullName: "",
    organization: "",
    email: "",
    phone: "",
    country: "United Arab Emirates",
    subOption: activeCategory.subOptions[0],
    referenceDetail: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      subOption: activeCategory.subOptions[0],
      referenceDetail: "",
    }));
    setErrors({});
    setSubmitted(false);
  }, [categoryId, activeCategory]);

  const requiresOrganization = categoryId !== "customer-feedback";

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (requiresOrganization && !formData.organization.trim()) {
      newErrors.organization =
        categoryId === "supplier-vendor"
          ? "Supplier / Company name is required."
          : "Brand, Company, or Channel name is required.";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Please enter details of your enquiry.";
    }
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      <PageHero
        variant="clean-light"
        eyebrow={activeCategory.eyebrow}
        title={`Contact Us — ${activeCategory.title}`}
        subtitle={activeCategory.description}
        breadcrumbs={[
          { label: "Contact Us", route: "/contact/customer-feedback" },
          { label: activeCategory.title },
        ]}
        onNavigate={onNavigate}
      />

      {/* Sleek 3-Column Category Switcher Strip */}
      <section className="bg-[#F8FAFC] border-b border-slate-200 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {CONTACT_CATEGORIES.map((cat) => {
            const isSelected = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                onClick={() => onNavigate(cat.route)}
                className="text-left py-5 px-4 sm:px-6 cursor-pointer transition-colors bg-transparent border-0 relative"
                style={{
                  backgroundColor: isSelected ? "#FFFFFF" : "transparent",
                }}
              >
                {isSelected && (
                  <span className="absolute top-0 left-0 right-0 h-[3px] bg-[#265CAA]" />
                )}
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#265CAA] mb-1">
                  {cat.eyebrow}
                </div>
                <div
                  className="text-lg font-bold text-[#24235C] mb-1.5"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {cat.title}
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                  <MailIcon size={13} className="text-[#265CAA]" />
                  <span>{cat.dedicatedEmail}</span>
                  <span className="text-slate-400">(Demo)</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Form + Category Contact Info */}
      <section className="py-12 md:py-18 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-md border border-slate-200">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h2
                  className="text-2xl font-bold text-[#24235C] m-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {activeCategory.title} Enquiry
                </h2>
                <span className="text-[11px] text-slate-400 font-medium">
                  Frontend Demo Form
                </span>
              </div>
              <p className="text-sm text-slate-600 mb-6">
                {activeCategory.description}
              </p>

              {submitted ? (
                <div className="bg-[#F8FAFC] border border-[#265CAA] rounded-md p-6 sm:p-8 text-center">
                  <CheckCircleIcon
                    size={34}
                    className="mx-auto mb-3 text-[#265CAA]"
                  />
                  <h3
                    className="text-xl font-bold text-[#24235C] mb-2 mt-0"
                    style={{ fontFamily: "Lora, Georgia, serif" }}
                  >
                    Demo Enquiry Recorded
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    Thank you, <strong>{formData.fullName}</strong>. Your{" "}
                    <strong>{activeCategory.title}</strong> enquiry ({formData.subOption})
                    has been validated and recorded locally for presentation.{" "}
                    <strong>No emails are sent from this frontend demo.</strong>
                  </p>
                  <div className="text-xs bg-white p-4 rounded border border-slate-200 text-slate-600 mb-5 leading-relaxed">
                    Demo Category Address:{" "}
                    <strong>{activeCategory.dedicatedEmail}</strong>
                    <br />
                    Verified Corporate Fallback:{" "}
                    <strong>{activeCategory.fallbackEmail}</strong> · Phone:{" "}
                    <strong>{activeCategory.phone}</strong>
                  </div>
                  <button
                    className="btn-primary text-sm"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: "",
                        organization: "",
                        email: "",
                        phone: "",
                        country: "United Arab Emirates",
                        subOption: activeCategory.subOptions[0],
                        referenceDetail: "",
                        message: "",
                      });
                    }}
                  >
                    <span>Submit Another Enquiry</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#24235C] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: "" });
                        }}
                        placeholder="e.g. Tariq Al Qasimi"
                        className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm outline-none focus:border-[#265CAA]"
                      />
                      {errors.fullName && (
                        <div className="text-xs text-[#C33F97] mt-1">
                          {errors.fullName}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#24235C] mb-1">
                        {categoryId === "customer-feedback"
                          ? "Emirate / City (Optional)"
                          : categoryId === "supplier-vendor"
                          ? "Supplier / Company Name *"
                          : "Company, Brand or Media Handle *"}
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => {
                          setFormData({ ...formData, organization: e.target.value });
                          if (errors.organization)
                            setErrors({ ...errors, organization: "" });
                        }}
                        placeholder={
                          categoryId === "customer-feedback"
                            ? "e.g. Sharjah, Dubai, Abu Dhabi"
                            : categoryId === "supplier-vendor"
                            ? "e.g. Gulf Packaging Solutions LLC"
                            : "e.g. Retail Group / Creator Channel"
                        }
                        className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm outline-none focus:border-[#265CAA]"
                      />
                      {errors.organization && (
                        <div className="text-xs text-[#C33F97] mt-1">
                          {errors.organization}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#24235C] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: "" });
                        }}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm outline-none focus:border-[#265CAA]"
                      />
                      {errors.email && (
                        <div className="text-xs text-[#C33F97] mt-1">
                          {errors.email}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#24235C] mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+971 50 123 4567"
                        className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm outline-none focus:border-[#265CAA]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#24235C] mb-1">
                        {activeCategory.subOptionsLabel}
                      </label>
                      <select
                        value={formData.subOption}
                        onChange={(e) =>
                          setFormData({ ...formData, subOption: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm bg-white outline-none focus:border-[#265CAA]"
                      >
                        {activeCategory.subOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#24235C] mb-1">
                        {categoryId === "customer-feedback"
                          ? "Product / Brand & Optional Batch Code"
                          : categoryId === "supplier-vendor"
                          ? "Certifications Held (Optional)"
                          : "Operating Country / Region"}
                      </label>
                      <input
                        type="text"
                        value={
                          categoryId === "consumer-brand-collaboration"
                            ? formData.country
                            : formData.referenceDetail
                        }
                        onChange={(e) => {
                          if (categoryId === "consumer-brand-collaboration") {
                            setFormData({ ...formData, country: e.target.value });
                          } else {
                            setFormData({
                              ...formData,
                              referenceDetail: e.target.value,
                            });
                          }
                        }}
                        placeholder={
                          categoryId === "customer-feedback"
                            ? "e.g. Kwality Jumbo Cone / Batch #"
                            : categoryId === "supplier-vendor"
                            ? "e.g. ISO 22000, HACCP, Halal"
                            : "e.g. UAE, Oman, Bahrain"
                        }
                        className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm outline-none focus:border-[#265CAA]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#24235C] mb-1">
                      Enquiry Details *
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: "" });
                      }}
                      placeholder={activeCategory.messagePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm outline-none focus:border-[#265CAA]"
                    />
                    {errors.message && (
                      <div className="text-xs text-[#C33F97] mt-1">
                        {errors.message}
                      </div>
                    )}
                  </div>

                  <button type="submit" className="btn-primary w-full py-3">
                    <span>Submit {activeCategory.shortTitle} Enquiry</span>
                    <ArrowRightIcon size={15} className="btn-arrow" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Direct Category Contact + Verified HQ Details */}
          <div className="lg:col-span-5 space-y-6">
            <div
              className="rounded-md p-6 sm:p-8 text-white"
              style={{
                backgroundColor: "#24235C",
                borderTop: "3px solid #D4BC8A",
              }}
            >
              <div className="eyebrow-label-light mb-2">Direct Category Desk</div>
              <h3
                className="text-xl font-bold text-white mb-5 mt-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                {activeCategory.title}
              </h3>

              <div className="space-y-5 text-sm">
                <div className="pb-4 border-b border-white/15">
                  <div className="text-[11px] text-[#D4BC8A] font-semibold uppercase tracking-wider mb-1">
                    Dedicated Category Email (Illustrative Demo)
                  </div>
                  <div className="text-base font-bold text-white break-all">
                    {activeCategory.dedicatedEmail}
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    {activeCategory.emailNote}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-200">
                  <PhoneIcon size={16} className="text-[#D4BC8A] shrink-0" />
                  <div>
                    <div className="text-[11px] text-slate-400">
                      Verified HQ Telephone
                    </div>
                    <div className="font-semibold text-white">
                      {activeCategory.phone}
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-300 pt-2 border-t border-white/15">
                  {activeCategory.responseTarget}
                </div>
              </div>
            </div>

            <div className="bg-[#F8FAFC] p-6 sm:p-7 rounded-md border border-slate-200">
              <h3
                className="text-lg font-bold text-[#24235C] mt-0 mb-4 pb-2.5 border-b border-slate-200"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Sharjah Headquarters
              </h3>
              <div className="space-y-3 text-sm text-slate-600">
                <div>
                  <strong className="text-[#24235C] block">Legal Entity:</strong>
                  Pure Ice Cream Co. L.L.C. (Part of Graviss Group)
                </div>
                <div className="flex gap-2.5 items-start">
                  <MapPinIcon size={15} className="text-[#265CAA] shrink-0 mt-1" />
                  <span>{COMPANY_INFO.headquarters}</span>
                </div>
                <div className="flex gap-2.5 items-center">
                  <MailIcon size={14} className="text-[#265CAA] shrink-0" />
                  <span>
                    Verified Email: <strong>{COMPANY_INFO.email}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
