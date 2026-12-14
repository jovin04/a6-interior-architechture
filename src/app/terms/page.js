import LegalPage from "@/components/LegalPage";
import { termsSections, lastUpdated } from "@/data/legal";

export const metadata = { title: "Terms and Conditions | Your Studio" };

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" lastUpdated={lastUpdated} sections={termsSections} />;
}
