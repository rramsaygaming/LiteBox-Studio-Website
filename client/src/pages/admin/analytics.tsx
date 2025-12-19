import { useQuery } from "@tanstack/react-query";
import {
  BarChart3,
  TrendingUp,
  Users,
  Globe,
  Download,
  Calendar,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminLayout } from "@/components/layout/admin-layout";
import type { Lead } from "@shared/schema";
import { useState } from "react";

const inquiryTypeLabels: Record<string, string> = {
  broadcast: "Corporate Broadcast",
  studio_a: "Studio A",
  studio_b: "Studio B",
  not_sure: "Not Sure",
};

const stageLabels: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  walkthrough_scheduled: "Walkthrough Scheduled",
  proposal_sent: "Proposal Sent",
  won: "Won",
  lost: "Lost",
};

export default function AdminAnalytics() {
  const [timeRange, setTimeRange] = useState("30");

  const { data: leads, isLoading } = useQuery<Lead[]>({
    queryKey: ["/api/leads"],
  });

  const filterByTimeRange = (leads: Lead[]) => {
    const days = parseInt(timeRange);
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    return leads.filter((lead) => new Date(lead.createdAt!) >= cutoff);
  };

  const filteredLeads = leads ? filterByTimeRange(leads) : [];

  // Calculate metrics
  const totalLeads = filteredLeads.length;
  const conversionRate =
    totalLeads > 0
      ? Math.round(
          (filteredLeads.filter((l) => l.stage === "won").length / totalLeads) *
            100
        )
      : 0;

  // Leads by inquiry type
  const leadsByType = filteredLeads.reduce(
    (acc, lead) => {
      acc[lead.inquiryType] = (acc[lead.inquiryType] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  // Leads by stage
  const leadsByStage = filteredLeads.reduce(
    (acc, lead) => {
      acc[lead.stage] = (acc[lead.stage] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  // Leads by source
  const leadsBySource = filteredLeads.reduce(
    (acc, lead) => {
      const source = lead.utmSource || lead.source || "Direct";
      acc[source] = (acc[source] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  // Leads over time (by week)
  const leadsOverTime = () => {
    const weeks: Record<string, number> = {};
    filteredLeads.forEach((lead) => {
      const date = new Date(lead.createdAt!);
      const weekStart = new Date(date);
      weekStart.setDate(date.getDate() - date.getDay());
      const key = weekStart.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      weeks[key] = (weeks[key] || 0) + 1;
    });
    return Object.entries(weeks)
      .slice(-8)
      .map(([week, count]) => ({ week, count }));
  };

  const handleExportCSV = () => {
    if (!leads) return;

    const headers = [
      "Name",
      "Email",
      "Company",
      "Phone",
      "Inquiry Type",
      "Stage",
      "Desired Dates",
      "Estimated Scale",
      "Message",
      "Source",
      "Created At",
    ];

    const rows = leads.map((lead) => [
      lead.name,
      lead.email,
      lead.company || "",
      lead.phone || "",
      inquiryTypeLabels[lead.inquiryType],
      stageLabels[lead.stage],
      lead.desiredDates || "",
      lead.estimatedScale || "",
      lead.message || "",
      lead.utmSource || lead.source || "Direct",
      new Date(lead.createdAt!).toLocaleDateString(),
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-export-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-semibold" data-testid="text-page-title">
              Analytics
            </h1>
            <p className="text-muted-foreground mt-1">
              Track performance and lead metrics
            </p>
          </div>
          <div className="flex gap-4">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-40" data-testid="select-time-range">
                <Calendar className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Last 7 days</SelectItem>
                <SelectItem value="30">Last 30 days</SelectItem>
                <SelectItem value="90">Last 90 days</SelectItem>
                <SelectItem value="365">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={handleExportCSV} data-testid="button-export">
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-md bg-blue-500/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Leads</p>
                  {isLoading ? (
                    <Skeleton className="h-8 w-16 mt-1" />
                  ) : (
                    <p className="text-2xl font-semibold">{totalLeads}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-md bg-green-500/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Conversion Rate
                  </p>
                  {isLoading ? (
                    <Skeleton className="h-8 w-16 mt-1" />
                  ) : (
                    <p className="text-2xl font-semibold">{conversionRate}%</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-md bg-purple-500/10 flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-purple-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Top Source</p>
                  {isLoading ? (
                    <Skeleton className="h-8 w-24 mt-1" />
                  ) : (
                    <p className="text-2xl font-semibold">
                      {Object.entries(leadsBySource).sort(
                        (a, b) => b[1] - a[1]
                      )[0]?.[0] || "—"}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-md bg-orange-500/10 flex items-center justify-center">
                  <Globe className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Most Popular</p>
                  {isLoading ? (
                    <Skeleton className="h-8 w-24 mt-1" />
                  ) : (
                    <p className="text-2xl font-semibold">
                      {Object.entries(leadsByType).sort(
                        (a, b) => b[1] - a[1]
                      )[0]?.[0]
                        ? inquiryTypeLabels[
                            Object.entries(leadsByType).sort(
                              (a, b) => b[1] - a[1]
                            )[0][0]
                          ]
                        : "—"}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Leads by Inquiry Type */}
          <Card>
            <CardHeader>
              <CardTitle>Leads by Inquiry Type</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-8 w-full" />
                  ))}
                </div>
              ) : Object.keys(leadsByType).length ? (
                <div className="space-y-4">
                  {Object.entries(inquiryTypeLabels).map(([key, label]) => {
                    const count = leadsByType[key] || 0;
                    const percentage =
                      totalLeads > 0
                        ? Math.round((count / totalLeads) * 100)
                        : 0;

                    return (
                      <div key={key}>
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

          {/* Leads by Stage */}
          <Card>
            <CardHeader>
              <CardTitle>Leads by Stage</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <Skeleton key={i} className="h-8 w-full" />
                  ))}
                </div>
              ) : Object.keys(leadsByStage).length ? (
                <div className="space-y-4">
                  {Object.entries(stageLabels).map(([key, label]) => {
                    const count = leadsByStage[key] || 0;
                    const percentage =
                      totalLeads > 0
                        ? Math.round((count / totalLeads) * 100)
                        : 0;

                    return (
                      <div key={key}>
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

          {/* Source Attribution */}
          <Card>
            <CardHeader>
              <CardTitle>Source Attribution</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : Object.keys(leadsBySource).length ? (
                <div className="space-y-3">
                  {Object.entries(leadsBySource)
                    .sort((a, b) => b[1] - a[1])
                    .map(([source, count]) => {
                      const percentage =
                        totalLeads > 0
                          ? Math.round((count / totalLeads) * 100)
                          : 0;

                      return (
                        <div
                          key={source}
                          className="flex items-center justify-between p-3 rounded-md bg-muted/50"
                        >
                          <span className="font-medium">{source}</span>
                          <div className="text-right">
                            <span className="font-semibold">{count}</span>
                            <span className="text-muted-foreground ml-2 text-sm">
                              ({percentage}%)
                            </span>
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

          {/* Leads Over Time */}
          <Card>
            <CardHeader>
              <CardTitle>Leads Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="h-48 flex items-end gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <Skeleton
                      key={i}
                      className="flex-1"
                      style={{ height: `${Math.random() * 100 + 20}px` }}
                    />
                  ))}
                </div>
              ) : leadsOverTime().length ? (
                <div className="h-48 flex items-end gap-2">
                  {leadsOverTime().map(({ week, count }) => {
                    const maxCount = Math.max(
                      ...leadsOverTime().map((w) => w.count)
                    );
                    const height =
                      maxCount > 0 ? (count / maxCount) * 100 : 10;

                    return (
                      <div
                        key={week}
                        className="flex-1 flex flex-col items-center gap-2"
                      >
                        <div
                          className="w-full bg-primary rounded-t transition-all"
                          style={{ height: `${Math.max(height, 10)}%` }}
                        />
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {week}
                        </span>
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
