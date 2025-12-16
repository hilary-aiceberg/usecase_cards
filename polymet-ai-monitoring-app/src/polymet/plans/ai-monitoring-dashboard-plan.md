# AI Monitoring Dashboard Plan

## User Request
Build an AI monitoring dashboard with:
1. Use case overview grid page with cards showing metrics, status, and filters
2. Detailed analytics view for individual use cases with charts and comprehensive metrics

## Related Files
- @/polymet/data/ai-monitoring-data (to create) - Mock data for use cases and analytics
- @/polymet/components/use-case-card (to create) - Individual use case card component
- @/polymet/components/use-case-filters (to create) - Filter and sort controls
- @/polymet/components/metric-card (to create) - Reusable metric display card
- @/polymet/components/session-volume-chart (to create) - Line chart for session volume
- @/polymet/components/success-rate-chart (to create) - Donut chart for success/failure
- @/polymet/components/event-distribution-table (to create) - Event type table
- @/polymet/components/risk-coverage-grid (to create) - Risk category grid
- @/polymet/components/signal-radar-chart (to create) - Radar chart for signals
- @/polymet/components/event-chains-list (to create) - Common event patterns
- @/polymet/components/agent-coordination-section (to create) - Multi-agent metrics
- @/polymet/components/autonomy-score-gauge (to create) - Autonomy gauge
- @/polymet/components/tool-invocations-table (to create) - Top tools table
- @/polymet/components/named-entities-list (to create) - Named entities display
- @/polymet/layouts/dashboard-layout (to create) - Layout for dashboard pages
- @/polymet/pages/use-cases-overview (to create) - Overview grid page
- @/polymet/pages/use-case-analytics (to create) - Detailed analytics page
- @/polymet/prototypes/ai-monitoring-app (to create) - Routing for the dashboard

## TODO List
- [x] Create mock data file with use cases and analytics data
- [x] Create use case card component
- [x] Create filter controls component
- [x] Create use cases overview page
- [x] Create dashboard layout
- [x] Create prototype with routing
- [ ] Create metric card component (reusable)
- [ ] Create session volume chart component
- [ ] Create success rate donut chart component
- [ ] Create event distribution table component
- [ ] Create risk coverage grid component
- [ ] Create signal radar chart component
- [ ] Create event chains list component
- [ ] Create agent coordination section component
- [ ] Create autonomy score gauge component
- [ ] Create tool invocations table component
- [ ] Create named entities list component
- [ ] Create use case analytics page

## Important Notes
- Use Inter font family (already in globals)
- Color scheme: Blue #3B82F6, Green #10B981, Yellow #F59E0B, Red #EF4444
- Responsive: 3-col → 2-col → 1-col for cards
- Charts need proper Recharts implementation with ChartContainer
- Status badges: Active (green), Attention (yellow), Critical (red), Paused (gray)
- Card states: Healthy (white), Attention (yellow-orange border), Critical (red border + tint)
- Navigation: Overview → Detail view with back button
- Time range selector: 24h, 7d (default), 30d, All time
- Alert breakdown icons added: Safety (ShieldAlertIcon), Security (ShieldIcon), Data Loss (DatabaseIcon)
- Icons show in order of most alerts to least, only display if count > 0
- Tooltips show alert type name and count on hover
  
## Plan Information
*This plan is created when the project is at iteration 0, and date 2025-12-16T17:11:22.418Z*
