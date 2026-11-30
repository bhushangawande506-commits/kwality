import { Page } from "../components/Header";
import { Reveal } from "../components/motion";

interface PrivateLabelPageProps {
  onNavigate: (page: Page) => void;
}

export default function PrivateLabelPage({ onNavigate }: PrivateLabelPageProps) {
  const handleNav = (page: Page) => {
    onNavigate(page);
    window.scrollTo(0, 0);
  };

  return (
    <div style={{ backgroundColor: "#F8FAFC", color: "#0F172A", overflowX: "hidden" }}>
      {/* Header Banner */}
      <section style={{ backgroundColor: "#24235C", padding: "4.5rem 1.5rem", textAlign: "center", color: "#FFFFFF" }}>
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
              CONTRACT MANUFACTURING & CO-PACKING
            </div>
            <h1 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2.8rem", color: "#FFFFFF", marginBottom: "1rem", marginTop: 0 }}>
              Private Label & Co-Packing Solutions
            </h1>
            <p style={{ fontSize: "1.08rem", color: "#CBD5E1", lineHeight: 1.8, margin: 0 }}>
              Pure Ice Cream Co. L.L.C. is the largest Private Label ice cream manufacturer in the G.C.C., offering multiple formats and turnkey contract services to regional and multinational clients.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Main Capabilities Overview */}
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
                OVER 30 YEARS OF CO-PACKING EXCELLENCE
              </div>
              <h2 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2.2rem", color: "#24235C", marginBottom: "1.2rem", marginTop: 0 }}>
                End-to-End Contract Manufacturing for Leading Brands
              </h2>
              <p style={{ fontSize: "0.98rem", color: "#64748B", lineHeight: 1.85, marginBottom: "1rem" }}>
                Since launching our formal co-packing business in 1990, Pure Ice Cream Co. L.L.C. has served as the trusted manufacturing backbone for international brands, regional hypermarkets, and institutional foodservice distributors.
              </p>
              <p style={{ fontSize: "0.98rem", color: "#64748B", lineHeight: 1.85, marginBottom: "1.8rem" }}>
                Our advanced Sharjah manufacturing facility features proprietary continuous extrusion lines, multi-format cup and cone fillers, and extensive cold-storage facilities with temperature-controlled loading bays. In 2019, our manufacturing standards were recognized with a prestigious licensed co-branding partnership with Warner Bros.
              </p>
              <button className="btn-primary" onClick={() => handleNav("contact")} style={{ padding: "0.75rem 1.8rem" }}>
                <span>Inquire for Contract Manufacturing</span>
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </Reveal>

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
                marginBottom: "1.4rem",
                borderBottom: "2px solid #E2E8F0",
                paddingBottom: "0.6rem"
              }}>
                Why Brands Choose Kwality
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem", fontSize: "0.9rem", color: "#64748B" }}>
                <div>
                  <strong style={{ color: "#24235C" }}>30+ Years Experience:</strong> Co-packing pioneer in the GCC since 1990.
                </div>
                <div>
                  <strong style={{ color: "#24235C" }}>Turnkey Formulation:</strong> In-house dairy food scientists for bespoke recipe creation.
                </div>
                <div>
                  <strong style={{ color: "#24235C" }}>Multi-Format Extrusion:</strong> Sticks, cones, ripple cups, tubs (120ml to 5L).
                </div>
                <div>
                  <strong style={{ color: "#24235C" }}>Licensed Manufacturing:</strong> Proven ability to meet multinational corporate standards.
                </div>
                <div>
                  <strong style={{ color: "#24235C" }}>Full Cold Chain Support:</strong> Temperature-regulated warehouse and distribution network.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contract Manufacturing Services Matrix */}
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
                PACKAGING CAPABILITIES
              </div>
              <h2 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2.2rem", color: "#24235C", margin: "0 0 0.8rem 0" }}>
                Comprehensive Private Label Formats
              </h2>
              <p style={{ fontSize: "1rem", color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
                Tailored packaging and product execution for retail private labels and foodservice contracts.
              </p>
            </div>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "2rem" }}>
            {[
              {
                title: "Impulse & Novelties",
                formats: "Waffle Cones, Sticks, Bars, Water Ices",
                desc: "High-speed automated cone dispensing, chocolate spray lining, and continuous extrusion novelty lines."
              },
              {
                title: "Cups & Family Tubs",
                formats: "100ml, 120ml, 500ml, 1L, 2L Tubs",
                desc: "Automatic filling and sealing with custom branded lids, foil seals, and in-mold labeling options."
              },
              {
                title: "HoReCa & Catering 4L/5L",
                formats: "4 Litre & 5 Litre Foodservice Tubs",
                desc: "Standardized dimensions for restaurant display freezers, scoop parlors, and institutional catering operations."
              },
              {
                title: "Dairy Foods & Paneer",
                formats: "Fresh & IQF Frozen Paneer Blocks",
                desc: "Contract manufacturing of authentic cottage cheese and dairy foods for ethnic and mainstream supermarket brands."
              }
            ].map((s, idx) => (
              <Reveal key={s.title} direction="up" delay={idx * 90}>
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
                    boxShadow: "0 4px 14px rgba(36, 35, 92, 0.04)"
                  }}
                >
                  <div style={{ fontSize: "0.8rem", color: "#265CAA", fontWeight: 700, marginBottom: "0.5rem", letterSpacing: "0.03em" }}>
                    {s.formats}
                  </div>
                  <h3 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.25rem", color: "#24235C", margin: "0 0 0.6rem 0" }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: "0.88rem", color: "#64748B", lineHeight: 1.65, margin: 0 }}>
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section style={{ backgroundColor: "#24235C", color: "#FFFFFF", padding: "4.5rem 1.5rem", textAlign: "center" }}>
        <Reveal direction="fade">
          <div style={{ maxWidth: "750px", margin: "0 auto" }}>
            <h2 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2.1rem", color: "#FFFFFF", marginBottom: "1rem" }}>
              Initiate a Private Label Consultation
            </h2>
            <p style={{ fontSize: "0.98rem", color: "#CBD5E1", lineHeight: 1.75, marginBottom: "2rem" }}>
              Speak directly with our technical production team in Sharjah regarding minimum batch sizes, formulation requirements, packaging specifications, and timeline.
            </p>
            <button
              className="btn-primary"
              onClick={() => handleNav("contact")}
              style={{ padding: "0.8rem 2.4rem", fontSize: "1rem", border: "1px solid #D4BC8A" }}
            >
              <span>Submit Private Label Enquiry</span>
              <span className="btn-arrow">→</span>
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
