import { AppRoute } from "../router";
import BrandKwalityPage from "./BrandKwalityPage";

interface ProductsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function ProductsPage({ onNavigate }: ProductsPageProps) {
  return <BrandKwalityPage onNavigate={onNavigate} />;
}
