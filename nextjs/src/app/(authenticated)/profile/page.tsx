"use client";

import { useSession } from "next-auth/react";
import { ProfileHeader } from "./components/profile-header";
import { ProfileUserInfo } from "./components/profile-user-info";
import { ProfileAccountDetails } from "./components/form-steps/profile-account-details";
import { ProfileFormHandler } from "./components/form-steps/handler";

export default function ProfilePage() {
  const { data: session } = useSession();
  const user = session?.user;

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans flex items-center justify-center">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="mt-4 mb-10 bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col">
      <main className="container mx-auto px-6 py-4">
        <ProfileHeader />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProfileUserInfo user={user} />
          <ProfileFormHandler user={user} />
        </div>
      </main>
    </div>
  );
}
