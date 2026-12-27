import type { Metadata } from "next";
import LegalPage from "@/components/shared/LegalPage";

export const metadata: Metadata = { title: "Terms & Conditions" };

const sections = [
  { heading: "Using PixelMart", body: "By creating an account or buying from PixelMart you agree to these terms. You must provide accurate information and keep your login details private." },
  { heading: "Buying products", body: "Each purchase gives you a personal licence to use the product as described on its page. You may not resell, redistribute or share the files unless the product licence says so." },
  { heading: "Selling products", body: "Sellers must own or have the rights to everything they upload. All products are reviewed by an admin before they are published. The platform charges a 10% commission on each successful sale." },
  { heading: "Reviews", body: "Only verified buyers can review a product, once per product. Reviews that violate our rules may be removed by an admin with a moderation reason." },
  { heading: "Refunds", body: "Because products are digital and delivered instantly, purchases are generally final. If a file is broken or not as described, contact support and we will help resolve it." },
  { heading: "Account suspension", body: "We may block accounts that break these terms, commit fraud or abuse the platform. Blocked users cannot buy, sell or access protected features until reinstated." },
  { heading: "Changes to these terms", body: "We may update these terms from time to time. Continued use of PixelMart after changes means you accept the updated terms." },
];

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" updated="January 2027" sections={sections} />;
}