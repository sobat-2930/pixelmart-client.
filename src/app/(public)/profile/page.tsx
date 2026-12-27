import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import RequireAuth from "@/components/shared/RequireAuth";
import ProfileContent from "@/components/profile/ProfileContent";

export const metadata: Metadata = { title: "My Profile" };

export default function ProfilePage() {
  return (
    <>
      <PageHero eyebrow="Account" title="My Profile" subtitle="Update your personal information." />
      <div className="container-x py-12">
        <RequireAuth>
          <ProfileContent />
        </RequireAuth>
      </div>
    </>
  );
}