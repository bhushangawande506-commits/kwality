import { useState, useEffect } from "react";

export type Page = "home" | "about" | "products" | "privatelabel" | "contact";

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks: { label: string; page: Page }[] = [
    { label: "Home", page: "home" },
    { label: "About Us", page: "about" },
    { label: "Product Portfolio", page: "products" },
    { label: "Private Label", page: "privatelabel" },
    { label: "Contact", page: "contact" },
  ];

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header style={{
      backgroundColor: "#24235C", // Deep Midnight Navy
      borderBottom: scrolled ? "1px solid rgba(212, 188, 138, 0.35)" : "1px solid rgba(212, 188, 138, 0.2)",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: scrolled ? "0 8px 30px rgba(27, 26, 70, 0.35)" : "0 4px 20px rgba(36, 35, 92, 0.15)",
      transition: "box-shadow 0.3s ease, border-color 0.3s ease"
    }}>
      {/* Top Corporate Bar */}
      <div style={{
        backgroundColor: "#1B1A46",
        color: "#CBD5E1",
        padding: "0.4rem 1.5rem",
        fontSize: "0.75rem",
        fontFamily: "Poppins, sans-serif",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)"
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem"
        }}>
          <div>
            <span>Pure Ice Cream Co. L.L.C. • Part of <strong style={{ color: "#FFFFFF" }}>Graviss Group</strong></span>
            <span style={{ margin: "0 8px", opacity: 0.4 }}>|</span>
            <span style={{ color: "#D4BC8A" }}>Pioneering Ice Cream in the Gulf Since 1977</span>
          </div>
          <div style={{ display: "flex", gap: "1.2rem", alignItems: "center" }}>
            <span>📞 +971 65332153</span>
            <span>✉️ pureices@emirates.net.ae</span>
            <span style={{
              backgroundColor: "#265CAA",
              color: "#FFFFFF",
              padding: "2px 8px",
              borderRadius: "4px",
              fontWeight: 600,
              fontSize: "0.68rem",
              border: "1px solid rgba(212, 188, 138, 0.4)"
            }}>
              Sharjah, UAE
            </span>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: scrolled ? "68px" : "76px",
          transition: "height 0.3s cubic-bezier(0.16, 1, 0.3, 1)"
        }}>
          {/* Logo & Corporate Tagline */}
          <button
            onClick={() => handleNav("home")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: 0,
              transition: "transform 0.25s ease"
            }}
            onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.transform = "scale(1.02)"}
            onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.transform = "scale(1)"}
          >
            <div style={{
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              padding: "6px 12px",
              borderRadius: "8px",
              border: "1px solid rgba(212, 188, 138, 0.3)",
              display: "flex",
              alignItems: "center",
              transition: "border-color 0.25s ease"
            }}>
              <img
                src="/assets/kwality/company/Kwality Logo - White English-01.png"
                alt="Kwality"
                style={{
                  height: scrolled ? "32px" : "36px",
                  width: "auto",
                  objectFit: "contain",
                  display: "block",
                  transition: "height 0.3s ease"
                }}
              />
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{
                fontFamily: "Lora, serif",
                fontWeight: 700,
                fontSize: "1.25rem",
                color: "#FFFFFF",
                lineHeight: 1.1,
                letterSpacing: "0.02em"
              }}>
                KWALITY
              </div>
              <div style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "0.68rem",
                color: "#D4BC8A",
                fontWeight: 600,
                letterSpacing: "0.06em",
                marginTop: "2px"
              }}>
                PURE ICE CREAM CO. L.L.C.
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: "2rem" }} className="desktop-nav">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  onClick={() => handleNav(link.page)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 500,
                    fontSize: "0.92rem",
                    color: isActive ? "#D4BC8A" : "#FFFFFF",
                    position: "relative",
                    padding: "0.5rem 0",
                    transition: "color 0.25s ease"
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) (e.target as HTMLElement).style.color = "#D4BC8A";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) (e.target as HTMLElement).style.color = "#FFFFFF";
                  }}
                >
                  {link.label}
                  {/* Animated underline indicator */}
                  <span style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%",
                    height: "2px",
                    backgroundColor: "#D4BC8A",
                    borderRadius: "2px",
                    transform: isActive ? "scaleX(1)" : "scaleX(0)",
                    transformOrigin: "left",
                    transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)"
                  }} />
                </button>
              );
            })}
            <button
              className="btn-primary"
              onClick={() => handleNav("contact")}
              style={{
                fontSize: "0.85rem",
                padding: "0.6rem 1.4rem",
                backgroundColor: "#265CAA",
                border: "1px solid #D4BC8A",
                color: "#FFFFFF"
              }}
            >
              <span>Trade & B2B Enquiry</span>
              <span className="btn-arrow">→</span>
            </button>
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              flexDirection: "column",
              gap: "5px",
              padding: "6px"
            }}
            aria-label="Toggle menu"
          >
            <span style={{ width: "24px", height: "2.5px", background: "#FFFFFF", display: "block", transition: "transform 0.25s ease", transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }}></span>
            <span style={{ width: "24px", height: "2.5px", background: "#FFFFFF", display: "block", opacity: menuOpen ? 0 : 1, transition: "opacity 0.2s ease" }}></span>
            <span style={{ width: "24px", height: "2.5px", background: "#FFFFFF", display: "block", transition: "transform 0.25s ease", transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }}></span>
          </button>
        </div>

        {/* Mobile Menu with smooth slide-down */}
        <div style={{
          maxHeight: menuOpen ? "380px" : "0",
          opacity: menuOpen ? 1 : 0,
          overflow: "hidden",
          transition: "max-height 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease",
          backgroundColor: "#1B1A46",
          borderRadius: "0 0 10px 10px",
          borderTop: menuOpen ? "1px solid rgba(212, 188, 138, 0.2)" : "none"
        }} className="mobile-menu">
          <div style={{ padding: "0.8rem 0" }}>
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => handleNav(link.page)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  background: currentPage === link.page ? "rgba(38, 92, 170, 0.3)" : "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 500,
                  fontSize: "0.95rem",
                  color: currentPage === link.page ? "#D4BC8A" : "#FFFFFF",
                  padding: "0.75rem 1rem",
                  borderLeft: currentPage === link.page ? "3px solid #D4BC8A" : "3px solid transparent",
                  transition: "background 0.2s, color 0.2s"
                }}
              >
                {link.label}
              </button>
            ))}
            <div style={{ marginTop: "0.8rem", padding: "0 1rem" }}>
              <button
                className="btn-primary"
                onClick={() => handleNav("contact")}
                style={{ width: "100%", border: "1px solid #D4BC8A" }}
              >
                <span>Trade & B2B Enquiry</span>
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
