import { AppShell } from "@/components/ui/app-shell";
import { SectionTitle } from "@/components/ui/section-title";
import { ProfileView } from "@/components/profile/profile-view";

export default function ProfilePage() {
  return (
    <AppShell>
      <div className="container space-y-8 py-8 md:py-12">
        <SectionTitle title="Profile" subtitle="Manage identity, recommendation preferences, and account settings." />
        <ProfileView />
      </div>
    </AppShell>
  );
}
