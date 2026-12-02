import { useRouter } from "./router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import OurCompanyPage from "./pages/OurCompanyPage";
import StoryPage from "./pages/StoryPage";
import LeadershipPage from "./pages/LeadershipPage";
import WhereWeArePresentPage from "./pages/WhereWeArePresentPage";
import NewFactoryPage from "./pages/NewFactoryPage";
import DistributionCapabilityPage from "./pages/DistributionCapabilityPage";
import CertificationsPage from "./pages/CertificationsPage";
import BrandsLandingPage from "./pages/BrandsLandingPage";
import BrandKwalityPage from "./pages/BrandKwalityPage";
import BrandHersheysReesesPage from "./pages/BrandHersheysReesesPage";
import BrandDelMontePage from "./pages/BrandDelMontePage";
import BrandBaskinRobbinsPage from "./pages/BrandBaskinRobbinsPage";
import BrandPrivateLabelsPage from "./pages/BrandPrivateLabelsPage";
import CareersPage from "./pages/CareersPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const { route, navigate } = useRouter();

  const renderPage = () => {
    switch (route) {
      case "/":
        return <HomePage onNavigate={navigate} />;
      case "/about":
        return <AboutPage onNavigate={navigate} />;
      case "/about/our-company":
        return <OurCompanyPage onNavigate={navigate} />;
      case "/about/story":
        return <StoryPage onNavigate={navigate} />;
      case "/about/leadership":
        return <LeadershipPage onNavigate={navigate} />;
      case "/operations-and-infrastructure/where-we-are-present":
        return <WhereWeArePresentPage onNavigate={navigate} />;
      case "/operations-and-infrastructure/new-factory":
        return <NewFactoryPage onNavigate={navigate} />;
      case "/operations-and-infrastructure/distribution-capability":
        return <DistributionCapabilityPage onNavigate={navigate} />;
      case "/operations-and-infrastructure/certifications":
        return <CertificationsPage onNavigate={navigate} />;
      case "/brands":
        return <BrandsLandingPage onNavigate={navigate} />;
      case "/brands/kwality":
        return <BrandKwalityPage onNavigate={navigate} />;
      case "/brands/hersheys-reeses":
        return <BrandHersheysReesesPage onNavigate={navigate} />;
      case "/brands/del-monte":
        return <BrandDelMontePage onNavigate={navigate} />;
      case "/brands/baskin-robbins":
        return <BrandBaskinRobbinsPage onNavigate={navigate} />;
      case "/brands/other-private-labels":
        return <BrandPrivateLabelsPage onNavigate={navigate} />;
      case "/careers":
        return <CareersPage onNavigate={navigate} />;
      case "/contact/customer-feedback":
        return (
          <ContactPage categoryId="customer-feedback" onNavigate={navigate} />
        );
      case "/contact/consumer-brand-collaboration":
        return (
          <ContactPage
            categoryId="consumer-brand-collaboration"
            onNavigate={navigate}
          />
        );
      case "/contact/supplier-vendor":
        return (
          <ContactPage categoryId="supplier-vendor" onNavigate={navigate} />
        );
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#F8FAFC",
      }}
    >
      <Header currentRoute={route} onNavigate={navigate} />
      <main style={{ flex: 1 }}>{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
