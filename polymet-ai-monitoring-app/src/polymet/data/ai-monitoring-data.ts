export type UseCaseStatus = "active" | "attention" | "critical" | "paused";

export interface UseCaseTrend {
  direction: "up" | "down" | "neutral";
  percentage: number;
}

export interface AlertBreakdown {
  safety: number;
  security: number;
  dataLoss: number;
}

export interface UseCase {
  id: string;
  name: string;
  description: string;
  status: UseCaseStatus;
  sessionsToday: number;
  sessionsTrend: UseCaseTrend;
  successRate: number;
  successRateTrend: UseCaseTrend;
  alertCount: number;
  alertBreakdown?: AlertBreakdown;
  topIssue?: {
    name: string;
    percentage: number;
  };
}

export const useCases: UseCase[] = [
  {
    id: "customer-support-bot",
    name: "Customer Support Bot",
    description: "Automated customer inquiry handling and ticket routing",
    status: "active",
    sessionsToday: 4847,
    sessionsTrend: { direction: "up", percentage: 12.5 },
    successRate: 94.2,
    successRateTrend: { direction: "up", percentage: 2.1 },
    alertCount: 0,
  },
  {
    id: "document-analysis",
    name: "Document Analysis",
    description: "Contract review and data extraction pipeline",
    status: "attention",
    sessionsToday: 1243,
    sessionsTrend: { direction: "down", percentage: 8.3 },
    successRate: 87.5,
    successRateTrend: { direction: "down", percentage: 3.2 },
    alertCount: 12,
    alertBreakdown: {
      safety: 3,
      security: 7,
      dataLoss: 2,
    },
    topIssue: {
      name: "Tool timeout rate",
      percentage: 15,
    },
  },
  {
    id: "fraud-detection",
    name: "Fraud Detection",
    description: "Real-time transaction monitoring and risk assessment",
    status: "critical",
    sessionsToday: 8932,
    sessionsTrend: { direction: "up", percentage: 23.1 },
    successRate: 78.3,
    successRateTrend: { direction: "down", percentage: 12.4 },
    alertCount: 54,
    alertBreakdown: {
      safety: 12,
      security: 31,
      dataLoss: 11,
    },
    topIssue: {
      name: "API failure rate",
      percentage: 22,
    },
  },
  {
    id: "content-moderation",
    name: "Content Moderation",
    description: "Automated content screening and policy enforcement",
    status: "paused",
    sessionsToday: 0,
    sessionsTrend: { direction: "neutral", percentage: 0 },
    successRate: 92.1,
    successRateTrend: { direction: "neutral", percentage: 0 },
    alertCount: 0,
  },
  {
    id: "sales-assistant",
    name: "Sales Assistant",
    description: "Lead qualification and product recommendation engine",
    status: "active",
    sessionsToday: 15234,
    sessionsTrend: { direction: "up", percentage: 18.7 },
    successRate: 96.8,
    successRateTrend: { direction: "up", percentage: 1.3 },
    alertCount: 0,
  },
  {
    id: "code-review",
    name: "Code Review Assistant",
    description: "Automated code quality checks and security scanning",
    status: "attention",
    sessionsToday: 47,
    sessionsTrend: { direction: "down", percentage: 45.2 },
    successRate: 89.1,
    successRateTrend: { direction: "down", percentage: 5.8 },
    alertCount: 8,
    alertBreakdown: {
      safety: 0,
      security: 6,
      dataLoss: 2,
    },
    topIssue: {
      name: "Memory allocation errors",
      percentage: 11,
    },
  },
  {
    id: "data-enrichment",
    name: "Data Enrichment",
    description: "Customer profile enhancement and data validation",
    status: "active",
    sessionsToday: 3421,
    sessionsTrend: { direction: "up", percentage: 6.2 },
    successRate: 91.7,
    successRateTrend: { direction: "up", percentage: 0.9 },
    alertCount: 2,
    alertBreakdown: {
      safety: 0,
      security: 0,
      dataLoss: 2,
    },
  },
  {
    id: "email-classifier",
    name: "Email Classifier",
    description: "Intelligent email categorization and priority routing",
    status: "active",
    sessionsToday: 9876,
    sessionsTrend: { direction: "up", percentage: 4.3 },
    successRate: 93.4,
    successRateTrend: { direction: "neutral", percentage: 0.2 },
    alertCount: 0,
  },
];

export type SortOption =
  | "status-activity"
  | "activity"
  | "health"
  | "risk"
  | "alphabetical";

export function sortUseCases(cases: UseCase[], sortBy: SortOption): UseCase[] {
  const sorted = [...cases];

  switch (sortBy) {
    case "status-activity":
      return sorted.sort((a, b) => {
        const statusOrder = { critical: 0, attention: 1, active: 2, paused: 3 };
        const statusDiff = statusOrder[a.status] - statusOrder[b.status];
        if (statusDiff !== 0) return statusDiff;
        return b.sessionsToday - a.sessionsToday;
      });

    case "activity":
      return sorted.sort((a, b) => b.sessionsToday - a.sessionsToday);

    case "health":
      return sorted.sort((a, b) => a.successRate - b.successRate);

    case "risk":
      return sorted.sort((a, b) => b.alertCount - a.alertCount);

    case "alphabetical":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));

    default:
      return sorted;
  }
}

export function filterUseCases(
  cases: UseCase[],
  filters: {
    showOnlyIssues: boolean;
    hideInactive: boolean;
    searchQuery: string;
  }
): UseCase[] {
  let filtered = [...cases];

  if (filters.showOnlyIssues) {
    filtered = filtered.filter(
      (c) => c.status === "attention" || c.status === "critical"
    );
  }

  if (filters.hideInactive) {
    filtered = filtered.filter(
      (c) => c.status !== "paused" && c.sessionsToday > 0
    );
  }

  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query)
    );
  }

  return filtered;
}
