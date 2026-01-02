import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import {
  Users,
  TrendingUp,
  Calendar,
  CheckCircle,
  AlertCircle,
  Clock,
  ArrowRight,
  Target,
  Percent,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { AdminLayout } from "@/components/layout/admin-layout";
import type { Lead } from "@shared/schema";

interface DashboardStats {
  totalLeads: number;
  newLeadsToday: number;
  overdueFollowUps: number;
  walkthroughsToday: number;
  pipelineByStage: Record<string, number>;
  topSources: Array<{ source: string; count: number }>;
  conversionRate: number;
}

const stageLabels: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  walkthrough_scheduled: "Walkthrough",
  proposal_sent: "Proposal Sent",
  won: "Won",
  lost: "Lost",
};

const stageColors: Record<string, string> = {
  new: "bg-blue-500",
  contacted: "bg-yellow-500",
  walkthrough_scheduled: "bg-purple-500",
  proposal_sent: "bg-orange-500",
  won: "bg-green-500",
  lost: "bg-gray-500",
};

export default function AdminDashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: overdueLeads, isLoading: overdueLoading } = useQuery<Lead[]>({
    queryKey: ["/api/leads/filter/overdue"],
  });

  const { data: leads, isLoading: leadsLoading } = useQuery<Lead[]>({
    queryKey: ["/api/leads"],
  });

  const recentLeads = leads
    ?.sort(
      (a, b) =>
        new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    )
    .slice(0, 5);

  const formatDate = (date: Date | string | null) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const activePipelineTotal = stats
    ? (stats.pipelineByStage.new || 0) +
      (stats.pipelineByStage.contacted || 0) +
      (stats.pipelineByStage.walkthrough_scheduled || 0) +
      (stats.pipelineByStage.proposal_sent || 0)
    : 0;

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-page-title">
            Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's what needs your attention today.
          </p>
        </div>

        {/* Action Cards - What Needs Attention */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* New Leads Today */}
          <Card data-testid="card-new-leads">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">New Today</p>
                  {statsLoading ? (
                    <Skeleton className="h-9 w-12 mt-1" />
                  ) : (
                    <p className="text-3xl font-bold mt-1">
                      {stats?.newLeadsToday || 0}
                    </p>
                  )}
                </div>
                <div className="w-10 h-10 rounded-md bg-blue-500/10 flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-blue-500" />
                </div>
              </div>
              <Link href="/admin/leads?newToday=true">
                <Button variant="ghost" size="sm" className="mt-4 w-full">
                  View new leads
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Overdue Follow-ups */}
          <Card
            data-testid="card-overdue"
            className={
              stats?.overdueFollowUps && stats.overdueFollowUps > 0
                ? "border-red-200 dark:border-red-900"
                : ""
            }
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Overdue</p>
                  {statsLoading ? (
                    <Skeleton className="h-9 w-12 mt-1" />
                  ) : (
                    <p
                      className={`text-3xl font-bold mt-1 ${
                        stats?.overdueFollowUps && stats.overdueFollowUps > 0
                          ? "text-red-500"
                          : ""
                      }`}
                    >
                      {stats?.overdueFollowUps || 0}
                    </p>
                  )}
                </div>
                <div
                  className={`w-10 h-10 rounded-md flex items-center justify-center ${
                    stats?.overdueFollowUps && stats.overdueFollowUps > 0
                      ? "bg-red-500/10"
                      : "bg-muted"
                  }`}
                >
                  <AlertCircle
                    className={`h-5 w-5 ${
                      stats?.overdueFollowUps && stats.overdueFollowUps > 0
                        ? "text-red-500"
                        : "text-muted-foreground"
                    }`}
                  />
                </div>
              </div>
              <Link href="/admin/leads?overdue=true">
                <Button
                  variant={
                    stats?.overdueFollowUps && stats.overdueFollowUps > 0
                      ? "default"
                      : "ghost"
                  }
                  size="sm"
                  className="mt-4 w-full"
                >
                  {stats?.overdueFollowUps && stats.overdueFollowUps > 0
                    ? "Handle now"
                    : "All caught up"}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Active Pipeline */}
          <Card data-testid="card-pipeline">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Pipeline</p>
                  {statsLoading ? (
                    <Skeleton className="h-9 w-12 mt-1" />
                  ) : (
                    <p className="text-3xl font-bold mt-1">{activePipelineTotal}</p>
                  )}
                </div>
                <div className="w-10 h-10 rounded-md bg-purple-500/10 flex items-center justify-center">
                  <Target className="h-5 w-5 text-purple-500" />
                </div>
              </div>
              <Link href="/admin/leads">
                <Button variant="ghost" size="sm" className="mt-4 w-full">
                  View pipeline
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Conversion Rate */}
          <Card data-testid="card-conversion">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Conversion Rate</p>
                  {statsLoading ? (
                    <Skeleton className="h-9 w-16 mt-1" />
                  ) : (
                    <p className="text-3xl font-bold mt-1 text-green-600">
                      {stats?.conversionRate?.toFixed(0) || 0}%
                    </p>
                  )}
                </div>
                <div className="w-10 h-10 rounded-md bg-green-500/10 flex items-center justify-center">
                  <Percent className="h-5 w-5 text-green-500" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Won / (Won + Lost)
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Overdue Action Items */}
        {overdueLeads && overdueLeads.length > 0 && (
          <Card className="border-red-200 dark:border-red-900" data-testid="card-overdue-list">
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-500" />
                Needs Follow-up
              </CardTitle>
              <Link href="/admin/leads?overdue=true">
                <Button variant="ghost" size="sm">
                  View all
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {overdueLeads.slice(0, 3).map((lead) => (
                  <div
                    key={lead.id}
                    className="flex items-center justify-between p-3 rounded-md bg-red-50 dark:bg-red-950/20"
                    data-testid={`row-overdue-${lead.id}`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium truncate">{lead.name}</p>
                      <p className="text-sm text-muted-foreground truncate">
                        {lead.nextAction || "Follow-up needed"}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0 ml-4">
                      <Badge variant="destructive" className="text-xs">
                        <Clock className="h-3 w-3 mr-1" />
                        {formatDate(lead.nextActionAt)}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Pipeline Health */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <CardTitle>Pipeline Health</CardTitle>
              <Link href="/admin/leads">
                <Button variant="ghost" size="sm">
                  Manage
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {statsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-10 w-full" />
                  ))}
                </div>
              ) : stats?.pipelineByStage ? (
                <div className="space-y-4">
                  {["new", "contacted", "walkthrough_scheduled", "proposal_sent"].map(
                    (stage) => {
                      const count = stats.pipelineByStage[stage] || 0;
                      const maxCount = Math.max(
                        ...Object.entries(stats.pipelineByStage)
                          .filter(([s]) => !["won", "lost"].includes(s))
                          .map(([, c]) => c),
                        1
                      );
                      const percentage = (count / maxCount) * 100;

                      return (
                        <div key={stage} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-3 h-3 rounded-full ${stageColors[stage]}`}
                              />
                              <span className="text-sm font-medium">
                                {stageLabels[stage]}
                              </span>
                            </div>
                            <span className="text-sm font-semibold">{count}</span>
                          </div>
                          <Progress value={percentage} className="h-2" />
                        </div>
                      );
                    }
                  )}
                  <div className="pt-4 border-t flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <span className="text-sm">Won: {stats.pipelineByStage.won || 0}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-gray-500" />
                        <span className="text-sm">Lost: {stats.pipelineByStage.lost || 0}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  No pipeline data
                </p>
              )}
            </CardContent>
          </Card>

          {/* Recent Leads */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <CardTitle>Recent Leads</CardTitle>
              <Link href="/admin/leads">
                <Button variant="ghost" size="sm">
                  View all
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {leadsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : recentLeads?.length ? (
                <div className="space-y-3">
                  {recentLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="flex items-center justify-between p-3 rounded-md bg-muted/50 hover-elevate"
                      data-testid={`row-lead-${lead.id}`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-medium truncate">{lead.name}</p>
                        <p className="text-sm text-muted-foreground truncate">
                          {lead.company || lead.email}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0 ml-4">
                        <div
                          className={`w-2 h-2 rounded-full ${stageColors[lead.stage]}`}
                        />
                        <span className="text-xs text-muted-foreground">
                          {formatDate(lead.createdAt)}
                        </span>
                      </div>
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
        </div>

        {/* Top Sources */}
        {stats?.topSources && stats.topSources.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Top Lead Sources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {stats.topSources.map((source) => (
                  <Badge
                    key={source.source}
                    variant="secondary"
                    className="text-sm py-1.5 px-3"
                  >
                    {source.source}: {source.count}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
}
