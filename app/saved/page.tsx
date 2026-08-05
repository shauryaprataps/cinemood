import { AppShell } from "@/components/ui/app-shell";
import { SavedView } from "@/components/profile/saved-view";

export default function SavedPage() {
  return (
    <AppShell>
      <div className="container py-8 md:py-12">
        <SavedView />
      </div>
    </AppShell>
  );
}
