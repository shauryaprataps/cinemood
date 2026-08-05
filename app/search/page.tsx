import { Suspense } from "react";
import { SearchWorkspace } from "@/components/search/search-workspace";

export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchWorkspace />
    </Suspense>
  );
}
