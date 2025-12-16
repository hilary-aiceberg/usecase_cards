import { Link } from "react-router-dom";
import {
  ArrowUpIcon,
  ArrowDownIcon,
  ArrowRightIcon,
  AlertTriangleIcon,
  CheckCircle2Icon,
  ShieldAlertIcon,
  ShieldIcon,
  DatabaseIcon,
} from "lucide-react";
import { UseCase } from "@/polymet/data/ai-monitoring-data";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface UseCaseCardProps {
  useCase: UseCase;
}

export function UseCaseCard({ useCase }: UseCaseCardProps) {
  const statusConfig = {
    active: {
      label: "Active",
      dotColor: "bg-[#10B981]",
      borderColor: "",
      bgTint: "",
      animation: "",
    },
    attention: {
      label: "Attention",
      dotColor: "bg-[#F59E0B]",
      borderColor: "border-l-[#F59E0B]",
      bgTint: "bg-[#FFFBEB]",
      animation: "",
    },
    critical: {
      label: "Critical",
      dotColor: "bg-[#EF4444]",
      borderColor: "border-l-[#EF4444]",
      bgTint: "bg-[#FEF2F2]",
      animation: "animate-pulse",
    },
    paused: {
      label: "Paused",
      dotColor: "bg-[#6B7280]",
      borderColor: "",
      bgTint: "",
      animation: "",
    },
  };

  const config = statusConfig[useCase.status];

  const getTrendIcon = (direction: "up" | "down" | "neutral") => {
    if (direction === "up") return <ArrowUpIcon className="w-3 h-3" />;

    if (direction === "down") return <ArrowDownIcon className="w-3 h-3" />;

    return <ArrowRightIcon className="w-3 h-3" />;
  };

  const getTrendColor = (
    direction: "up" | "down" | "neutral",
    isPositive: boolean = true
  ) => {
    if (direction === "neutral") return "text-[#6B7280]";
    if (direction === "up")
      return isPositive ? "text-[#10B981]" : "text-[#EF4444]";
    return isPositive ? "text-[#EF4444]" : "text-[#10B981]";
  };

  return (
    <Link
      to={`/use-case/${useCase.id}`}
      className={cn(
        "block bg-white rounded-lg border border-[#E5E7EB] p-6 transition-all duration-150 hover:shadow-lg hover:scale-[1.02] cursor-pointer",
        config.borderColor && `border-l-4 ${config.borderColor}`,
        config.bgTint
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1 pr-4">
          <h3 className="text-xl font-semibold text-gray-900 mb-1">
            {useCase.name}
          </h3>
          <p className="text-sm text-[#6B7280]">{useCase.description}</p>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E5E7EB] shadow-sm">
          <div
            className={cn(
              "w-2 h-2 rounded-full",
              config.dotColor,
              config.animation
            )}
          />

          <span className="text-xs font-medium text-gray-700">
            {config.label}
          </span>
        </div>
      </div>

      {/* Metrics */}
      <div className="space-y-4">
        {/* Sessions Today */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              {useCase.sessionsToday.toLocaleString()}
            </span>
            <span className="text-sm text-[#6B7280] ml-2">sessions today</span>
          </div>
          <div
            className={cn(
              "flex items-center gap-1 text-sm font-medium",
              getTrendColor(useCase.sessionsTrend.direction, true)
            )}
          >
            {getTrendIcon(useCase.sessionsTrend.direction)}
            <span>{useCase.sessionsTrend.percentage.toFixed(1)}%</span>
          </div>
        </div>

        {/* Success Rate */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              {useCase.successRate.toFixed(1)}%
            </span>
            <span className="text-sm text-[#6B7280] ml-2">success rate</span>
          </div>
          <div
            className={cn(
              "flex items-center gap-1 text-sm font-medium",
              getTrendColor(useCase.successRateTrend.direction, true)
            )}
          >
            {getTrendIcon(useCase.successRateTrend.direction)}
            <span>{useCase.successRateTrend.percentage.toFixed(1)}pp</span>
          </div>
        </div>

        {/* Alerts */}
        <div className="flex items-center gap-2">
          {useCase.alertCount > 0 ? (
            <>
              <AlertTriangleIcon className="w-4 h-4 text-[#F59E0B]" />

              <span className="text-sm font-medium text-[#F59E0B]">
                {useCase.alertCount} high-priority alert
                {useCase.alertCount !== 1 ? "s" : ""}
              </span>

              {/* Alert Type Icons */}
              {useCase.alertBreakdown && (
                <TooltipProvider>
                  <div className="flex items-center gap-1.5 ml-2">
                    {[
                      {
                        type: "safety",
                        count: useCase.alertBreakdown.safety,
                        icon: ShieldAlertIcon,
                        label: "Safety",
                      },
                      {
                        type: "security",
                        count: useCase.alertBreakdown.security,
                        icon: ShieldIcon,
                        label: "Security",
                      },
                      {
                        type: "dataLoss",
                        count: useCase.alertBreakdown.dataLoss,
                        icon: DatabaseIcon,
                        label: "Data Loss",
                      },
                    ]
                      .filter((alert) => alert.count > 0)
                      .sort((a, b) => b.count - a.count)
                      .map((alert) => (
                        <Tooltip key={alert.type}>
                          <TooltipTrigger asChild>
                            <div className="cursor-help">
                              <alert.icon className="w-3.5 h-3.5 text-[#F59E0B]" />
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="text-xs font-medium">
                              {alert.label}: {alert.count}
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      ))}
                  </div>
                </TooltipProvider>
              )}
            </>
          ) : (
            <>
              <CheckCircle2Icon className="w-4 h-4 text-[#10B981]" />

              <span className="text-sm font-medium text-[#10B981]">
                No alerts
              </span>
            </>
          )}
        </div>

        {/* Top Issue */}
        {useCase.topIssue && (
          <div className="flex items-start gap-2 pt-2 border-t border-[#E5E7EB]">
            <div className="w-2 h-2 rounded-full bg-[#EF4444] mt-1.5 flex-shrink-0" />

            <div className="flex-1">
              <span className="text-sm font-medium text-gray-900">
                {useCase.topIssue.name}:{" "}
              </span>
              <span className="text-sm font-bold text-[#EF4444]">
                {useCase.topIssue.percentage}%
              </span>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}
