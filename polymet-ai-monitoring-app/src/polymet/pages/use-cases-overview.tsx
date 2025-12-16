import { useState, useMemo } from "react";
import { UseCaseCard } from "@/polymet/components/use-case-card";
import { UseCaseFilters } from "@/polymet/components/use-case-filters";
import {
  useCases,
  sortUseCases,
  filterUseCases,
  SortOption,
} from "@/polymet/data/ai-monitoring-data";
import { Button } from "@/components/ui/button";
import { XIcon } from "lucide-react";

export function UseCasesOverview() {
  const [sortBy, setSortBy] = useState<SortOption>("status-activity");
  const [showOnlyIssues, setShowOnlyIssues] = useState(false);
  const [hideInactive, setHideInactive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAndSortedCases = useMemo(() => {
    const filtered = filterUseCases(useCases, {
      showOnlyIssues,
      hideInactive,
      searchQuery,
    });
    return sortUseCases(filtered, sortBy);
  }, [sortBy, showOnlyIssues, hideInactive, searchQuery]);

  const hasActiveFilters =
    showOnlyIssues || hideInactive || searchQuery.length > 0;

  const clearFilters = () => {
    setShowOnlyIssues(false);
    setHideInactive(false);
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <div className="max-w-[1400px] mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            AI Use Cases
          </h1>
          <p className="text-[#6B7280]">
            Monitor and manage your AI use cases at a glance
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <UseCaseFilters
            sortBy={sortBy}
            onSortChange={setSortBy}
            showOnlyIssues={showOnlyIssues}
            onShowOnlyIssuesChange={setShowOnlyIssues}
            hideInactive={hideInactive}
            onHideInactiveChange={setHideInactive}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>

        {/* Results Count */}
        <div className="mb-4 text-sm text-[#6B7280]">
          Showing {filteredAndSortedCases.length} of {useCases.length} use cases
        </div>

        {/* Grid */}
        {filteredAndSortedCases.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
            {filteredAndSortedCases.map((useCase, index) => (
              <div
                key={useCase.id}
                className="animate-in slide-in-from-bottom duration-300"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <UseCaseCard useCase={useCase} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 px-4">
            <div className="w-16 h-16 rounded-full bg-[#E5E7EB] flex items-center justify-center mb-4">
              <svg
                className="w-8 h-8 text-[#6B7280]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No use cases found
            </h3>
            <p className="text-[#6B7280] text-center mb-4 max-w-md">
              {searchQuery
                ? "Try adjusting your search query"
                : hasActiveFilters
                  ? "Try removing some filters to see more results"
                  : "No use cases available"}
            </p>
            {hasActiveFilters && (
              <Button
                variant="outline"
                onClick={clearFilters}
                className="gap-2"
              >
                <XIcon className="w-4 h-4" />
                Clear all filters
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
