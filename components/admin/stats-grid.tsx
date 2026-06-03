import { DashboardStats } from "@/types";
import { Card } from "@/components/ui/card";

export function StatsGrid({ stats }: { stats: DashboardStats }) {
  const items = [
    { label: "Total Submissions", value: stats.totalSubmissions },
    { label: "Pending Reviews", value: stats.pendingReviews },
    { label: "Approved Scripts", value: stats.approvedScripts },
    { label: "Rejected Scripts", value: stats.rejectedScripts }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <Card key={item.label}>
          <p className="text-xs uppercase tracking-[0.35em] text-muted">{item.label}</p>
          <p className="mt-4 font-serif text-5xl text-white">{item.value}</p>
        </Card>
      ))}
    </div>
  );
}
