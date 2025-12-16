import { SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SortOption } from "@/polymet/data/ai-monitoring-data";

interface UseCaseFiltersProps {
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  showOnlyIssues: boolean;
  onShowOnlyIssuesChange: (checked: boolean) => void;
  hideInactive: boolean;
  onHideInactiveChange: (checked: boolean) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function UseCaseFilters({
  sortBy,
  onSortChange,
  showOnlyIssues,
  onShowOnlyIssuesChange,
  hideInactive,
  onHideInactiveChange,
  searchQuery,
  onSearchChange,
}: UseCaseFiltersProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-sm">
      {/* Sort Dropdown */}
      <div className="flex items-center gap-3">
        <Label
          htmlFor="sort-select"
          className="text-sm font-medium text-gray-700 whitespace-nowrap"
        >
          Sort by:
        </Label>
        <Select
          value={sortBy}
          onValueChange={(value) => onSortChange(value as SortOption)}
        >
          <SelectTrigger id="sort-select" className="w-[200px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="status-activity">Status & Activity</SelectItem>
            <SelectItem value="activity">Activity</SelectItem>
            <SelectItem value="health">Health</SelectItem>
            <SelectItem value="risk">Risk</SelectItem>
            <SelectItem value="alphabetical">Alphabetical</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Filter Checkboxes */}
      <div className="flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-2">
          <Checkbox
            id="show-issues"
            checked={showOnlyIssues}
            onCheckedChange={(checked) =>
              onShowOnlyIssuesChange(checked === true)
            }
          />

          <Label
            htmlFor="show-issues"
            className="text-sm font-medium text-gray-700 cursor-pointer"
          >
            Show only needs attention
          </Label>
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="hide-inactive"
            checked={hideInactive}
            onCheckedChange={(checked) =>
              onHideInactiveChange(checked === true)
            }
          />

          <Label
            htmlFor="hide-inactive"
            className="text-sm font-medium text-gray-700 cursor-pointer"
          >
            Hide inactive
          </Label>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative lg:w-[280px]">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />

        <Input
          type="text"
          placeholder="Search use cases..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>
    </div>
  );
}
