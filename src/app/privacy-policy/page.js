import LegalPage from "@/components/LegalPage";
import { lastUpdated } from "@/data/legal";
import { privacySections, privacyIntro } from "@/data/privacy";

export const metadata = { title: "Privacy Policy | Your Studio" };

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" intro={privacyIntro} lastUpdated={lastUpdated} sections={privacySections} />;
}
