import { useState } from "react";
import { AppRoute } from "../router";
import { TESTIMONIALS } from "../data/kwalityData";
import { CAREERS_DATA } from "../data/corporateData";
import PageHero from "../components/PageHero";
import DemoNotice from "../components/DemoNotice";
import { ArrowRightIcon, CheckCircleIcon, MapPinIcon } from "../components/Icons";
import { getResponsiveSrcSet } from "../utils/responsiveImage";

interface CareersPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function CareersPage({ onNavigate }: CareersPageProps) {
  const employeeVoices = TESTIMONIALS.filter(
    (t) =>
      t.name === "Sushil Mathur" ||
      t.name === "V. Gurusamy" ||
      t.name === "Raju P Joy" ||
      t.name === "Jacob Sam"
  );

  const [selectedRole, setSelectedRole] = useState("General Application");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    department: "Manufacturing & Quality Assurance",
    experience: "",
    note: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleApplyClick = (roleTitle: string, department: string) => {
    setSelectedRole(roleTitle);
    setFormData((prev) => ({ ...prev, department }));
    setSubmitted(false);
    const el = document.getElementById("career-application-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!formData.fullName.trim()) e.fullName = "Full name is required.";
    if (!formData.email.trim()) {
      e.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      e.email = "Please enter a valid email address.";
    }
    if (!formData.note.trim()) {
      e.note = "Please share a brief summary of your background and interest.";
    }
    return e;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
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
        variant="editorial-split"
        eyebrow="People &amp; Culture · Careers"
        title="Careers at Pure Ice Cream Co. L.L.C."
        subtitle="Build a lasting career inside a Gulf manufacturing pioneer where training, stability, and mutual respect have inspired tenures spanning over four decades."
        breadcrumbs={[{ label: "Careers" }]}
        onNavigate={onNavigate}
        bgImage="/assets/kwality/recovered/training/training-01.webp"
        imageAlt="Pure Ice Cream Co. Corporate Learning & Development Workshop"
        objectPosition="object-[center_30%]"
      />

      {/* Sticky 2-Section In-Page Navigator */}
      <div className="bg-white border-b border-slate-200 py-3 px-4 sm:px-6 sticky top-[64px] sm:top-[96px] z-30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            On This Page
          </div>
          <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-medium">
            <a
              href="#why-work-with-us"
              className="text-[#24235C] hover:text-[#265CAA] no-underline border-b-2 border-[#265CAA] pb-0.5"
            >
              01. Why Work With Us
            </a>
            <a
              href="#explore-opportunities"
              className="text-slate-500 hover:text-[#24235C] no-underline pb-0.5"
            >
              02. Explore Opportunities
            </a>
          </div>
        </div>
      </div>

      {/* =========================================================================
          SECTION 1: WHY WORK WITH US
          ========================================================================= */}
      <section id="why-work-with-us" className="py-16 md:py-22 px-4 sm:px-6 bg-white scroll-mt-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14 items-end">
            <div className="lg:col-span-7">
              <div className="eyebrow-label mb-3">Section 01 · Culture &amp; Growth</div>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#24235C] m-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Why Work With Us
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-slate-600 text-base leading-relaxed m-0">
                Pure Ice Cream Co. L.L.C. treats employees as family—evidenced by
                long-serving specialists and leaders who have built 22 to 43 year
                careers within the organization.
              </p>
            </div>
          </div>

          {/* 4 Numbered Culture Columns (Zero Box Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-t border-b border-slate-200 mb-16">
            {CAREERS_DATA.pillars.map((p, idx) => (
              <div
                key={p.title}
                className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0"
              >
                <div
                  className="text-xs font-bold text-[#265CAA] tracking-widest mb-2"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  0{idx + 1}
                </div>
                <h3
                  className="text-lg font-bold text-[#24235C] mb-2 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {p.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Verified Employee Longevity Testimonials */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-10">
            <div>
              <div className="eyebrow-label mb-2">Verified Team Voices</div>
              <h3
                className="text-2xl sm:text-3xl font-bold text-[#24235C] m-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Careers Measured in Decades
              </h3>
            </div>
            <div className="text-xs text-slate-500">
              Recognizing HR &amp; Admin Manager Sasi Nair (43 Years with PIC)
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {employeeVoices.map((emp) => (
              <div
                key={emp.name}
                className="pl-5 border-l-2 border-[#D4BC8A] flex flex-col justify-between"
              >
                <blockquote
                  className="text-base text-slate-700 italic leading-relaxed m-0 mb-5"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  &ldquo;{emp.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3.5">
                  {emp.image && (
                    <img
                      src={emp.image}
                      alt={emp.name}
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-full object-cover object-top border border-[#265CAA]/35"
                    />
                  )}
                  <div>
                    <div className="font-semibold text-sm text-[#24235C]">
                      {emp.name}
                    </div>
                    <div className="text-xs text-[#265CAA] font-medium">
                      {emp.role}
                    </div>
                    <div className="text-xs text-slate-500">{emp.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Authentic Training & Development Programs (kwality.ae/tarining.html) */}
          <div className="mt-16 pt-14 border-t border-slate-200">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6">
                <div className="eyebrow-label mb-2">Training &amp; Development</div>
                <h3
                  className="text-2xl sm:text-3xl font-bold text-[#24235C] mb-3 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  Continuous Skill &amp; Safety Investment
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Employee Nurturance and Delight is one of Pure Ice Cream Co.
                  L.L.C.&apos;s core values. Teams receive ongoing workshops spanning
                  field excellence, hygiene, and cold-chain mastery:
                </p>

                <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                  {CAREERS_DATA.trainingPrograms.map((tp) => (
                    <div key={tp.title} className="py-3.5">
                      <div className="font-semibold text-sm text-[#24235C] mb-0.5">
                        {tp.title}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed m-0">
                        {tp.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                {CAREERS_DATA.trainingImages.map((img, i) => (
                  <div key={img} className="editorial-img-frame aspect-[4/3]">
                    <img
                      src={img}
                      srcSet={getResponsiveSrcSet(img)}
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      alt={`Pure Ice Cream Co. Training Session ${i + 1}`}
                      width={1440}
                      height={1080}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: "center 28%" }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: EXPLORE OPPORTUNITIES
          ========================================================================= */}
      <section
        id="explore-opportunities"
        className="py-16 md:py-22 px-4 sm:px-6 scroll-mt-32"
        style={{ backgroundColor: "#F0F4FA", borderTop: "1px solid #E2E8F0" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-8">
            <div className="eyebrow-label mb-3">Section 02 · Teams &amp; Roles</div>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#24235C] mb-3 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Explore Opportunities
            </h2>
            <p className="text-slate-600 text-base m-0">
              Discover core functions across Sharjah production, UAE cold-chain
              distribution, sales, and corporate administration.
            </p>
          </div>

          <div className="mb-10">
            <DemoNotice
              label="Illustrative Openings"
              message={`Role listings below are illustrative examples for this presentation demo. Demo HR email: ${CAREERS_DATA.hrEmailDemo} (verified HQ fallback: ${CAREERS_DATA.hrEmailFallback}).`}
            />
          </div>

          {/* 4 Functional Teams Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {CAREERS_DATA.departments.map((d) => (
              <div
                key={d.name}
                className="bg-white p-5 rounded-md border-t-2 border-[#24235C]"
              >
                <h3
                  className="text-base font-bold text-[#24235C] mb-1.5 mt-0"
                  style={{ fontFamily: "Lora, Georgia, serif" }}
                >
                  {d.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed m-0">
                  {d.roles}
                </p>
              </div>
            ))}
          </div>

          {/* Hairline Role Directory + Demo Application Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <h3
                className="text-xl font-bold text-[#24235C] mb-4 mt-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Illustrative Positions
              </h3>
              <div className="bg-white rounded-md border border-slate-200 divide-y divide-slate-200">
                {CAREERS_DATA.illustrativeOpenings.map((job) => (
                  <div key={job.id} className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#265CAA]">
                        {job.department}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Illustrative Role
                      </span>
                    </div>
                    <h4
                      className="text-lg font-bold text-[#24235C] mb-1.5 mt-0"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      {job.title}
                    </h4>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                      <MapPinIcon size={13} className="text-[#265CAA]" />
                      <span>
                        {job.location} · {job.type}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {job.summary}
                    </p>
                    <button
                      className="btn-outline text-xs py-2 px-4"
                      onClick={() => handleApplyClick(job.title, job.department)}
                    >
                      <span>Select &amp; Apply</span>
                      <ArrowRightIcon size={13} className="btn-arrow" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Form */}
            <div id="career-application-form" className="lg:col-span-6 scroll-mt-32">
              <div className="bg-white p-6 sm:p-8 rounded-md border border-slate-200">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3
                    className="text-xl font-bold text-[#24235C] m-0"
                    style={{ fontFamily: "Lora, Georgia, serif" }}
                  >
                    Candidate Interest Form
                  </h3>
                  <span className="text-[11px] text-slate-400 font-medium">
                    Demo Preview
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mb-6">
                  Selected role:{" "}
                  <strong className="text-[#265CAA]">{selectedRole}</strong>
                </p>

                {submitted ? (
                  <div className="bg-[#F8FAFC] border border-[#265CAA] rounded-md p-6 text-center">
                    <CheckCircleIcon
                      size={32}
                      className="mx-auto mb-3 text-[#265CAA]"
                    />
                    <h4
                      className="text-lg font-bold text-[#24235C] mb-2 mt-0"
                      style={{ fontFamily: "Lora, Georgia, serif" }}
                    >
                      Demo Application Recorded
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      Thank you, <strong>{formData.fullName}</strong>. Your demo
                      application for <strong>{selectedRole}</strong> has been
                      logged locally for presentation review.{" "}
                      <strong>No data was transmitted to an HR backend.</strong>
                    </p>
                    <div className="text-xs bg-white p-3 rounded border border-slate-200 text-slate-600 mb-4">
                      Demo HR Address: <strong>{CAREERS_DATA.hrEmailDemo}</strong>
                      <br />
                      Verified Corporate Fallback:{" "}
                      <strong>{CAREERS_DATA.hrEmailFallback}</strong>
                    </div>
                    <button
                      className="btn-primary text-xs"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: "",
                          email: "",
                          phone: "",
                          department: "Manufacturing & Quality Assurance",
                          experience: "",
                          note: "",
                        });
                      }}
                    >
                      Submit Another Application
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
                          placeholder="e.g. Ayesha Al Mansoori"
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
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: "" });
                          }}
                          placeholder="name@example.com"
                          className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm outline-none focus:border-[#265CAA]"
                        />
                        {errors.email && (
                          <div className="text-xs text-[#C33F97] mt-1">
                            {errors.email}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                          placeholder="+971 50 000 0000"
                          className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm outline-none focus:border-[#265CAA]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#24235C] mb-1">
                          Department
                        </label>
                        <select
                          value={formData.department}
                          onChange={(e) =>
                            setFormData({ ...formData, department: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm bg-white outline-none focus:border-[#265CAA]"
                        >
                          {CAREERS_DATA.departments.map((d) => (
                            <option key={d.name} value={d.name}>
                              {d.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#24235C] mb-1">
                        Years of Experience &amp; Location
                      </label>
                      <input
                        type="text"
                        value={formData.experience}
                        onChange={(e) =>
                          setFormData({ ...formData, experience: e.target.value })
                        }
                        placeholder="e.g. 5 years in UAE FMCG logistics"
                        className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm outline-none focus:border-[#265CAA]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#24235C] mb-1">
                        Background Summary *
                      </label>
                      <textarea
                        rows={4}
                        value={formData.note}
                        onChange={(e) => {
                          setFormData({ ...formData, note: e.target.value });
                          if (errors.note) setErrors({ ...errors, note: "" });
                        }}
                        placeholder="Summarize your skills, previous roles, or portfolio link..."
                        className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm outline-none focus:border-[#265CAA]"
                      />
                      {errors.note && (
                        <div className="text-xs text-[#C33F97] mt-1">
                          {errors.note}
                        </div>
                      )}
                    </div>

                    <button type="submit" className="btn-primary w-full py-3">
                      <span>Submit Demo Career Application</span>
                      <ArrowRightIcon size={15} className="btn-arrow" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
