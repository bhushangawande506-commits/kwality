import { AppRoute } from "../router";
import BrandPrivateLabelsPage from "./BrandPrivateLabelsPage";

interface PrivateLabelPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function PrivateLabelPage({ onNavigate }: PrivateLabelPageProps) {
  return <BrandPrivateLabelsPage onNavigate={onNavigate} />;
}
