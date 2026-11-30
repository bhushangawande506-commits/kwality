import { Page } from "./Header";

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: Page) => {
    onNavigate(page);
    window.scrollTo(0, 0);
  };

  return (
    <footer style={{
      backgroundColor: "#24235C", // Deep Midnight Navy
      color: "#CBD5E1",
      fontFamily: "Poppins, sans-serif",
      borderTop: "4px solid #265CAA" // Primary Royal Blue
    }}>
      {/* Top Footer Banner */}
      <div style={{
        backgroundColor: "#1B1A46",
        padding: "1.5rem 1.5rem",
        borderBottom: "1px solid rgba(212, 188, 138, 0.2)"
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              padding: "6px 14px",
              borderRadius: "8px",
              border: "1px solid rgba(212, 188, 138, 0.3)"
            }}>
              <img
                src="/assets/kwality/company/Kwality Logo - White English-01.png"
                alt="Kwality"
                style={{ height: "30px", width: "auto", display: "block" }}
              />
            </div>
            <div>
              <div style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.1rem", color: "#FFFFFF" }}>
                Pure Ice Cream Co. L.L.C.
              </div>
              <div style={{ fontSize: "0.78rem", color: "#D4BC8A" }}>
                Part of the Graviss Group • Established 1977 in Sharjah, UAE
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              onClick={() => handleNav("contact")}
              className="btn-primary"
              style={{
                fontSize: "0.85rem",
                padding: "0.55rem 1.4rem",
                backgroundColor: "#265CAA",
                border: "1px solid #D4BC8A"
              }}
            >
              Partner With Us
            </button>
            <button
              onClick={() => handleNav("privatelabel")}
              style={{
                backgroundColor: "transparent",
                color: "#FFFFFF",
                border: "1px solid rgba(212, 188, 138, 0.5)",
                padding: "0.55rem 1.4rem",
                borderRadius: "6px",
                fontSize: "0.85rem",
                fontFamily: "Poppins, sans-serif",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.borderColor = "#D4BC8A";
                (e.target as HTMLElement).style.color = "#D4BC8A";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.borderColor = "rgba(212, 188, 138, 0.5)";
                (e.target as HTMLElement).style.color = "#FFFFFF";
              }}
            >
              Private Label Services
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "3.5rem 1.5rem 2.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "2.5rem", marginBottom: "3rem" }}>
          {/* Company Summary */}
          <div>
            <h4 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.1rem", color: "#FFFFFF", marginBottom: "1.2rem", marginTop: 0 }}>
              About Kwality
            </h4>
            <p style={{ fontSize: "0.88rem", color: "#94A3B8", lineHeight: 1.8, margin: "0 0 1rem 0" }}>
              Established in 1977 in Sharjah, Pure Ice Cream Co. L.L.C. pioneered commercial ice cream manufacturing in the Middle East. Over four decades of crafting premium frozen desserts and authentic Indian heritage foods.
            </p>
            <div style={{ fontSize: "0.82rem", color: "#D4BC8A", fontWeight: 600 }}>
              Direct distribution to 9,000+ retail outlets across the GCC.
            </div>
          </div>

          {/* Corporate Navigation */}
          <div>
            <h4 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: "1rem", color: "#FFFFFF", marginBottom: "1.2rem", marginTop: 0 }}>
              Corporate Navigation
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {[
                { label: "Corporate Home", page: "home" as Page },
                { label: "Company Profile & Heritage", page: "about" as Page },
                { label: "Product Portfolio", page: "products" as Page },
                { label: "Private Label & Co-Packing", page: "privatelabel" as Page },
                { label: "Corporate & Trade Contact", page: "contact" as Page },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNav(item.page)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    color: "#CBD5E1",
                    fontSize: "0.88rem",
                    padding: 0,
                    fontFamily: "Poppins, sans-serif",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target as HTMLElement).style.color = "#D4BC8A"}
                  onMouseLeave={(e) => (e.target as HTMLElement).style.color = "#CBD5E1"}
                >
                  › {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Portfolios */}
          <div>
            <h4 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: "1rem", color: "#FFFFFF", marginBottom: "1.2rem", marginTop: 0 }}>
              Product Portfolios
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {[
                "Retail Ice Cream (Impulse & Take Home)",
                "Bulk Pack 4L (Catering & Banquets)",
                "HoReCa Foodservice Gourmet Range",
                "Kwality Fresh & Malai Paneer",
                "IQF Frozen Vegetables & Basmati Rice",
                "Contract Packaging & Private Label"
              ].map((name) => (
                <button
                  key={name}
                  onClick={() => handleNav("products")}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    color: "#CBD5E1",
                    fontSize: "0.88rem",
                    padding: 0,
                    fontFamily: "Poppins, sans-serif",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target as HTMLElement).style.color = "#D4BC8A"}
                  onMouseLeave={(e) => (e.target as HTMLElement).style.color = "#CBD5E1"}
                >
                  • {name}
                </button>
              ))}
            </div>
          </div>

          {/* Official Contact Details */}
          <div>
            <h4 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: "1rem", color: "#FFFFFF", marginBottom: "1.2rem", marginTop: 0 }}>
              Head Office Contact
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem", fontSize: "0.88rem", color: "#94A3B8" }}>
              <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <span>📍</span>
                <span style={{ lineHeight: 1.6 }}>
                  Al Wasit Street, Industrial Area No. 2, Invest Bank Signal, Opposite Caterpillar, Sharjah UAE, PO BOX 6172 SHJ
                </span>
              </div>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <span>📞</span>
                <span style={{ color: "#CBD5E1" }}>+971 65332153</span>
              </div>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <span>✉️</span>
                <span style={{ color: "#CBD5E1" }}>pureices@emirates.net.ae</span>
              </div>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <span>🌐</span>
                <span style={{ color: "#D4BC8A" }}>www.kwality.ae</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: "1px solid rgba(212, 188, 138, 0.2)",
          paddingTop: "1.8rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          fontSize: "0.82rem",
          color: "#94A3B8"
        }}>
          <div>
            © 2026 Pure Ice Cream Co. L.L.C. (Kwality). All Rights Reserved. Part of Graviss Group.
          </div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <span style={{ color: "#D4BC8A" }}>Pioneer in GCC Since 1977</span>
            <span>HACCP & ISO Quality Standards</span>
            <span>UAE • Oman • Bahrain • Qatar • Global</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
