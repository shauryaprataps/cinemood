import { Suspense } from "react";
import { ResultsPageContent } from "@/components/search/results-page-content";

export default function ResultsPage() {
  return (
    <Suspense fallback={null}>
      <ResultsPageContent />
    </Suspense>
  );
}
