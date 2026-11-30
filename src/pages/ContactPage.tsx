import { useState } from "react";
import { Page } from "../components/Header";
import { COMPANY_INFO } from "../data/kwalityData";
import { Reveal } from "../components/motion";

interface ContactPageProps {
  onNavigate: (page: Page) => void;
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    country: "United Arab Emirates",
    enquiryType: "Business Partnership",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Business email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.companyName.trim()) newErrors.companyName = "Company / Organization name is required.";
    if (!formData.message.trim()) newErrors.message = "Please describe your enquiry.";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
    setErrors({});
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const inputStyle = (hasError: boolean) => ({
    width: "100%",
    padding: "0.8rem 1rem",
    border: `1.5px solid ${hasError ? "#C33F97" : "#CBD5E1"}`,
    borderRadius: "6px",
    fontFamily: "Poppins, sans-serif",
    fontSize: "0.9rem",
    color: "#0F172A",
    backgroundColor: "#FFFFFF",
    outline: "none",
    boxSizing: "border-box" as const,
    transition: "border-color 0.25s, box-shadow 0.25s",
  });

  const labelStyle = {
    display: "block",
    fontFamily: "Poppins, sans-serif",
    fontWeight: 600,
    fontSize: "0.85rem",
    color: "#24235C",
    marginBottom: "0.4rem",
  };

  const errorStyle = {
    fontSize: "0.78rem",
    color: "#C33F97", // Signature Magenta error/alert
    marginTop: "0.3rem",
    fontFamily: "Poppins, sans-serif",
    fontWeight: 500,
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
              CORPORATE & TRADE CONTACT
            </div>
            <h1 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "2.8rem", color: "#FFFFFF", marginBottom: "1rem", marginTop: 0 }}>
              Corporate & Trade Enquiries
            </h1>
            <p style={{ fontSize: "1.08rem", color: "#CBD5E1", lineHeight: 1.8, margin: 0 }}>
              Connect with Pure Ice Cream Co. L.L.C. headquarters in Sharjah, UAE for distribution partnerships, foodservice supply, and contract manufacturing.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Main Form and Corporate Information */}
      <section style={{ padding: "4.5rem 1.5rem" }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: "3.5rem"
        }}>
          {/* Form Card */}
          <Reveal direction="left">
            <div style={{
              backgroundColor: "#FFFFFF",
              padding: "2.5rem 2rem",
              borderRadius: "16px",
              border: "1px solid #E2E8F0",
              boxShadow: "0 8px 24px rgba(36, 35, 92, 0.05)"
            }}>
              <h2 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.6rem", color: "#24235C", marginTop: 0, marginBottom: "0.5rem" }}>
                Submit an Enquiry
              </h2>
              <p style={{ fontSize: "0.88rem", color: "#64748B", marginBottom: "1.8rem" }}>
                Please complete the form below. Our commercial team will review your inquiry and follow up directly.
              </p>

              {submitted ? (
                <div style={{
                  backgroundColor: "#F0F4FA",
                  border: "2px solid #265CAA",
                  borderRadius: "10px",
                  padding: "2.5rem 2rem",
                  textAlign: "center"
                }}>
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
                  <h3 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.4rem", color: "#265CAA", margin: "0 0 0.8rem 0" }}>
                    Enquiry Recorded Successfully
                  </h3>
                  <p style={{ fontSize: "0.92rem", color: "#64748B", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                    Thank you, <strong>{formData.fullName}</strong>. Your inquiry regarding <strong>{formData.enquiryType}</strong> on behalf of <strong>{formData.companyName}</strong> has been logged in our front-end demonstration system.
                  </p>
                  <div style={{
                    fontSize: "0.82rem",
                    color: "#24235C",
                    backgroundColor: "#FFFFFF",
                    padding: "1rem",
                    borderRadius: "6px",
                    border: "1px dashed #CBD5E1",
                    marginBottom: "1.5rem",
                    lineHeight: 1.6
                  }}>
                    For urgent commercial matters, you may contact our Sharjah headquarters directly at <strong>+971 65332153</strong> or email <strong>pureices@emirates.net.ae</strong>.
                  </div>
                  <button
                    className="btn-primary"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: "",
                        companyName: "",
                        email: "",
                        phone: "",
                        country: "United Arab Emirates",
                        enquiryType: "Business Partnership",
                        message: "",
                      });
                    }}
                  >
                    <span>Submit Another Enquiry</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.2rem" }}>
                    <div>
                      <label style={labelStyle}>Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. John Doe"
                        style={inputStyle(!!errors.fullName)}
                        onFocus={(e) => e.target.style.borderColor = "#265CAA"}
                        onBlur={(e) => e.target.style.borderColor = errors.fullName ? "#C33F97" : "#CBD5E1"}
                      />
                      {errors.fullName && <div style={errorStyle}>{errors.fullName}</div>}
                    </div>
                    <div>
                      <label style={labelStyle}>Company / Organization *</label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="e.g. Retail Group / Hotel"
                        style={inputStyle(!!errors.companyName)}
                        onFocus={(e) => e.target.style.borderColor = "#265CAA"}
                        onBlur={(e) => e.target.style.borderColor = errors.companyName ? "#C33F97" : "#CBD5E1"}
                      />
                      {errors.companyName && <div style={errorStyle}>{errors.companyName}</div>}
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.2rem" }}>
                    <div>
                      <label style={labelStyle}>Business Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. john@company.com"
                        style={inputStyle(!!errors.email)}
                        onFocus={(e) => e.target.style.borderColor = "#265CAA"}
                        onBlur={(e) => e.target.style.borderColor = errors.email ? "#C33F97" : "#CBD5E1"}
                      />
                      {errors.email && <div style={errorStyle}>{errors.email}</div>}
                    </div>
                    <div>
                      <label style={labelStyle}>Contact Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+971 50 123 4567"
                        style={inputStyle(false)}
                        onFocus={(e) => e.target.style.borderColor = "#265CAA"}
                        onBlur={(e) => e.target.style.borderColor = "#CBD5E1"}
                      />
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.2rem" }}>
                    <div>
                      <label style={labelStyle}>Enquiry Category *</label>
                      <select
                        name="enquiryType"
                        value={formData.enquiryType}
                        onChange={handleChange}
                        style={inputStyle(false)}
                        onFocus={(e) => e.target.style.borderColor = "#265CAA"}
                        onBlur={(e) => e.target.style.borderColor = "#CBD5E1"}
                      >
                        <option value="Business Partnership">Business Partnership</option>
                        <option value="Distribution Enquiry">Distribution Enquiry (UAE / GCC)</option>
                        <option value="Private Label / Manufacturing">Private Label / Co-Packing</option>
                        <option value="HoReCa / Foodservice Supply">HoReCa & Catering Supply</option>
                        <option value="International Export">International Export Enquiry</option>
                        <option value="General Enquiry">General Corporate Enquiry</option>
                      </select>
                    </div>
                    <div>
                      <label style={labelStyle}>Operating Country / Region</label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        placeholder="e.g. UAE, Saudi Arabia, Oman"
                        style={inputStyle(false)}
                        onFocus={(e) => e.target.style.borderColor = "#265CAA"}
                        onBlur={(e) => e.target.style.borderColor = "#CBD5E1"}
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: "1.8rem" }}>
                    <label style={labelStyle}>Details of Your Enquiry *</label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please specify estimated volumes, preferred product categories, or contract specifications..."
                      style={{ ...inputStyle(!!errors.message), resize: "vertical" }}
                      onFocus={(e) => e.target.style.borderColor = "#265CAA"}
                      onBlur={(e) => e.target.style.borderColor = errors.message ? "#C33F97" : "#CBD5E1"}
                    />
                    {errors.message && <div style={errorStyle}>{errors.message}</div>}
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: "100%", padding: "0.9rem", fontSize: "1rem" }}
                  >
                    <span>Send Corporate Enquiry</span>
                    <span className="btn-arrow">→</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Official Headquarters Info */}
          <Reveal direction="right">
            <div>
              <div style={{
                backgroundColor: "#FFFFFF",
                padding: "2.4rem",
                borderRadius: "16px",
                border: "1px solid #E2E8F0",
                boxShadow: "0 8px 24px rgba(36, 35, 92, 0.05)",
                marginBottom: "2rem"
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
                  Head Office & Manufacturing Hub
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "1.3rem", fontSize: "0.92rem", color: "#64748B" }}>
                  <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                    <span style={{ fontSize: "1.3rem" }}>📍</span>
                    <div>
                      <strong style={{ color: "#24235C", display: "block", marginBottom: "3px" }}>Corporate Address:</strong>
                      <span style={{ lineHeight: 1.6 }}>{COMPANY_INFO.headquarters}</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                    <span style={{ fontSize: "1.3rem" }}>📞</span>
                    <div>
                      <strong style={{ color: "#24235C", display: "block" }}>Phone:</strong>
                      <span>{COMPANY_INFO.phone}</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                    <span style={{ fontSize: "1.3rem" }}>✉️</span>
                    <div>
                      <strong style={{ color: "#24235C", display: "block" }}>Email:</strong>
                      <span>{COMPANY_INFO.email}</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                    <span style={{ fontSize: "1.3rem" }}>🏢</span>
                    <div>
                      <strong style={{ color: "#24235C", display: "block" }}>Parent Organization:</strong>
                      <span>Graviss Group (Mumbai, India)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Distribution Footprint Box */}
              <div style={{
                backgroundColor: "#F0F4FA",
                padding: "2rem",
                borderRadius: "14px",
                border: "1px solid #E2E8F0"
              }}>
                <h4 style={{ fontFamily: "Lora, serif", fontWeight: 700, fontSize: "1.1rem", color: "#24235C", margin: "0 0 0.8rem 0" }}>
                  Direct Distribution Footprint
                </h4>
                <p style={{ fontSize: "0.88rem", color: "#64748B", lineHeight: 1.7, margin: 0 }}>
                  Our direct distribution fleet operates across all Emirates of the UAE, maintaining strict cold-chain compliance. Regional distribution partners manage direct delivery in the Kingdom of Bahrain, Sultanate of Oman, Qatar, and Kuwait.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <style>{`
          @media (max-width: 900px) {
            section > div[style*="grid-template-columns: 1.1fr 0.9fr"] {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>
    </div>
  );
}
