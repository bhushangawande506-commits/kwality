import { Page } from "../components/Header";
import { COMPANY_INFO, TESTIMONIALS } from "../data/kwalityData";
import { Reveal, StatCounter } from "../components/motion";

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const handleNav = (page: Page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ backgroundColor: "#F8FAFC", color: "#0F172A", overflowX: "hidden" }}>
      {/* =========================================================================
          1. HERO SECTION: Full-Width, Visually Immersive (~85vh)
          ========================================================================= */}
      <section className="hero-fullwidth">
        {/* Background Landscape Photo with Dark Cinematic Overlay (Responsive WebP + LCP Priority) */}
        <picture>
          <source
            media="(max-width: 768px)"
            srcSet="/assets/kwality/gallery/Gulf Food 2020-mobile.webp"
            type="image/webp"
          />
          <source
            srcSet="/assets/kwality/gallery/Gulf Food 2020.webp"
            type="image/webp"
          />
          <img
            src="/assets/kwality/gallery/Gulf Food 2020.webp"
            alt="Kwality International Presence"
            className="hero-bg-media"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            width={1920}
            height={1440}
          />
        </picture>
        <div className="hero-overlay" />

        {/* Ambient Subtle Glow */}
        <div
          style={{
            position: "absolute",
            top: "-15%",
            right: "15%",
            width: "550px",
            height: "550px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(212, 188, 138, 0.18) 0%, rgba(36, 35, 92, 0) 70%)",
            pointerEvents: "none"
          }}
          className="animate-ambient"
        />

        <div style={{
          maxWidth: "1280px",
          width: "100%",
          margin: "0 auto",
          padding: "5.5rem 1.5rem 4.5rem",
          position: "relative",
          zIndex: 2,
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: "3.5rem",
          alignItems: "center"
        }}>
          {/* Hero Left: Impactful Typography & Minimal Copy */}
          <div>
            <Reveal direction="fade" delay={50}>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(212, 188, 138, 0.4)",
                padding: "0.4rem 1.1rem",
                borderRadius: "30px",
                fontSize: "0.82rem",
                fontWeight: 700,
                color: "#D4BC8A",
                marginBottom: "1.4rem",
                letterSpacing: "0.06em"
              }}>
                <span style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: "#C33F97",
                  display: "inline-block",
                  boxShadow: "0 0 8px #C33F97"
                }}></span>
                <span>ESTABLISHED 1977 IN SHARJAH, UAE • PURE ICE CREAM CO. L.L.C.</span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={150}>
              <h1 style={{
                fontFamily: "Lora, serif",
                fontWeight: 700,
                fontSize: "clamp(2.5rem, 4.2vw, 3.8rem)",
                color: "#FFFFFF",
                lineHeight: 1.15,
                margin: "0 0 1.2rem 0",
                textShadow: "0 4px 18px rgba(0, 0, 0, 0.35)"
              }}>
                Pioneering Frozen Treats & Authentic Foods in the Gulf
              </h1>
            </Reveal>

            <Reveal direction="up" delay={250}>
              <p style={{
                fontSize: "1.12rem",
                color: "#E2E8F0",
                lineHeight: 1.8,
                marginBottom: "2.2rem",
                maxWidth: "580px",
                fontWeight: 400
              }}>
                Pure Ice Cream Co. L.L.C. built the first commercial ice cream facility in the United Arab Emirates in 1977. Today, Kwality delivers pure dairy indulgence across 9,000+ GCC outlets and exports to over 20 nations worldwide.
              </p>
            </Reveal>

            <Reveal direction="up" delay={350}>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
                <button
                  className="btn-primary"
                  onClick={() => handleNav("products")}
                  style={{
                    backgroundColor: "#265CAA",
                    borderColor: "#D4BC8A",
                    padding: "0.85rem 2rem",
                    fontSize: "1rem",
                    boxShadow: "0 6px 20px rgba(38, 92, 170, 0.4)"
                  }}
                >
                  <span>Explore Our Products</span>
                  <span className="btn-arrow">→</span>
                </button>

                <button
                  onClick={() => handleNav("about")}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    backdropFilter: "blur(6px)",
                    color: "#FFFFFF",
                    border: "1.5px solid rgba(255, 255, 255, 0.4)",
                    padding: "0.8rem 1.8rem",
                    borderRadius: "6px",
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 600,
                    fontSize: "0.98rem",
                    cursor: "pointer",
                    transition: "all 0.25s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#FFFFFF";
                    e.currentTarget.style.color = "#24235C";
                    e.currentTarget.style.borderColor = "#FFFFFF";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.08)";
                    e.currentTarget.style.color = "#FFFFFF";
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.4)";
                  }}
                >
                  Corporate Profile
                </button>

                <button
                  onClick={() => handleNav("privatelabel")}
                  style={{
                    backgroundColor: "transparent",
                    color: "#D4BC8A",
                    border: "none",
                    padding: "0.8rem 1rem",
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.textDecoration = "underline"}
                  onMouseLeave={(e) => e.currentTarget.style.textDecoration = "none"}
                >
                  <span>Private Label & B2B</span>
                  <span>→</span>
                </button>
              </div>
            </Reveal>
          </div>

          {/* Hero Right: Large Flagship Visual Showcase */}
          <Reveal direction="right" delay={200}>
            <div style={{ position: "relative", textAlign: "center" }}>
              {/* Background ambient circular frame */}
              <div style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "360px",
                height: "360px",
                borderRadius: "50%",
                backgroundColor: "rgba(38, 92, 170, 0.25)",
                border: "2px dashed rgba(212, 188, 138, 0.35)",
                filter: "blur(2px)",
                pointerEvents: "none"
              }} />

              {/* Layered Showcase with Flagship Products */}
              <div
                className="animate-float"
                style={{
                  position: "relative",
                  zIndex: 2,
                  display: "inline-block",
                  padding: "1rem"
                }}
              >
                <img
                  src="/assets/kwality/horeca/Pistachio.webp"
                  alt="Kwality Signature Gourmet Pistachio Tub"
                  decoding="async"
                  width={720}
                  height={720}
                  style={{
                    maxHeight: "360px",
                    maxWidth: "100%",
                    objectFit: "contain",
                    filter: "drop-shadow(0 25px 35px rgba(0, 0, 0, 0.5))"
                  }}
                />

                {/* Overlaid Secondary Hero Visual (Jumbo Cone) */}
                <div style={{
                  position: "absolute",
                  bottom: "-20px",
                  right: "-20px",
                  transform: "rotate(12deg)",
                  filter: "drop-shadow(0 15px 25px rgba(0, 0, 0, 0.45))",
                  transition: "transform 0.4s ease"
                }}>
                  <img
                    src="/assets/kwality/retail/JumboCone.webp"
                    alt="Kwality Jumbo Cone"
                    decoding="async"
                    width={400}
                    height={400}
                    style={{ maxHeight: "200px", width: "auto" }}
                  />
                </div>

                {/* Overlaid Royal Koolfi Sundae */}
                <div style={{
                  position: "absolute",
                  bottom: "-15px",
                  left: "-25px",
                  transform: "rotate(-8deg)",
                  filter: "drop-shadow(0 15px 25px rgba(0, 0, 0, 0.45))"
                }}>
                  <img
                    src="/assets/kwality/retail/RoyalKoolfiSunde.webp"
                    alt="Kwality Royal Koolfi Sundae"
                    decoding="async"
                    width={340}
                    height={340}
                    style={{ maxHeight: "170px", width: "auto" }}
                  />
                </div>
              </div>

              {/* Quality Certification Floating Badge */}
              <div style={{
                position: "absolute",
                top: "10px",
                left: "10px",
                backgroundColor: "rgba(36, 35, 92, 0.88)",
                backdropFilter: "blur(10px)",
                border: "1.5px solid #D4BC8A",
                padding: "0.6rem 1rem",
                borderRadius: "10px",
                color: "#FFFFFF",
                textAlign: "left",
                boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
                zIndex: 3
              }}>
                <div style={{ fontSize: "0.72rem", color: "#D4BC8A", fontWeight: 700, letterSpacing: "0.05em" }}>
                  GCC'S #1 CO-PACKER
                </div>
                <div style={{ fontSize: "0.92rem", fontWeight: 700 }}>
                  40+ Years Pure Dairy
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <style>{`
          @media (max-width: 992px) {
            .hero-fullwidth > div {
              grid-template-columns: 1fr !important;
              padding-top: 4rem !important;
              text-align: center;
            }
            .hero-fullwidth h1 {
              font-size: 2.4rem !important;
            }
            .hero-fullwidth p {
              margin: 0 auto 1.8rem auto !important;
            }
            .hero-fullwidth div[style*="display: flex; gap: 1rem"] {
              justify-content: center !important;
            }
          }
        `}</style>
      </section>

      {/* =========================================================================
          2. CORPORATE SCALE IN NUMBERS: Animated Metric Bar
          ========================================================================= */}
      <section style={{
        backgroundColor: "#24235C",
        borderTop: "1px solid rgba(212, 188, 138, 0.3)",
        borderBottom: "1px solid rgba(212, 188, 138, 0.3)",
        padding: "3.5rem 1.5rem",
        color: "#FFFFFF",
        position: "relative"
      }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "2.5rem",
            alignItems: "center"
          }}>
            {COMPANY_INFO.stats.map((stat) => (
              <StatCounter
                key={stat.label}
                value={stat.value}
                label={stat.label}
                subtext={stat.subtext}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. LARGE VISUAL SECTION: "Company Heritage & Pure Ice Cream Co."
             Editorial alternating split with 4K authentic photography
          ========================================================================= */}
      <section style={{ padding: "6rem 1.5rem", backgroundColor: "#FFFFFF" }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.05fr 0.95fr",
          gap: "4.5rem",
          alignItems: "center"
        }}>
          {/* Left: Massive High-Resolution Editorial Visual */}
          <Reveal direction="left">
            <div className="editorial-img-frame" style={{ height: "540px" }}>
              <img
                src="/assets/kwality/retail/Aboutus_new.jpg"
                alt="Kwality Pure Ice Cream Co Heritage"
              />
              <div style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "2rem",
                background: "linear-gradient(to top, rgba(36, 35, 92, 0.92) 0%, rgba(36, 35, 92, 0) 100%)",
                color: "#FFFFFF"
              }}>
                <div style={{ color: "#D4BC8A", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.06em", marginBottom: "4px" }}>
                  PURE ICE CREAM CO. L.L.C. • SHARJAH, UAE
                </div>
                <div style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.3rem" }}>
                  The UAE's 1st Commercial Ice Cream Facility
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Heritage Content & Milestones */}
          <Reveal direction="right" delay={150}>
            <div>
              <div style={{
                display: "inline-block",
                backgroundColor: "#F0F4FA",
                color: "#265CAA",
                padding: "0.35rem 1rem",
                borderRadius: "20px",
                fontSize: "0.8rem",
                fontWeight: 700,
                marginBottom: "1.2rem",
                border: "1px solid #E2E8F0",
                letterSpacing: "0.05em"
              }}>
                PIONEERING THE REGION SINCE 1977
              </div>
              <h2 style={{
                fontFamily: "Lora, serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 3vw, 2.6rem)",
                color: "#24235C",
                lineHeight: 1.25,
                margin: "0 0 1.2rem 0"
              }}>
                Four Decades of Purity, Innovation and Regional Trust
              </h2>
              <p style={{ fontSize: "1.02rem", color: "#64748B", lineHeight: 1.85, marginBottom: "1.2rem" }}>
                Kwality is one of India's earliest ice cream brands, established in 1961. Expanding to the Gulf in 1977, our founders founded <strong>Pure Ice Cream Co. L.L.C.</strong> in Sharjah — commissioning the first ever ice cream factory in the UAE and launching Kwality as the first regional brand.
              </p>
              <p style={{ fontSize: "1.02rem", color: "#64748B", lineHeight: 1.85, marginBottom: "1.8rem" }}>
                Under the strategic ownership of the Mumbai-based <strong>Graviss Group</strong>, Kwality modernized operations with high-speed continuous extrusion, temperature-controlled fleet logistics, and introduced landmark authentic foods like packaged Paneer blocks and HoReCa specialty tubs.
              </p>

              {/* Historical Milestone Highlights */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
                marginBottom: "2rem"
              }}>
                {[
                  { yr: "1977", desc: "1st Ice Cream Factory in the UAE" },
                  { yr: "1978", desc: "Introduced Malai Pista Kulfi" },
                  { yr: "1990", desc: "Pioneered GCC Private Label Co-Packing" },
                  { yr: "1998", desc: "Launched Packaged Fresh Paneer Blocks" }
                ].map((item) => (
                  <div
                    key={item.yr}
                    style={{
                      backgroundColor: "#F0F4FA",
                      padding: "0.9rem 1.1rem",
                      borderRadius: "8px",
                      borderLeft: "3px solid #265CAA"
                    }}
                  >
                    <div style={{ color: "#24235C", fontWeight: 700, fontSize: "0.95rem" }}>{item.yr}</div>
                    <div style={{ color: "#64748B", fontSize: "0.82rem", lineHeight: 1.4 }}>{item.desc}</div>
                  </div>
                ))}
              </div>

              <button className="btn-primary" onClick={() => handleNav("about")}>
                <span>Explore Full Company Heritage & Milestones</span>
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </Reveal>
        </div>

        <style>{`
          @media (max-width: 992px) {
            section > div[style*="grid-template-columns: 1.05fr 0.95fr"] {
              grid-template-columns: 1fr !important;
              gap: 2.5rem !important;
            }
          }
        `}</style>
      </section>

      {/* =========================================================================
          4. CINEMATIC FULL-WIDTH DIVISION BANNER
          ========================================================================= */}
      <section className="visual-banner-strip" style={{ minHeight: "360px", padding: "5rem 1.5rem" }}>
        <img
          src="/assets/kwality/bulkpack/Bulk Pack Banner.jpg"
          alt="Kwality Manufacturing and Product Range"
          className="visual-banner-bg"
        />
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to right, rgba(36, 35, 92, 0.92) 0%, rgba(36, 35, 92, 0.75) 60%, rgba(38, 92, 170, 0.5) 100%)",
          pointerEvents: "none"
        }} />

        <div style={{ maxWidth: "1240px", margin: "0 auto", position: "relative", zIndex: 2 }}>
          <Reveal direction="fade">
            <div style={{ maxWidth: "780px" }}>
              <div style={{
                color: "#D4BC8A",
                fontWeight: 700,
                fontSize: "0.85rem",
                letterSpacing: "0.08em",
                marginBottom: "0.8rem"
              }}>
                COMPREHENSIVE B2B & CONSUMER PORTFOLIO
              </div>
              <h2 style={{
                fontFamily: "Lora, serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 3.4vw, 2.9rem)",
                color: "#FFFFFF",
                lineHeight: 1.25,
                margin: "0 0 1rem 0"
              }}>
                From Retail Impulse Treats to 4L Commercial Catering Tubs
              </h2>
              <p style={{ fontSize: "1.05rem", color: "#E2E8F0", lineHeight: 1.75, margin: "0 0 1.8rem 0" }}>
                Five specialized product divisions engineered to serve impulse consumers, premier supermarket chains, wedding banquet caterers, hotel chefs, and private label partners.
              </p>
              <button
                className="btn-primary"
                onClick={() => handleNav("products")}
                style={{ backgroundColor: "#265CAA", borderColor: "#D4BC8A" }}
              >
                <span>Browse Entire Product Catalog</span>
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================================
          5. THE 5 LARGE VISUAL CATEGORY BLOCKS (Image-Led, Art-Directed)
          ========================================================================= */}
      <section style={{ padding: "6rem 1.5rem", backgroundColor: "#F0F4FA" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <Reveal direction="fade">
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <div style={{
                display: "inline-block",
                backgroundColor: "#FFFFFF",
                color: "#265CAA",
                padding: "0.35rem 1rem",
                borderRadius: "20px",
                fontSize: "0.8rem",
                fontWeight: 700,
                marginBottom: "0.8rem",
                border: "1px solid #E2E8F0",
                letterSpacing: "0.05em"
              }}>
                SPECIALIZED PRODUCT DIVISIONS
              </div>
              <h2 style={{
                fontFamily: "Lora, serif",
                fontWeight: 700,
                fontSize: "clamp(2.2rem, 3.2vw, 2.7rem)",
                color: "#24235C",
                margin: "0 0 0.8rem 0"
              }}>
                Explore Our Core Product Portfolios
              </h2>
              <p style={{ fontSize: "1.05rem", color: "#64748B", maxWidth: "660px", margin: "0 auto" }}>
                Every category features original formulations, pure dairy ingredients, and export-compliant cold packaging.
              </p>
            </div>
          </Reveal>

          {/* Division 1: Retail Ice Cream (Large Landscape Showcase) */}
          <Reveal direction="up" delay={50}>
            <div className="visual-category-block" style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 0.9fr",
              marginBottom: "2.5rem",
              alignItems: "center"
            }}>
              <div style={{
                backgroundColor: "#FFFFFF",
                padding: "3.5rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center"
              }}>
                <div style={{ color: "#265CAA", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>
                  DIVISION 01 • RETAIL & ON-THE-GO
                </div>
                <h3 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2rem", color: "#24235C", margin: "0 0 0.8rem 0" }}>
                  Retail Ice Cream Portfolio
                </h3>
                <p style={{ fontSize: "1rem", color: "#64748B", lineHeight: 1.8, marginBottom: "1.5rem" }}>
                  Impulse waffle cones, chocolate-coated sticks, water ices, and family sundae cups. Featuring iconic favorites including <strong>Jumbo Cone</strong>, <strong>Triple Chocolate Bar</strong>, <strong>Berry Splash</strong>, and <strong>Royal Koolfi Sundae</strong>. Available in over 6,000 retail supermarkets and grocery stores across the UAE.
                </p>
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
                  <button className="btn-primary" onClick={() => handleNav("products")}>
                    <span>View Retail Products</span>
                    <span className="btn-arrow">→</span>
                  </button>
                  <span style={{ fontSize: "0.88rem", color: "#265CAA", fontWeight: 600 }}>100% Pure Cow's Milk</span>
                </div>
              </div>

              {/* Large Product Photography Composition */}
              <div style={{
                backgroundColor: "#F8FAFC",
                padding: "2.5rem",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "1.5rem",
                borderLeft: "1px solid #E2E8F0",
                minHeight: "340px"
              }}>
                <img
                  src="/assets/kwality/retail/JumboCone.png"
                  alt="Kwality Jumbo Cone"
                  className="category-img"
                  style={{ maxHeight: "250px", objectFit: "contain", filter: "drop-shadow(0 15px 25px rgba(0,0,0,0.12))" }}
                />
                <img
                  src="/assets/kwality/retail/TripleChocolate.png"
                  alt="Kwality Triple Chocolate Stick"
                  className="category-img"
                  style={{ maxHeight: "240px", objectFit: "contain", filter: "drop-shadow(0 15px 25px rgba(0,0,0,0.12))" }}
                />
                <img
                  src="/assets/kwality/retail/RoyalKoolfiSunde.png"
                  alt="Kwality Royal Koolfi Sundae"
                  className="category-img"
                  style={{ maxHeight: "210px", objectFit: "contain", filter: "drop-shadow(0 15px 25px rgba(0,0,0,0.12))" }}
                />
              </div>
            </div>
          </Reveal>

          {/* Grid of Two Large Blocks: Bulk Pack 4L & HoReCa Gourmet */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5rem", marginBottom: "2.5rem" }}>
            {/* Division 2: Bulk Pack 4L */}
            <Reveal direction="up" delay={100}>
              <div className="visual-category-block" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <div style={{
                  backgroundColor: "#F8FAFC",
                  padding: "2.5rem 1.5rem",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "1.2rem",
                  borderBottom: "1px solid #E2E8F0",
                  height: "260px"
                }}>
                  <img
                    src="/assets/kwality/bulkpack/Vanilla 4Ltr.png"
                    alt="Kwality Vanilla 4L Tub"
                    className="category-img"
                    style={{ maxHeight: "200px", objectFit: "contain", filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.12))" }}
                  />
                  <img
                    src="/assets/kwality/bulkpack/Malai Pista Kulfi 4Ltr.png"
                    alt="Kwality Malai Pista Kulfi 4L Tub"
                    className="category-img"
                    style={{ maxHeight: "200px", objectFit: "contain", filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.12))" }}
                  />
                </div>
                <div style={{ padding: "2.5rem", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ color: "#265CAA", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.05em", marginBottom: "0.4rem" }}>
                      DIVISION 02 • CATERING & INSTITUTIONAL
                    </div>
                    <h3 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.6rem", color: "#24235C", margin: "0 0 0.8rem 0" }}>
                      Bulk Pack 4L Commercial Tubs
                    </h3>
                    <p style={{ fontSize: "0.95rem", color: "#64748B", lineHeight: 1.75, margin: 0 }}>
                      Specifically engineered for hotel banquets, wedding caterers, and buffet service. Available in 4-litre format with easy-scoop density and airtight re-sealable industrial packaging across classic and authentic Indian flavors.
                    </p>
                  </div>
                  <button
                    className="btn-outline"
                    onClick={() => handleNav("products")}
                    style={{ marginTop: "1.8rem", width: "fit-content" }}
                  >
                    <span>View Catering Tubs</span>
                    <span className="btn-arrow">→</span>
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Division 3: HoReCa Gourmet */}
            <Reveal direction="up" delay={200}>
              <div className="visual-category-block" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <div style={{
                  backgroundColor: "#F8FAFC",
                  padding: "2.5rem 1.5rem",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "1.2rem",
                  borderBottom: "1px solid #E2E8F0",
                  height: "260px"
                }}>
                  <img
                    src="/assets/kwality/horeca/Pistachio.png"
                    alt="Kwality HoReCa Gourmet Pistachio"
                    className="category-img"
                    style={{ maxHeight: "210px", objectFit: "contain", filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.12))" }}
                  />
                  <img
                    src="/assets/kwality/horeca/Rasberry Ripple.png"
                    alt="Kwality HoReCa Raspberry Ripple"
                    className="category-img"
                    style={{ maxHeight: "210px", objectFit: "contain", filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.12))" }}
                  />
                </div>
                <div style={{ padding: "2.5rem", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ color: "#265CAA", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.05em", marginBottom: "0.4rem" }}>
                      DIVISION 03 • PARLOR & RESTAURANTS
                    </div>
                    <h3 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.6rem", color: "#24235C", margin: "0 0 0.8rem 0" }}>
                      HoReCa Gourmet 5L Specialties
                    </h3>
                    <p style={{ fontSize: "0.95rem", color: "#64748B", lineHeight: 1.75, margin: 0 }}>
                      Artisan formulations crafted for culinary chefs and luxury ice cream scoop parlors. High overrun resistance, premium texture, and distinct flavor creations including Butter Pecan, Salted Caramel, Pralines & Cream, and natural fruit Sorbets.
                    </p>
                  </div>
                  <button
                    className="btn-outline"
                    onClick={() => handleNav("products")}
                    style={{ marginTop: "1.8rem", width: "fit-content" }}
                  >
                    <span>View Gourmet Parlor Range</span>
                    <span className="btn-arrow">→</span>
                  </button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Grid of Two Large Blocks: Food Products & Private Label */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5rem" }}>
            {/* Division 4: Food Products */}
            <Reveal direction="up" delay={150}>
              <div className="visual-category-block" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <div style={{
                  backgroundColor: "#24235C",
                  padding: "3rem 2rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  borderBottom: "1px solid #E2E8F0",
                  height: "260px",
                  color: "#FFFFFF",
                  textAlign: "center"
                }}>
                  <div style={{ color: "#D4BC8A", fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.08em", marginBottom: "6px" }}>
                    AUTHENTIC ETHNIC HERITAGE
                  </div>
                  <div style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.8rem", marginBottom: "8px" }}>
                    Fresh & IQF Frozen Paneer
                  </div>
                  <div style={{ fontSize: "0.9rem", color: "#CBD5E1", maxWidth: "340px" }}>
                    100% Pure Cow's Milk Cottage Cheese & Dairy Specialties
                  </div>
                </div>
                <div style={{ padding: "2.5rem", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ color: "#265CAA", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.05em", marginBottom: "0.4rem" }}>
                      DIVISION 04 • DAIRY FOODS & GRAINS
                    </div>
                    <h3 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.6rem", color: "#24235C", margin: "0 0 0.8rem 0" }}>
                      Kwality Foods Portfolio
                    </h3>
                    <p style={{ fontSize: "0.95rem", color: "#64748B", lineHeight: 1.75, margin: 0 }}>
                      Beyond ice cream, Pure Ice Cream Co. pioneered packaged fresh paneer in the UAE in 1998. Today our food division supplies pure Malai Paneer, IQF frozen green peas and mixed vegetables, and aged Indian Basmati Rice across the region.
                    </p>
                  </div>
                  <button
                    className="btn-outline"
                    onClick={() => handleNav("products")}
                    style={{ marginTop: "1.8rem", width: "fit-content" }}
                  >
                    <span>View Food Portfolio</span>
                    <span className="btn-arrow">→</span>
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Division 5: Private Label */}
            <Reveal direction="up" delay={250}>
              <div className="visual-category-block" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <div style={{
                  backgroundColor: "#265CAA",
                  padding: "3rem 2rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  borderBottom: "1px solid #E2E8F0",
                  height: "260px",
                  color: "#FFFFFF",
                  textAlign: "center"
                }}>
                  <div style={{ color: "#D4BC8A", fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.08em", marginBottom: "6px" }}>
                    CONTRACT MANUFACTURING
                  </div>
                  <div style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.8rem", marginBottom: "8px" }}>
                    #1 GCC Private Label Partner
                  </div>
                  <div style={{ fontSize: "0.9rem", color: "#E2E8F0", maxWidth: "340px" }}>
                    Turnkey Formulations, Continuous Extrusion & Licensed Co-Packing
                  </div>
                </div>
                <div style={{ padding: "2.5rem", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ color: "#265CAA", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.05em", marginBottom: "0.4rem" }}>
                      DIVISION 05 • B2B CO-PACKING
                    </div>
                    <h3 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.6rem", color: "#24235C", margin: "0 0 0.8rem 0" }}>
                      Private Label Solutions
                    </h3>
                    <p style={{ fontSize: "0.95rem", color: "#64748B", lineHeight: 1.75, margin: 0 }}>
                      The largest private label ice cream manufacturer in the GCC. Serving multinational brands, hypermarket house labels, and institutional foodservice distributors with bespoke recipe development, multiple packaging formats, and licensed manufacturing credentials.
                    </p>
                  </div>
                  <button
                    className="btn-primary"
                    onClick={() => handleNav("privatelabel")}
                    style={{ marginTop: "1.8rem", width: "fit-content" }}
                  >
                    <span>Explore Co-Packing Capabilities</span>
                    <span className="btn-arrow">→</span>
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <style>{`
          @media (max-width: 992px) {
            .visual-category-block[style*="grid-template-columns: 1.1fr 0.9fr"] {
              grid-template-columns: 1fr !important;
            }
            div[style*="grid-template-columns: 1fr 1fr"] {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>

      {/* =========================================================================
          6. ALTERNATING LARGE VISUAL: "Advanced Manufacturing & Cold Chain Logistics"
          ========================================================================= */}
      <section style={{ padding: "6rem 1.5rem", backgroundColor: "#FFFFFF" }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "0.95fr 1.05fr",
          gap: "4.5rem",
          alignItems: "center"
        }}>
          {/* Left: Manufacturing Content */}
          <Reveal direction="left">
            <div>
              <div style={{
                display: "inline-block",
                backgroundColor: "#F0F4FA",
                color: "#265CAA",
                padding: "0.35rem 1rem",
                borderRadius: "20px",
                fontSize: "0.8rem",
                fontWeight: 700,
                marginBottom: "1.2rem",
                border: "1px solid #E2E8F0",
                letterSpacing: "0.05em"
              }}>
                STATE-OF-THE-ART FACILITY
              </div>
              <h2 style={{
                fontFamily: "Lora, serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 3vw, 2.6rem)",
                color: "#24235C",
                lineHeight: 1.25,
                margin: "0 0 1.2rem 0"
              }}>
                Manufacturing Capabilities & Cold Chain Assurance
              </h2>
              <p style={{ fontSize: "1.02rem", color: "#64748B", lineHeight: 1.85, marginBottom: "1.8rem" }}>
                Our central production hub in Sharjah Industrial Area No. 2 operates around continuous extrusion lines, multi-format cone fillers, cup sealers, and automated blast freezers ensuring temperature integrity from production line to retail shelf.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem", marginBottom: "2.2rem" }}>
                {COMPANY_INFO.strengths.map((item) => (
                  <div
                    key={item.title}
                    style={{
                      backgroundColor: "#F8FAFC",
                      padding: "1.2rem",
                      borderRadius: "10px",
                      border: "1px solid #E2E8F0"
                    }}
                  >
                    <div style={{ fontSize: "1.6rem", marginBottom: "0.4rem" }}>{item.icon}</div>
                    <div style={{ fontFamily: "Lora, serif", fontWeight: 700, color: "#24235C", fontSize: "0.98rem", marginBottom: "0.3rem" }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: "0.82rem", color: "#64748B", lineHeight: 1.5 }}>
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>

              <button className="btn-primary" onClick={() => handleNav("contact")}>
                <span>Inquire for B2B Supply & Distribution</span>
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </Reveal>

          {/* Right: Large Landscape Exhibition & Infrastructure Image */}
          <Reveal direction="right" delay={150}>
            <div className="editorial-img-frame" style={{ height: "540px" }}>
              <img
                src="/assets/kwality/gallery/Gulf Food 2018.JPG"
                alt="Kwality International Trade & Infrastructure"
              />
              <div style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "2rem",
                background: "linear-gradient(to top, rgba(36, 35, 92, 0.92) 0%, rgba(36, 35, 92, 0) 100%)",
                color: "#FFFFFF"
              }}>
                <div style={{ color: "#D4BC8A", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.06em", marginBottom: "4px" }}>
                  INTERNATIONAL SHOWCASE • GULFOOD DUBAI
                </div>
                <div style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.3rem" }}>
                  Representing GCC Manufacturing on Global Stages
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <style>{`
          @media (max-width: 992px) {
            section > div[style*="grid-template-columns: 0.95fr 1.05fr"] {
              grid-template-columns: 1fr !important;
              gap: 2.5rem !important;
            }
          }
        `}</style>
      </section>

      {/* =========================================================================
          7. LARGE VISUAL GALLERY: International Exhibitions (Gulfood)
          ========================================================================= */}
      <section style={{ padding: "6rem 1.5rem", backgroundColor: "#F0F4FA", borderTop: "1px solid #E2E8F0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <Reveal direction="fade">
            <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <div style={{
                display: "inline-block",
                backgroundColor: "#FFFFFF",
                color: "#265CAA",
                padding: "0.35rem 1rem",
                borderRadius: "20px",
                fontSize: "0.8rem",
                fontWeight: 700,
                marginBottom: "0.8rem",
                border: "1px solid #E2E8F0",
                letterSpacing: "0.05em"
              }}>
                GLOBAL MARKET PRESENCE
              </div>
              <h2 style={{
                fontFamily: "Lora, serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 3.2vw, 2.6rem)",
                color: "#24235C",
                margin: "0 0 0.8rem 0"
              }}>
                Exhibitions & International Trade Showcases
              </h2>
              <p style={{ fontSize: "1.05rem", color: "#64748B", maxWidth: "640px", margin: "0 auto" }}>
                Annual participation at Gulfood Dubai and key trade forums, presenting regional innovation to commercial partners worldwide.
              </p>
            </div>
          </Reveal>

          {/* Panoramic 3-Column Image Showcase */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "2rem" }}>
            {[
              {
                img: "/assets/kwality/gallery/Gulf Food 2020.JPG",
                title: "Gulfood International Showcase",
                year: "Gulfood Dubai 2020",
                tag: "B2B Trade Relations"
              },
              {
                img: "/assets/kwality/gallery/Gulf Food 2017.JPG",
                title: "Middle East Food Manufacturing",
                year: "Gulfood Dubai 2017",
                tag: "Export Expansion"
              },
              {
                img: "/assets/kwality/gallery/Events-07.jpg",
                title: "Trade Partner & Consumer Activations",
                year: "Regional Events",
                tag: "Brand Heritage"
              }
            ].map((item, idx) => (
              <Reveal key={item.img} direction="up" delay={idx * 100}>
                <div className="editorial-img-frame" style={{ height: "380px" }}>
                  <img src={item.img} alt={item.title} />
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(36, 35, 92, 0.9) 0%, rgba(36, 35, 92, 0.2) 60%, transparent 100%)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    padding: "1.8rem",
                    color: "#FFFFFF"
                  }}>
                    <div style={{ color: "#D4BC8A", fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.06em", marginBottom: "4px" }}>
                      {item.year} • {item.tag}
                    </div>
                    <div style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.2rem" }}>
                      {item.title}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. TESTIMONIALS: Decades of Long-Standing Trade Partnerships
          ========================================================================= */}
      <section style={{ padding: "6rem 1.5rem", backgroundColor: "#FFFFFF" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <Reveal direction="fade">
            <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <div style={{
                display: "inline-block",
                backgroundColor: "#F0F4FA",
                color: "#265CAA",
                padding: "0.35rem 1rem",
                borderRadius: "20px",
                fontSize: "0.8rem",
                fontWeight: 700,
                marginBottom: "0.8rem",
                border: "1px solid #E2E8F0",
                letterSpacing: "0.05em"
              }}>
                DECASONED PARTNERSHIPS
              </div>
              <h2 style={{
                fontFamily: "Lora, serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 3.2vw, 2.6rem)",
                color: "#24235C",
                margin: "0 0 0.8rem 0"
              }}>
                Voices from Our Trusted Trade Partners
              </h2>
              <p style={{ fontSize: "1.05rem", color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
                Built upon mutual respect, uninterrupted cold supply, and dedicated commercial leadership.
              </p>
            </div>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2.2rem" }}>
            {TESTIMONIALS.slice(0, 3).map((item, index) => (
              <Reveal key={item.name} direction="up" delay={index * 120}>
                <div
                  className="card"
                  style={{
                    backgroundColor: "#FFFFFF",
                    padding: "2.4rem",
                    borderRadius: "14px",
                    border: "1px solid #E2E8F0",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "100%"
                  }}
                >
                  <p style={{ fontSize: "0.96rem", color: "#64748B", fontStyle: "italic", lineHeight: 1.8, marginBottom: "1.8rem" }}>
                    "{item.quote}"
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", borderTop: "1px solid #F0F4FA", paddingTop: "1.2rem" }}>
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", border: "2px solid #D4BC8A" }}
                      />
                    )}
                    <div>
                      <div style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.05rem", color: "#24235C" }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "#265CAA", fontWeight: 600 }}>
                        {item.role}
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "#64748B" }}>
                        {item.company}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          9. EXECUTIVE CORPORATE CALL-TO-ACTION (Deep Navy & Gold)
          ========================================================================= */}
      <section style={{
        backgroundColor: "#24235C",
        color: "#FFFFFF",
        padding: "5.5rem 1.5rem",
        position: "relative",
        textAlign: "center"
      }}>
        <Reveal direction="fade">
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <div style={{
              color: "#D4BC8A",
              fontWeight: 700,
              fontSize: "0.85rem",
              letterSpacing: "0.08em",
              marginBottom: "0.8rem"
            }}>
              COMMERCIAL PROCUREMENT & DISTRIBUTION
            </div>
            <h2 style={{
              fontFamily: "Lora, serif",
              fontWeight: 700,
              fontSize: "clamp(2.2rem, 3.5vw, 2.9rem)",
              color: "#FFFFFF",
              lineHeight: 1.25,
              margin: "0 0 1.2rem 0"
            }}>
              Partner with Pure Ice Cream Co. L.L.C.
            </h2>
            <p style={{
              fontSize: "1.08rem",
              color: "#CBD5E1",
              lineHeight: 1.8,
              marginBottom: "2.5rem"
            }}>
              Whether inquiring for national supermarket distribution, institutional foodservice catering supply, or private label contract manufacturing, our commercial team in Sharjah is ready to assist.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "1.2rem", flexWrap: "wrap" }}>
              <button
                className="btn-primary"
                onClick={() => handleNav("contact")}
                style={{
                  backgroundColor: "#265CAA",
                  borderColor: "#D4BC8A",
                  padding: "0.9rem 2.4rem",
                  fontSize: "1rem"
                }}
              >
                <span>Submit Commercial Enquiry</span>
                <span className="btn-arrow">→</span>
              </button>
              <button
                onClick={() => handleNav("products")}
                style={{
                  backgroundColor: "transparent",
                  color: "#FFFFFF",
                  border: "1.5px solid rgba(255, 255, 255, 0.4)",
                  padding: "0.9rem 2.2rem",
                  borderRadius: "6px",
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 600,
                  fontSize: "1rem",
                  cursor: "pointer",
                  transition: "all 0.25s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#FFFFFF";
                  e.currentTarget.style.color = "#24235C";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "#FFFFFF";
                }}
              >
                <span>View All 5 Divisions</span>
              </button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
