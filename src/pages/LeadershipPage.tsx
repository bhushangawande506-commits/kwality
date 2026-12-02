import { useState } from "react";
import { AppRoute } from "../router";
import { LEADERSHIP_INFO, LeadershipMember } from "../data/corporateData";
import { Reveal } from "../components/motion";
import PageHero from "../components/PageHero";
import DemoNotice from "../components/DemoNotice";
import { ArrowRightIcon } from "../components/Icons";

interface LeadershipPageProps {
  onNavigate: (route: AppRoute) => void;
}

function ExecutiveRow({ member }: { member: LeadershipMember }) {
  return (
    <div className="bg-white border border-slate-200 rounded-md p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 h-full">
      <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden shrink-0 bg-[#F0F4FA] border-2 border-[#265CAA]/30">
        <img
          src={member.image}
          alt={member.name}
          width={128}
          height={128}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top"
        />
      </div>
      <div className="text-center sm:text-left">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#265CAA] mb-1">
          {member.role}
        </div>
        <h3
          className="text-2xl font-bold text-[#24235C] mb-1 mt-0"
          style={{ fontFamily: "Lora, Georgia, serif" }}
        >
          {member.name}
        </h3>
        <div className="text-xs font-medium text-slate-500 mb-3">
          {member.tenure}
        </div>
        <p className="text-sm text-slate-600 leading-relaxed m-0">
          {member.bio}
        </p>
      </div>
    </div>
  );
}

function ManagementCard({ member }: { member: LeadershipMember }) {
  return (
    <div className="pt-6 border-t-2 border-slate-200 flex flex-col items-start h-full">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 bg-[#F0F4FA] border border-[#265CAA]/30">
          <img
            src={member.image}
            alt={member.name}
            width={80}
            height={80}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div>
          <h3
            className="text-xl font-bold text-[#24235C] mb-0.5 mt-0"
            style={{ fontFamily: "Lora, Georgia, serif" }}
          >
            {member.name}
          </h3>
          <div className="text-xs font-semibold text-[#265CAA]">{member.role}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">{member.tenure}</div>
        </div>
      </div>
      <p className="text-sm text-slate-600 leading-relaxed m-0">{member.bio}</p>
    </div>
  );
}

export default function LeadershipPage({ onNavigate }: LeadershipPageProps) {
  const [showOrgChart, setShowOrgChart] = useState(false);

  const executives = LEADERSHIP_INFO.members.filter((m) => m.tier === "executive");
  const management = LEADERSHIP_INFO.members.filter((m) => m.tier === "management");

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A", overflowX: "hidden" }}>
      {/* Clean Magnum-inspired Editorial White Masthead */}
      <PageHero
        variant="clean-light"
        eyebrow="Governance &amp; Stewardship"
        title="Our Leadership"
        subtitle="Experienced functional leaders and multi-decade stewards guiding manufacturing, commercial expansion, logistics, finance, and human resources."
        breadcrumbs={[
          { label: "About Us", route: "/about" },
          { label: "Leadership" },
        ]}
        onNavigate={onNavigate}
      />

      <section className="py-12 md:py-16 px-4 sm:px-6" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <DemoNotice
              label="Organizational Roster Reference"
              message={LEADERSHIP_INFO.sourceNote}
            />
          </div>

          {/* Tier 1: Executive Leadership */}
          <div className="mb-14">
            <div className="eyebrow-label mb-5">Executive Direction</div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {executives.map((member, idx) => (
                <Reveal key={member.id} direction="up" delay={idx * 80}>
                  <ExecutiveRow member={member} />
                </Reveal>
              ))}
            </div>
          </div>

          {/* Tier 2: Senior Functional Management */}
          <div className="bg-white border border-slate-200 rounded-md p-6 sm:p-10 mb-12">
            <div className="mb-8">
              <div className="eyebrow-label mb-2">Functional Leadership</div>
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#24235C] m-0"
                style={{ fontFamily: "Lora, Georgia, serif" }}
              >
                Senior Management Team
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {management.map((member, idx) => (
                <Reveal key={member.id} direction="up" delay={idx * 60}>
                  <ManagementCard member={member} />
                </Reveal>
              ))}
            </div>
          </div>

          {/* Collapsible 2024 Reference Graphic */}
          <div className="border-t border-slate-200 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-[#24235C]">
                Archival 2024 Organizational Reference Chart
              </div>
              <div className="text-xs text-slate-500">
                Original composite graphic preserved from company profile files.
              </div>
            </div>
            <button
              className="btn-outline text-xs py-2 px-4 self-start sm:self-auto bg-white"
              onClick={() => setShowOrgChart((prev) => !prev)}
            >
              {showOrgChart ? "Hide Original Graphic" : "View Original 2024 Graphic"}
            </button>
          </div>

          {showOrgChart && (
            <div className="mt-6 rounded-md overflow-hidden border border-slate-200 bg-white p-2">
              <img
                src="/assets/kwality/company/Hierarchy_new_2024.webp"
                srcSet="/assets/kwality/company/Hierarchy_new_2024-mobile.webp 960w, /assets/kwality/company/Hierarchy_new_2024.webp 2000w"
                sizes="100vw"
                alt="Pure Ice Cream Co. L.L.C. 2024 Organizational Chart"
                width={2000}
                height={1020}
                loading="lazy"
                decoding="async"
                className="w-full h-auto"
              />
            </div>
          )}
        </div>
      </section>

      {/* Careers Link Band */}
      <section className="py-12 px-4 sm:px-6 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2
              className="text-2xl font-bold text-[#24235C] mb-1 mt-0"
              style={{ fontFamily: "Lora, Georgia, serif" }}
            >
              Grow With Pure Ice Cream Co. L.L.C.
            </h2>
            <p className="text-sm text-slate-600 m-0">
              Discover why leaders stay and grow across 20 to 43 years of service.
            </p>
          </div>
          <button className="btn-primary" onClick={() => onNavigate("/careers")}>
            <span>Explore Careers</span>
            <ArrowRightIcon size={15} className="btn-arrow" />
          </button>
        </div>
      </section>
    </div>
  );
}
