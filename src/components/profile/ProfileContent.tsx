"use client";

import PageLoader from "@/components/shared/PageLoader";
import { authClient } from "@/lib/auth-client";
import ProfileForm from "./ProfileForm";

export default function ProfileContent() {
  const { data: session } = authClient.useSession();
  if (!session?.user) return <PageLoader />;
  return <ProfileForm key={session.user.id} user={session.user} />;
}