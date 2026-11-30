import { Page } from "../components/Header";
import { MILESTONES, GALLERY_ITEMS, TESTIMONIALS } from "../data/kwalityData";
import { Reveal } from "../components/motion";

interface AboutPageProps {
  onNavigate: (page: Page) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const handleNav = (page: Page) => {
    onNavigate(page);
    window.scrollTo(0, 0);
  };

  return (
    <div style={{ backgroundColor: "#F8FAFC", color: "#0F172A", overflowX: "hidden" }}>
      {/* Header Banner */}
      <section style={{ backgroundColor: "#24235C", padding: "4.5rem 1.5rem", textAlign: "center", color: "#FFFFFF", position: "relative" }}>
        <Reveal direction="fade">
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <div style={{
              display: "inline-block",
              backgroundColor: "rgba(38, 92, 170, 0.4)",
              color: "#D4BC8A",
              padding: "0.35rem 1.1rem",
              borderRadius: "20px",
              fontSize: "0.8rem",
              fontWeight: 700,
              marginBottom: "1rem",
              border: "1px solid rgba(212, 188, 138, 0.4)",
              letterSpacing: "0.06em"
            }}>
              ESTABLISHED 1977 IN SHARJAH, UAE
            </div>
            <h1 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2.8rem", color: "#FFFFFF", marginBottom: "1rem", marginTop: 0 }}>
              Company Profile & Heritage
            </h1>
            <p style={{ fontSize: "1.08rem", color: "#CBD5E1", lineHeight: 1.8, margin: 0 }}>
              Pure Ice Cream Co. L.L.C. — Over four decades of pioneering frozen dairy and authentic Indian heritage foods across the Middle East.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Main Profile & Pure Ice Cream Co. Story */}
      <section style={{ padding: "4.5rem 1.5rem", backgroundColor: "#F0F4FA" }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: "3.5rem",
          alignItems: "center"
        }}>
          <Reveal direction="left">
            <div>
              <div style={{
                display: "inline-block",
                backgroundColor: "#FFFFFF",
                color: "#265CAA",
                padding: "0.3rem 0.9rem",
                borderRadius: "20px",
                fontSize: "0.78rem",
                fontWeight: 700,
                marginBottom: "1rem",
                border: "1px solid #E2E8F0"
              }}>
                PIONEERING THE REGION
              </div>
              <h2 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2.2rem", color: "#24235C", marginBottom: "1.2rem", marginTop: 0 }}>
                The First Ice Cream Factory in the UAE & GCC
              </h2>
              <p style={{ fontSize: "0.98rem", color: "#64748B", lineHeight: 1.85, marginBottom: "1rem" }}>
                Kwality is one of the first few ice cream brands of India, founded around 1961. In order to expand internationally, our founders established themselves in the United Arab Emirates as <strong>Pure Ice Cream Co. L.L.C. (PIC)</strong> in 1977, setting up the 1st ever ice cream factory in the UAE and launching the Kwality brand as the first ever to be produced in the GCC.
              </p>
              <p style={{ fontSize: "0.98rem", color: "#64748B", lineHeight: 1.85, marginBottom: "1rem" }}>
                Kwality quickly earned a reputation as the region's premier affordable quality brand. Over the decades, our operations expanded from Sharjah across all GCC nations including Oman, Bahrain, Kuwait, and Qatar, and subsequently into Africa (Congo, Tanzania, Ethiopia), the UK, Singapore, Mauritius, and the United States.
              </p>
              <div style={{
                backgroundColor: "#FFFFFF",
                padding: "1.4rem",
                borderRadius: "8px",
                border: "1px solid #E2E8F0",
                borderLeft: "4px solid #265CAA",
                marginTop: "1.5rem",
                boxShadow: "0 2px 8px rgba(36, 35, 92, 0.03)"
              }}>
                <div style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1rem", color: "#24235C", marginBottom: "0.3rem" }}>
                  Part of the Graviss Group
                </div>
                <div style={{ fontSize: "0.88rem", color: "#64748B", lineHeight: 1.6 }}>
                  Pure Ice Cream Co. L.L.C. is part of the Mumbai-based Graviss Group. Graviss brings decades of food and hospitality leadership, enabling extensive investments in advanced continuous extrusion lines, cold-chain automation, and food category expansions.
                </div>
              </div>
            </div>
          </Reveal>

          {/* Corporate Facts Box */}
          <Reveal direction="right">
            <div style={{
              backgroundColor: "#FFFFFF",
              padding: "2.5rem 2rem",
              borderRadius: "16px",
              border: "1px solid #E2E8F0",
              boxShadow: "0 8px 24px rgba(36, 35, 92, 0.05)"
            }}>
              <h3 style={{
                fontFamily: "Lora, serif",
                fontWeight: 700,
                fontSize: "1.3rem",
                color: "#24235C",
                marginTop: 0,
                marginBottom: "1.5rem",
                borderBottom: "2px solid #E2E8F0",
                paddingBottom: "0.5rem"
              }}>
                Corporate Essentials
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem", fontSize: "0.9rem", color: "#64748B" }}>
                <div>
                  <strong style={{ color: "#24235C" }}>Legal Entity:</strong> Pure Ice Cream Co. L.L.C.
                </div>
                <div>
                  <strong style={{ color: "#24235C" }}>Parent Group:</strong> Graviss Group (Mumbai, India)
                </div>
                <div>
                  <strong style={{ color: "#24235C" }}>Year Founded in UAE:</strong> 1977 (Sharjah, UAE)
                </div>
                <div>
                  <strong style={{ color: "#24235C" }}>Headquarters:</strong> Al Wasit Street, Industrial Area No. 2, Sharjah, UAE
                </div>
                <div>
                  <strong style={{ color: "#24235C" }}>Direct Distribution:</strong> 6,000+ retail outlets in UAE; 9,000+ in the GCC
                </div>
                <div>
                  <strong style={{ color: "#24235C" }}>Export Markets:</strong> Over 20 countries across GCC, Africa, Europe & North America
                </div>
                <div>
                  <strong style={{ color: "#24235C" }}>B2B Capabilities:</strong> Largest Private Label Ice Cream Manufacturer in the GCC
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values & Corporate Philosophy */}
      <section style={{ padding: "4.5rem 1.5rem", backgroundColor: "#F8FAFC" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <Reveal direction="up">
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <div style={{
                display: "inline-block",
                backgroundColor: "#F0F4FA",
                color: "#265CAA",
                padding: "0.3rem 0.9rem",
                borderRadius: "20px",
                fontSize: "0.78rem",
                fontWeight: 700,
                marginBottom: "0.8rem",
                border: "1px solid #E2E8F0"
              }}>
                OUR PRINCIPLES
              </div>
              <h2 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2.2rem", color: "#24235C", margin: "0 0 0.8rem 0" }}>
                Corporate Values & Philosophy
              </h2>
              <p style={{ fontSize: "1rem", color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
                Guiding principles derived from our 40+ year operating history in the Middle East.
              </p>
            </div>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2rem" }}>
            {[
              {
                icon: "🥇",
                title: "Quality & Purity",
                desc: "Using pure cow's milk and genuine natural ingredients. Pioneer of authentic Malai Pista Kulfi and pure dairy paneer with no artificial fillers."
              },
              {
                icon: "👨‍👩‍👧‍👦",
                title: "Family & People Culture",
                desc: "Pure Ice Cream considers its employees and trade partners as family, demonstrated by team members with over 20 to 41 years of service."
              },
              {
                icon: "🤝",
                title: "Reliable Long-Term Partnerships",
                desc: "Decades-long trade relationships with premier national distributors like INTERCOL (Bahrain, since 1970) and Al Seer (Oman, since 2010)."
              },
              {
                icon: "💡",
                title: "Continuous Innovation",
                desc: "First in the Gulf to introduce Ripple Push Ups, Cassata, low-calorie ice cream, packaged frozen paneer, and co-branded novelties."
              }
            ].map((v, idx) => (
              <Reveal key={v.title} direction="up" delay={idx * 80}>
                <div
                  className="card"
                  style={{
                    backgroundColor: "#FFFFFF",
                    padding: "2rem",
                    borderRadius: "12px",
                    border: "1px solid #E2E8F0",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 4px 12px rgba(36, 35, 92, 0.03)"
                  }}
                >
                  <div style={{ fontSize: "2rem", marginBottom: "0.8rem" }}>{v.icon}</div>
                  <h3 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.15rem", color: "#24235C", margin: "0 0 0.5rem 0" }}>
                    {v.title}
                  </h3>
                  <p style={{ fontSize: "0.88rem", color: "#64748B", lineHeight: 1.7, margin: 0 }}>
                    {v.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Chronological Milestone Timeline (1977 - 2021) */}
      <section style={{ padding: "4.5rem 1.5rem", backgroundColor: "#F0F4FA", borderTop: "1px solid #E2E8F0", borderBottom: "1px solid #E2E8F0" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <Reveal direction="up">
            <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <div style={{
                display: "inline-block",
                backgroundColor: "#FFFFFF",
                color: "#265CAA",
                padding: "0.3rem 0.9rem",
                borderRadius: "20px",
                fontSize: "0.78rem",
                fontWeight: 700,
                marginBottom: "0.8rem",
                border: "1px solid #E2E8F0"
              }}>
                HISTORICAL TIMELINE
              </div>
              <h2 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2.3rem", color: "#24235C", margin: "0 0 0.8rem 0" }}>
                Four Decades of Verified Milestones
              </h2>
              <p style={{ fontSize: "1rem", color: "#64748B" }}>
                Chronological records of our continuous growth from 1977 to the present day.
              </p>
            </div>
          </Reveal>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {MILESTONES.map((m, idx) => (
              <Reveal key={m.year + m.title} direction="up" delay={Math.min((idx % 5) * 70, 300)}>
                <div
                  className="card"
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E2E8F0",
                    borderRadius: "10px",
                    padding: "1.5rem 1.8rem",
                    display: "grid",
                    gridTemplateColumns: "110px 1fr",
                    gap: "1.5rem",
                    alignItems: "center",
                    boxShadow: "0 2px 8px rgba(36, 35, 92, 0.03)"
                  }}
                >
                  <div style={{
                    backgroundColor: "#24235C",
                    color: "#D4BC8A",
                    fontFamily: "Lora, serif",
                    fontWeight: 700,
                    fontSize: "1.4rem",
                    textAlign: "center",
                    padding: "0.6rem 0.8rem",
                    borderRadius: "8px",
                    border: "1px solid rgba(212, 188, 138, 0.3)",
                    letterSpacing: "0.04em"
                  }}>
                    {m.year}
                  </div>
                  <div>
                    <h4 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.15rem", color: "#24235C", margin: "0 0 0.3rem 0" }}>
                      {m.title}
                    </h4>
                    <p style={{ fontSize: "0.9rem", color: "#64748B", lineHeight: 1.6, margin: 0 }}>
                      {m.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Exhibitions & Gallery (Gulf Food) */}
      <section style={{ padding: "4.5rem 1.5rem", backgroundColor: "#F8FAFC" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <Reveal direction="up">
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <div style={{
                display: "inline-block",
                backgroundColor: "#F0F4FA",
                color: "#265CAA",
                padding: "0.3rem 0.9rem",
                borderRadius: "20px",
                fontSize: "0.78rem",
                fontWeight: 700,
                marginBottom: "0.8rem",
                border: "1px solid #E2E8F0"
              }}>
                INDUSTRY PRESENCE
              </div>
              <h2 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2.2rem", color: "#24235C", margin: "0 0 0.8rem 0" }}>
                Exhibitions & International Showcases
              </h2>
              <p style={{ fontSize: "1rem", color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
                Highlights from our presence at premier international trade events including Gulfood Dubai.
              </p>
            </div>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.8rem" }}>
            {GALLERY_ITEMS.map((item, idx) => (
              <Reveal key={item.title} direction="up" delay={idx * 70}>
                <div
                  className="card"
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid #E2E8F0",
                    boxShadow: "0 4px 12px rgba(36, 35, 92, 0.04)"
                  }}
                >
                  <div style={{ height: "200px", backgroundColor: "#F0F4FA", overflow: "hidden" }}>
                    <img
                      src={item.img}
                      alt={item.title}
                      className="card-img-zoom"
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  </div>
                  <div style={{ padding: "1.2rem" }}>
                    <div style={{ fontSize: "0.75rem", color: "#265CAA", fontWeight: 700, letterSpacing: "0.04em" }}>
                      {item.year}
                    </div>
                    <div style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1rem", color: "#24235C", marginTop: "2px" }}>
                      {item.title}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Team & Loyalty Endorsement */}
      <section style={{ padding: "4.5rem 1.5rem", backgroundColor: "#F0F4FA", borderTop: "1px solid #E2E8F0" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <Reveal direction="up">
            <div style={{ textAlign: "center", marginBottom: "2.8rem" }}>
              <div style={{
                display: "inline-block",
                backgroundColor: "#FFFFFF",
                color: "#265CAA",
                padding: "0.3rem 0.9rem",
                borderRadius: "20px",
                fontSize: "0.78rem",
                fontWeight: 700,
                marginBottom: "0.8rem",
                border: "1px solid #E2E8F0"
              }}>
                COMPANY CULTURE
              </div>
              <h3 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2rem", color: "#24235C", margin: "0 0 0.5rem 0" }}>
                Voices from Our Leadership & Team
              </h3>
              <p style={{ fontSize: "0.95rem", color: "#64748B" }}>
                Reflecting decades of loyalty, pride and employee-first culture at Pure Ice Cream Co. L.L.C.
              </p>
            </div>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
            {TESTIMONIALS.slice(2, 5).map((t, idx) => (
              <Reveal key={t.name} direction="up" delay={idx * 100}>
                <div
                  className="card"
                  style={{
                    backgroundColor: "#FFFFFF",
                    padding: "2rem",
                    borderRadius: "12px",
                    border: "1px solid #E2E8F0",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between"
                  }}
                >
                  <p style={{ fontSize: "0.9rem", color: "#64748B", fontStyle: "italic", lineHeight: 1.75, marginBottom: "1.5rem" }}>
                    "{t.quote}"
                  </p>
                  <div style={{ borderTop: "1px solid #F0F4FA", paddingTop: "1rem" }}>
                    <div style={{ fontWeight: 700, color: "#24235C", fontSize: "0.98rem" }}>{t.name}</div>
                    <div style={{ fontSize: "0.8rem", color: "#265CAA", fontWeight: 600 }}>{t.role}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section style={{ backgroundColor: "#24235C", color: "#FFFFFF", padding: "4rem 1.5rem", textAlign: "center" }}>
        <Reveal direction="fade">
          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            <h2 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2.1rem", color: "#FFFFFF", marginBottom: "1rem" }}>
              Explore Our Comprehensive Product Lines
            </h2>
            <p style={{ fontSize: "0.98rem", color: "#CBD5E1", marginBottom: "2rem", lineHeight: 1.75 }}>
              Discover our complete range of Retail Ice Cream, 4L Bulk Packs, HoReCa foodservice tubs, and authentic dairy foods.
            </p>
            <button className="btn-primary" onClick={() => handleNav("products")} style={{ padding: "0.8rem 2.2rem", border: "1px solid #D4BC8A" }}>
              <span>View Product Catalog</span>
              <span className="btn-arrow">→</span>
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
