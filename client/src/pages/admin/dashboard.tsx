import { useQuery } from "@tanstack/react-query";
import { Users, TrendingUp, Calendar, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminLayout } from "@/components/layout/admin-layout";
import type { Lead } from "@shared/schema";

const stats = [
  {
    name: "Total Leads",
    icon: Users,
    key: "total",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    name: "New This Week",
    icon: TrendingUp,
    key: "newThisWeek",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    name: "Walkthroughs Scheduled",
    icon: Calendar,
    key: "walkthroughs",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    name: "Won This Month",
    icon: CheckCircle,
    key: "won",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
];

const stageLabels: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  walkthrough_scheduled: "Walkthrough Scheduled",
  proposal_sent: "Proposal Sent",
  won: "Won",
  lost: "Lost",
};

export default function AdminDashboard() {
  const { data: leads, isLoading } = useQuery<Lead[]>({
    queryKey: ["/api/leads"],
  });

  const calculateStats = () => {
    if (!leads) return { total: 0, newThisWeek: 0, walkthroughs: 0, won: 0 };

    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    return {
      total: leads.length,
      newThisWeek: leads.filter(
        (l) => new Date(l.createdAt!) >= weekAgo && l.stage === "new"
      ).length,
      walkthroughs: leads.filter((l) => l.stage === "walkthrough_scheduled")
        .length,
      won: leads.filter(
        (l) =>
          l.stage === "won" &&
          new Date(l.updatedAt!) >= monthAgo
      ).length,
    };
  };

  const statsData = calculateStats();

  const recentLeads = leads
    ?.sort(
      (a, b) =>
        new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    )
    .slice(0, 5);

  const leadsByStage = leads?.reduce(
    (acc, lead) => {
      acc[lead.stage] = (acc[lead.stage] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-page-title">
            Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Overview of your leads and activity
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.name} data-testid={`card-stat-${stat.key}`}>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-md ${stat.bgColor} flex items-center justify-center`}
                  >
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.name}</p>
                    {isLoading ? (
                      <Skeleton className="h-8 w-16 mt-1" />
                    ) : (
                      <p className="text-2xl font-semibold">
                        {statsData[stat.key as keyof typeof statsData]}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Leads */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Leads</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : recentLeads?.length ? (
                <div className="space-y-4">
                  {recentLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="flex items-center justify-between p-3 rounded-md bg-muted/50"
                      data-testid={`row-lead-${lead.id}`}
                    >
                      <div>
                        <p className="font-medium">{lead.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {lead.company || lead.email}
                        </p>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary capitalize">
                        {lead.inquiryType.replace("_", " ")}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  No leads yet
                </p>
              )}
            </CardContent>
          </Card>

          {/* Pipeline Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Pipeline Overview</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-8 w-full" />
                  ))}
                </div>
              ) : leadsByStage ? (
                <div className="space-y-4">
                  {Object.entries(stageLabels).map(([stage, label]) => {
                    const count = leadsByStage[stage] || 0;
                    const total = leads?.length || 1;
                    const percentage = Math.round((count / total) * 100) || 0;

                    return (
                      <div key={stage}>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>{label}</span>
                          <span className="text-muted-foreground">
                            {count} ({percentage}%)
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  No data available
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
