import dynamic from "next/dynamic";

import { ResultsChartSkeleton } from "@/components/features/results/results-chart-skeleton";
import { PageShell } from "@/components/layout/page-shell";

const ResultsChart = dynamic(
  () => import("@/components/features/results/results-chart"),
  {
    loading: () => <ResultsChartSkeleton />,
  },
);

export default function ResultsPage() {
  return (
    <PageShell
      eyebrow="Feedback"
      title="Results"
      description="Skeleton cho màn kết quả. Hợp để hiển thị score, feedback, strengths, weaknesses và next steps."
    >
      <ResultsChart />
    </PageShell>
  );
}
