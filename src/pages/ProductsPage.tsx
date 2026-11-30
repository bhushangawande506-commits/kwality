import { useState, useEffect } from "react";
import { Page } from "../components/Header";
import { PRODUCTS, ProductItem } from "../data/kwalityData";
import { Reveal } from "../components/motion";

interface ProductsPageProps {
  onNavigate: (page: Page) => void;
}

type CategoryFilter = "all" | "retail" | "bulkpack" | "horeca" | "food" | "privatelabel";

export default function ProductsPage({ onNavigate }: ProductsPageProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  // Close modal on Escape key and prevent background scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    if (selectedProduct) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProduct]);

  const handleNav = (page: Page) => {
    onNavigate(page);
    window.scrollTo(0, 0);
  };

  const filteredProducts = activeCategory === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  const categories = [
    { key: "all" as CategoryFilter, label: "All Portfolios", count: PRODUCTS.length },
    { key: "retail" as CategoryFilter, label: "Retail Ice Cream", count: PRODUCTS.filter(p => p.category === "retail").length },
    { key: "bulkpack" as CategoryFilter, label: "Bulk Pack 4L", count: PRODUCTS.filter(p => p.category === "bulkpack").length },
    { key: "horeca" as CategoryFilter, label: "HoReCa Gourmet", count: PRODUCTS.filter(p => p.category === "horeca").length },
    { key: "food" as CategoryFilter, label: "Food Products", count: PRODUCTS.filter(p => p.category === "food").length },
    { key: "privatelabel" as CategoryFilter, label: "Private Label", count: PRODUCTS.filter(p => p.category === "privatelabel").length },
  ];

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
              B2B & INSTITUTIONAL PRODUCT PORTFOLIO
            </div>
            <h1 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2.8rem", color: "#FFFFFF", marginBottom: "1rem", marginTop: 0 }}>
              Kwality Product Catalog
            </h1>
            <p style={{ fontSize: "1.08rem", color: "#CBD5E1", lineHeight: 1.8, margin: 0 }}>
              Comprehensive range of retail impulse treats, family packs, 4L institutional catering tubs, HoReCa parlor specialties, and authentic heritage dairy foods.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Category Filter Tabs */}
      <div style={{
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid #E2E8F0",
        position: "sticky",
        top: "76px",
        zIndex: 90,
        boxShadow: "0 2px 10px rgba(36, 35, 92, 0.05)",
        backdropFilter: "blur(8px)"
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          gap: "0.4rem",
          overflowX: "auto",
          paddingBottom: "2px"
        }}>
          {categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "1rem 1.2rem",
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: isActive ? 600 : 500,
                  fontSize: "0.92rem",
                  color: isActive ? "#265CAA" : "#64748B",
                  borderBottom: isActive ? "3px solid #265CAA" : "3px solid transparent",
                  whiteSpace: "nowrap",
                  transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px"
                }}
              >
                <span>{cat.label}</span>
                <span style={{
                  fontSize: "0.72rem",
                  padding: "1px 6px",
                  borderRadius: "10px",
                  backgroundColor: isActive ? "#265CAA" : "#F0F4FA",
                  color: isActive ? "#FFFFFF" : "#64748B",
                  fontWeight: 600,
                  transition: "all 0.2s"
                }}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Info Banner */}
      <div style={{ backgroundColor: "#F0F4FA", padding: "1.2rem 1.5rem", borderBottom: "1px solid #E2E8F0" }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          fontSize: "0.9rem",
          color: "#64748B"
        }}>
          <div>
            Showing <strong style={{ color: "#24235C" }}>{filteredProducts.length}</strong> items in <strong style={{ color: "#24235C" }}>{categories.find(c => c.key === activeCategory)?.label}</strong>
          </div>
          <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap" }}>
            <span style={{ color: "#265CAA", fontWeight: 600 }}>• Wholesale & Trade Supply Available</span>
            <span style={{ color: "#64748B" }}>• Export Standard Packaging</span>
            <span style={{ color: "#64748B" }}>• 100% Halal Certified</span>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section style={{ padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2.2rem" }}>
            {filteredProducts.map((p, idx) => (
              <Reveal key={p.id} direction="up" delay={Math.min((idx % 6) * 60, 300)}>
                <div
                  className="card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor: "#FFFFFF",
                    borderRadius: "14px",
                    border: "1px solid #E2E8F0",
                    overflow: "hidden",
                    height: "100%",
                    boxShadow: "0 4px 18px rgba(36, 35, 92, 0.04)"
                  }}
                >
                  <div>
                    {/* Image Display */}
                    <div style={{
                      backgroundColor: "#F0F4FA",
                      height: "230px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "1.5rem",
                      borderBottom: "1px solid #E2E8F0",
                      position: "relative",
                      overflow: "hidden"
                    }}>
                      <img
                        src={p.image}
                        alt={p.name}
                        className="card-img-zoom"
                        style={{
                          maxHeight: "190px",
                          maxWidth: "100%",
                          objectFit: "contain",
                          filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.12))"
                        }}
                      />
                      {p.packSize && (
                        <span style={{
                          position: "absolute",
                          bottom: "12px",
                          left: "12px",
                          backgroundColor: "#24235C",
                          color: "#FFFFFF",
                          fontSize: "0.72rem",
                          fontWeight: 600,
                          padding: "3px 8px",
                          borderRadius: "4px",
                          letterSpacing: "0.02em"
                        }}>
                          {p.packSize}
                        </span>
                      )}
                      {p.subCategory && (
                        <span style={{
                          position: "absolute",
                          top: "12px",
                          right: "12px",
                          backgroundColor: "#FFFFFF",
                          color: "#265CAA",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          padding: "3px 9px",
                          borderRadius: "12px",
                          border: "1px solid #E2E8F0",
                          boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
                        }}>
                          {p.subCategory}
                        </span>
                      )}
                    </div>

                    {/* Content Details */}
                    <div style={{ padding: "1.5rem" }}>
                      <h3 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.25rem", color: "#24235C", margin: "0 0 0.3rem 0" }}>
                        {p.name}
                      </h3>
                      <div style={{ fontSize: "0.82rem", color: "#265CAA", fontWeight: 600, marginBottom: "0.8rem", fontStyle: "italic" }}>
                        {p.tagline}
                      </div>
                      <p style={{ fontSize: "0.88rem", color: "#64748B", lineHeight: 1.65, marginBottom: "1rem" }}>
                        {p.description}
                      </p>

                      {p.features && p.features.length > 0 && (
                        <div style={{ marginTop: "1rem" }}>
                          <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#24235C", marginBottom: "0.4rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                            Specifications:
                          </div>
                          <ul style={{ margin: 0, paddingLeft: "1.2rem", fontSize: "0.82rem", color: "#64748B", lineHeight: 1.6 }}>
                            {p.features.map((f, i) => (
                              <li key={i}>{f}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div style={{ padding: "1rem 1.5rem 1.5rem", borderTop: "1px solid #F8FAFC", display: "flex", gap: "0.8rem" }}>
                    <button
                      className="btn-primary"
                      onClick={() => handleNav("contact")}
                      style={{ flex: 1, padding: "0.6rem 1rem", fontSize: "0.85rem", textAlign: "center" }}
                    >
                      <span>Request Quote</span>
                      <span className="btn-arrow">→</span>
                    </button>
                    <button
                      className="btn-outline"
                      onClick={() => setSelectedProduct(p)}
                      style={{ padding: "0.6rem 0.9rem", fontSize: "0.85rem" }}
                    >
                      Details
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Product Details Modal Dialog */}
      {selectedProduct && (
        <div
          className="modal-backdrop-animate"
          onClick={() => setSelectedProduct(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(15, 23, 42, 0.72)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 200,
            padding: "1rem"
          }}
        >
          <div
            className="modal-content-animate"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "16px",
              maxWidth: "680px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              padding: "2.2rem",
              boxShadow: "0 24px 48px rgba(0,0,0,0.25)",
              position: "relative",
              border: "1px solid #E2E8F0"
            }}
          >
            <button
              onClick={() => setSelectedProduct(null)}
              aria-label="Close dialog"
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                borderRadius: "50%",
                width: "34px",
                height: "34px",
                cursor: "pointer",
                fontWeight: 700,
                color: "#64748B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#24235C";
                e.currentTarget.style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#F8FAFC";
                e.currentTarget.style.color = "#64748B";
              }}
            >
              ✕
            </button>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "2rem", alignItems: "center" }}>
              <div style={{
                backgroundColor: "#F0F4FA",
                padding: "1.8rem",
                borderRadius: "12px",
                textAlign: "center",
                border: "1px solid #E2E8F0"
              }}>
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  style={{
                    maxHeight: "210px",
                    maxWidth: "100%",
                    objectFit: "contain",
                    filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.12))"
                  }}
                />
              </div>

              <div>
                <div style={{
                  fontSize: "0.78rem",
                  color: "#265CAA",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  marginBottom: "0.3rem"
                }}>
                  {selectedProduct.subCategory || "Product Details"}
                </div>
                <h2 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.6rem", color: "#24235C", margin: "0 0 0.5rem 0" }}>
                  {selectedProduct.name}
                </h2>
                <div style={{ fontSize: "0.85rem", color: "#64748B", fontStyle: "italic", marginBottom: "0.9rem" }}>
                  {selectedProduct.tagline}
                </div>
                <p style={{ fontSize: "0.88rem", color: "#64748B", lineHeight: 1.7, marginBottom: "1.1rem" }}>
                  {selectedProduct.description}
                </p>

                {selectedProduct.packSize && (
                  <div style={{ fontSize: "0.85rem", color: "#24235C", marginBottom: "0.6rem" }}>
                    <strong>Standard Format:</strong> {selectedProduct.packSize}
                  </div>
                )}

                {selectedProduct.features && (
                  <div style={{ fontSize: "0.85rem", color: "#24235C" }}>
                    <strong>Highlights:</strong>
                    <ul style={{ margin: "0.3rem 0 0", paddingLeft: "1.2rem", fontSize: "0.82rem", color: "#64748B", lineHeight: 1.6 }}>
                      {selectedProduct.features.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid #E2E8F0", display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
              <button
                className="btn-outline"
                onClick={() => setSelectedProduct(null)}
              >
                Close
              </button>
              <button
                className="btn-primary"
                onClick={() => {
                  setSelectedProduct(null);
                  handleNav("contact");
                }}
              >
                <span>Inquire for Institutional Supply</span>
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Corporate Trade Note */}
      <section style={{ backgroundColor: "#24235C", color: "#FFFFFF", padding: "4rem 1.5rem", textAlign: "center" }}>
        <Reveal direction="fade">
          <div style={{ maxWidth: "750px", margin: "0 auto" }}>
            <h2 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2rem", color: "#FFFFFF", marginBottom: "0.9rem" }}>
              Wholesale, Export & HoReCa Supply Inquiries
            </h2>
            <p style={{ fontSize: "0.98rem", color: "#CBD5E1", lineHeight: 1.75, marginBottom: "2rem" }}>
              We supply hotels, restaurants, wedding caterers, and supermarkets across the UAE, GCC, and global export destinations. Customized pack configurations and contract manufacturing options available.
            </p>
            <button
              className="btn-primary"
              onClick={() => handleNav("contact")}
              style={{ padding: "0.8rem 2.4rem", border: "1px solid #D4BC8A" }}
            >
              <span>Submit Trade Enquiry</span>
              <span className="btn-arrow">→</span>
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
