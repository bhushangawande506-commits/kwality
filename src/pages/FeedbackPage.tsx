import { AppRoute } from "../router";
import ContactPage from "./ContactPage";

interface FeedbackPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function FeedbackPage({ onNavigate }: FeedbackPageProps) {
  return <ContactPage categoryId="customer-feedback" onNavigate={onNavigate} />;
}
