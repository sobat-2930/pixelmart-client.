import type { Metadata } from "next";
import LegalPage from "@/components/shared/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

const sections = [
  { heading: "Information we collect", body: "We collect your name, email address, profile photo and the details you provide when you register, apply to become a seller or contact us. We also keep records of your orders and reviews." },
  { heading: "How we use your information", body: "We use your information to run your account, process orders, deliver downloads, moderate content and improve the marketplace. We do not sell your personal information." },
  { heading: "Payments", body: "Payments are processed by our payment provider. We never store your full card details on our servers. We keep only a transaction reference to confirm and audit your orders." },
  { heading: "Cookies and sessions", body: "We use secure cookies to keep you signed in and to protect your account. You can clear cookies at any time, which will sign you out." },
  { heading: "Data security", body: "We protect your data with access controls, hashed passwords and server-side verification of every protected request. No system is perfectly secure, so please use a strong, unique password." },
  { heading: "Your choices", body: "You can update your profile at any time. To request removal of your account or data, contact support@pixelmart.com." },
];

export default function PrivacyPolicyPage() {
  return <LegalPage title="Privacy Policy" updated="January 2027" sections={sections} />;
}