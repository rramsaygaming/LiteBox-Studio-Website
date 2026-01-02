import { useState, useEffect, useMemo } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Mail,
  Phone,
  Calendar,
  Building,
  MessageSquare,
  PhoneCall,
  Users,
  Clock,
  ArrowRightCircle,
  Thermometer,
  CheckSquare,
  Square,
  LayoutGrid,
  List,
  Megaphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdminLayout } from "@/components/layout/admin-layout";
import { PipelineBoard } from "@/components/admin/pipeline-board";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Lead, Campaign } from "@shared/schema";

interface LeadActivity {
  id: string;
  leadId: string;
  type: "note" | "email" | "call" | "meeting" | "stage_change" | "assignment";
  description: string;
  createdBy: string | null;
  createdAt: string | null;
}

const stageOptions = [
  { value: "new", label: "New", color: "bg-blue-500" },
  { value: "contacted", label: "Contacted", color: "bg-yellow-500" },
  { value: "walkthrough_scheduled", label: "Walkthrough Scheduled", color: "bg-purple-500" },
  { value: "proposal_sent", label: "Proposal Sent", color: "bg-orange-500" },
  { value: "won", label: "Won", color: "bg-green-500" },
  { value: "lost", label: "Lost", color: "bg-gray-500" },
];

const scoreOptions = [
  { value: "hot", label: "Hot", color: "text-red-500" },
  { value: "warm", label: "Warm", color: "text-orange-500" },
  { value: "cold", label: "Cold", color: "text-blue-500" },
];

const inquiryTypeLabels: Record<string, string> = {
  broadcast: "Corporate Broadcast",
  studio_a: "Studio A",
  studio_b: "Studio B",
  not_sure: "Not Sure",
};

const activityTypeIcons: Record<string, React.ReactNode> = {
  note: <MessageSquare className="h-4 w-4" />,
  email: <Mail className="h-4 w-4" />,
  call: <PhoneCall className="h-4 w-4" />,
  meeting: <Users className="h-4 w-4" />,
  stage_change: <ArrowRightCircle className="h-4 w-4" />,
  assignment: <Users className="h-4 w-4" />,
};

export default function AdminLeads() {
  const { toast } = useToast();
  const [location] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [scoreFilter, setScoreFilter] = useState<string>("all");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<"list" | "kanban">("list");
  const [newNote, setNewNote] = useState("");
  const [activityType, setActivityType] = useState<"note" | "call" | "email" | "meeting">("note");
  const [specialFilter, setSpecialFilter] = useState<"none" | "newToday" | "overdue">("none");
  const [campaignFilter, setCampaignFilter] = useState<string>("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("newToday") === "true") {
      setSpecialFilter("newToday");
    } else if (params.get("overdue") === "true") {
      setSpecialFilter("overdue");
    }
  }, [location]);

  const { data: leads, isLoading } = useQuery<Lead[]>({
    queryKey: ["/api/leads"],
  });

  const { data: campaigns } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"],
  });

  const { data: activities, refetch: refetchActivities } = useQuery<LeadActivity[]>({
    queryKey: ["/api/leads", selectedLead?.id, "activities"],
    enabled: !!selectedLead,
  });

  const updateLeadMutation = useMutation({
    mutationFn: async ({ id, ...data }: { id: string; [key: string]: any }) => {
      return apiRequest("PATCH", `/api/leads/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/leads"] });
      toast({ title: "Lead updated" });
    },
    onError: () => {
      toast({ title: "Failed to update lead", variant: "destructive" });
    },
  });

  const addActivityMutation = useMutation({
    mutationFn: async ({ leadId, type, description }: { leadId: string; type: string; description: string }) => {
      return apiRequest("POST", `/api/leads/${leadId}/activities`, { type, description });
    },
    onSuccess: () => {
      refetchActivities();
      setNewNote("");
      toast({ title: "Activity added" });
    },
    onError: () => {
      toast({ title: "Failed to add activity", variant: "destructive" });
    },
  });

  const bulkUpdateMutation = useMutation({
    mutationFn: async ({ ids, updates }: { ids: string[]; updates: object }) => {
      return apiRequest("PATCH", "/api/leads/bulk/update", { ids, updates });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/leads"] });
      setSelectedIds(new Set());
      toast({ title: "Leads updated" });
    },
    onError: () => {
      toast({ title: "Failed to update leads", variant: "destructive" });
    },
  });

  const filteredLeads = useMemo(() => {
    if (!leads) return [];
    
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayEnd = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);

    return leads.filter((lead) => {
      const matchesSearch =
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.company?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStage = stageFilter === "all" || lead.stage === stageFilter;
      const matchesScore = scoreFilter === "all" || lead.score === scoreFilter;
      const matchesCampaign = campaignFilter === "all" || lead.utmCampaign === campaignFilter;

      let matchesSpecialFilter = true;
      if (specialFilter === "newToday" && lead.createdAt) {
        const createdDate = new Date(lead.createdAt);
        matchesSpecialFilter = createdDate >= todayStart && createdDate < todayEnd;
      } else if (specialFilter === "overdue" && lead.nextActionAt) {
        matchesSpecialFilter = new Date(lead.nextActionAt) < now && !["won", "lost"].includes(lead.stage);
      } else if (specialFilter === "overdue" && !lead.nextActionAt) {
        matchesSpecialFilter = false;
      }

      return matchesSearch && matchesStage && matchesScore && matchesCampaign && matchesSpecialFilter;
    });
  }, [leads, searchQuery, stageFilter, scoreFilter, campaignFilter, specialFilter]);

  const formatDate = (date: Date | string | null) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatDateTime = (date: Date | string | null) => {
    if (!date) return "—";
    return new Date(date).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const getStageInfo = (stage: string) =>
    stageOptions.find((s) => s.value === stage) || stageOptions[0];

  const getScoreInfo = (score: string | null) =>
    scoreOptions.find((s) => s.value === score) || null;

  const toggleSelection = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedIds(newSet);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredLeads?.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredLeads?.map((l) => l.id) || []));
    }
  };

  const handleAddActivity = () => {
    if (!selectedLead || !newNote.trim()) return;
    addActivityMutation.mutate({
      leadId: selectedLead.id,
      type: activityType,
      description: newNote.trim(),
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-semibold" data-testid="text-page-title">
              Leads
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage and track your incoming leads
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              onClick={() => setViewMode("list")}
              data-testid="button-view-list"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "kanban" ? "secondary" : "ghost"}
              size="icon"
              onClick={() => setViewMode("kanban")}
              data-testid="button-view-kanban"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Bulk Actions Bar */}
        {selectedIds.size > 0 && (
          <Card className="border-primary">
            <CardContent className="p-4">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <span className="text-sm font-medium">
                  {selectedIds.size} lead{selectedIds.size > 1 ? "s" : ""} selected
                </span>
                <div className="flex items-center gap-2">
                  <Select
                    onValueChange={(value) => {
                      bulkUpdateMutation.mutate({
                        ids: Array.from(selectedIds),
                        updates: { stage: value },
                      });
                    }}
                  >
                    <SelectTrigger className="w-48" data-testid="select-bulk-stage">
                      <SelectValue placeholder="Change stage..." />
                    </SelectTrigger>
                    <SelectContent>
                      {stageOptions.map((stage) => (
                        <SelectItem key={stage.value} value={stage.value}>
                          {stage.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    onValueChange={(value) => {
                      bulkUpdateMutation.mutate({
                        ids: Array.from(selectedIds),
                        updates: { score: value },
                      });
                    }}
                  >
                    <SelectTrigger className="w-40" data-testid="select-bulk-score">
                      <SelectValue placeholder="Set score..." />
                    </SelectTrigger>
                    <SelectContent>
                      {scoreOptions.map((score) => (
                        <SelectItem key={score.value} value={score.value}>
                          {score.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedIds(new Set())}
                  >
                    Clear
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search leads..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search"
                />
              </div>
              <Select value={stageFilter} onValueChange={setStageFilter}>
                <SelectTrigger className="w-full sm:w-48" data-testid="select-stage-filter">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stages</SelectItem>
                  {stageOptions.map((stage) => (
                    <SelectItem key={stage.value} value={stage.value}>
                      {stage.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={scoreFilter} onValueChange={setScoreFilter}>
                <SelectTrigger className="w-full sm:w-40" data-testid="select-score-filter">
                  <Thermometer className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Score" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Scores</SelectItem>
                  {scoreOptions.map((score) => (
                    <SelectItem key={score.value} value={score.value}>
                      {score.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {campaigns && campaigns.length > 0 && (
                <Select value={campaignFilter} onValueChange={setCampaignFilter}>
                  <SelectTrigger className="w-full sm:w-48" data-testid="select-campaign-filter">
                    <Megaphone className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Campaign" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Campaigns</SelectItem>
                    {campaigns.map((campaign) => (
                      <SelectItem key={campaign.id} value={campaign.campaign}>
                        {campaign.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Special Filter Indicator */}
        {specialFilter !== "none" && (
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-2 py-1.5 px-3">
              {specialFilter === "newToday" ? "Showing: New leads today" : "Showing: Overdue follow-ups"}
              <button
                onClick={() => {
                  setSpecialFilter("none");
                  window.history.replaceState({}, "", window.location.pathname);
                }}
                className="ml-1 hover:text-destructive"
                data-testid="button-clear-filter"
              >
                ×
              </button>
            </Badge>
          </div>
        )}

        {/* Leads View - List or Kanban */}
        {viewMode === "kanban" ? (
          <PipelineBoard onSelectLead={setSelectedLead} />
        ) : (
        <Card>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-6 space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : filteredLeads?.length ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleSelectAll}
                        data-testid="button-select-all"
                      >
                        {selectedIds.size === filteredLeads.length ? (
                          <CheckSquare className="h-4 w-4" />
                        ) : (
                          <Square className="h-4 w-4" />
                        )}
                      </Button>
                    </TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Stage</TableHead>
                    <TableHead>Next Action</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.map((lead) => {
                    const stageInfo = getStageInfo(lead.stage);
                    const scoreInfo = getScoreInfo(lead.score);
                    const isSelected = selectedIds.has(lead.id);
                    const isOverdue = lead.nextActionAt && new Date(lead.nextActionAt) < new Date();
                    return (
                      <TableRow
                        key={lead.id}
                        className={`cursor-pointer ${isSelected ? "bg-accent/50" : ""}`}
                        data-testid={`row-lead-${lead.id}`}
                      >
                        <TableCell onClick={(e) => e.stopPropagation()}>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toggleSelection(lead.id)}
                          >
                            {isSelected ? (
                              <CheckSquare className="h-4 w-4" />
                            ) : (
                              <Square className="h-4 w-4" />
                            )}
                          </Button>
                        </TableCell>
                        <TableCell onClick={() => setSelectedLead(lead)}>
                          <div>
                            <p className="font-medium">{lead.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {lead.email}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell onClick={() => setSelectedLead(lead)}>
                          {lead.company || "—"}
                        </TableCell>
                        <TableCell onClick={(e) => e.stopPropagation()}>
                          <Select
                            value={lead.score || ""}
                            onValueChange={(value) => {
                              updateLeadMutation.mutate({
                                id: lead.id,
                                score: value,
                              });
                            }}
                          >
                            <SelectTrigger className="w-32 h-8">
                              {scoreInfo ? (
                                <span className={scoreInfo.color}>{scoreInfo.label}</span>
                              ) : (
                                <span className="text-muted-foreground">Set score</span>
                              )}
                            </SelectTrigger>
                            <SelectContent>
                              {scoreOptions.map((score) => (
                                <SelectItem key={score.value} value={score.value}>
                                  <span className={score.color}>{score.label}</span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell onClick={(e) => e.stopPropagation()}>
                          <Select
                            value={lead.stage}
                            onValueChange={(value) => {
                              updateLeadMutation.mutate({
                                id: lead.id,
                                stage: value,
                              });
                            }}
                          >
                            <SelectTrigger className="w-44 h-8">
                              <div className="flex items-center gap-2">
                                <div
                                  className={`w-2 h-2 rounded-full ${stageInfo.color}`}
                                />
                                <span className="text-sm">{stageInfo.label}</span>
                              </div>
                            </SelectTrigger>
                            <SelectContent>
                              {stageOptions.map((stage) => (
                                <SelectItem key={stage.value} value={stage.value}>
                                  <div className="flex items-center gap-2">
                                    <div
                                      className={`w-2 h-2 rounded-full ${stage.color}`}
                                    />
                                    {stage.label}
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell onClick={() => setSelectedLead(lead)}>
                          {lead.nextAction ? (
                            <div className={isOverdue ? "text-red-500" : ""}>
                              <p className="text-sm">{lead.nextAction}</p>
                              {lead.nextActionAt && (
                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {formatDate(lead.nextActionAt)}
                                </p>
                              )}
                            </div>
                          ) : (
                            <span className="text-muted-foreground text-sm">—</span>
                          )}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {formatDate(lead.createdAt)}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedLead(lead);
                                }}
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  window.location.href = `mailto:${lead.email}`;
                                }}
                              >
                                <Mail className="h-4 w-4 mr-2" />
                                Send Email
                              </DropdownMenuItem>
                              {lead.phone && (
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    window.location.href = `tel:${lead.phone}`;
                                  }}
                                >
                                  <Phone className="h-4 w-4 mr-2" />
                                  Call
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            ) : (
              <div className="p-12 text-center text-muted-foreground">
                {searchQuery || stageFilter !== "all" || scoreFilter !== "all"
                  ? "No leads match your filters"
                  : "No leads yet"}
              </div>
            )}
          </CardContent>
        </Card>
        )
        }
      </div>

      {/* Lead Detail Sheet */}
      <Sheet open={!!selectedLead} onOpenChange={() => setSelectedLead(null)}>
        <SheetContent className="sm:max-w-xl overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Lead Details</SheetTitle>
          </SheetHeader>
          {selectedLead && (
            <div className="mt-6 space-y-6">
              {/* Contact Info */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold">{selectedLead.name}</h3>
                  {selectedLead.company && (
                    <p className="text-muted-foreground flex items-center gap-2 mt-1">
                      <Building className="h-4 w-4" />
                      {selectedLead.company}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.location.href = `mailto:${selectedLead.email}`}
                    data-testid="button-email-lead"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Email
                  </Button>
                  {selectedLead.phone && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.location.href = `tel:${selectedLead.phone}`}
                      data-testid="button-call-lead"
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      Call
                    </Button>
                  )}
                </div>
              </div>

              <Separator />

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground text-xs">Stage</Label>
                  <Select
                    value={selectedLead.stage}
                    onValueChange={(value) => {
                      updateLeadMutation.mutate({
                        id: selectedLead.id,
                        stage: value,
                      });
                      setSelectedLead({ ...selectedLead, stage: value as any });
                    }}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {stageOptions.map((stage) => (
                        <SelectItem key={stage.value} value={stage.value}>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${stage.color}`} />
                            {stage.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs">Score</Label>
                  <Select
                    value={selectedLead.score || ""}
                    onValueChange={(value) => {
                      updateLeadMutation.mutate({
                        id: selectedLead.id,
                        score: value,
                      });
                      setSelectedLead({ ...selectedLead, score: value as any });
                    }}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Set score" />
                    </SelectTrigger>
                    <SelectContent>
                      {scoreOptions.map((score) => (
                        <SelectItem key={score.value} value={score.value}>
                          <span className={score.color}>{score.label}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              {/* Tabs for Details and Activity */}
              <Tabs defaultValue="details">
                <TabsList className="w-full">
                  <TabsTrigger value="details" className="flex-1">Details</TabsTrigger>
                  <TabsTrigger value="activity" className="flex-1">Activity</TabsTrigger>
                </TabsList>

                <TabsContent value="details" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <Label className="text-muted-foreground text-xs">Email</Label>
                      <p className="mt-1">{selectedLead.email}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-xs">Phone</Label>
                      <p className="mt-1">{selectedLead.phone || "—"}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-xs">Inquiry Type</Label>
                      <p className="mt-1">{inquiryTypeLabels[selectedLead.inquiryType]}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-xs">Source</Label>
                      <p className="mt-1">{selectedLead.source || "—"}</p>
                    </div>
                  </div>

                  {selectedLead.desiredDates && (
                    <div>
                      <Label className="text-muted-foreground text-xs">Desired Dates</Label>
                      <p className="mt-1 text-sm">{selectedLead.desiredDates}</p>
                    </div>
                  )}

                  {selectedLead.message && (
                    <div>
                      <Label className="text-muted-foreground text-xs">Message</Label>
                      <p className="mt-1 text-sm whitespace-pre-wrap">{selectedLead.message}</p>
                    </div>
                  )}

                  {selectedLead.priorities && selectedLead.priorities.length > 0 && (
                    <div>
                      <Label className="text-muted-foreground text-xs">Priorities</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedLead.priorities.map((priority) => (
                          <Badge key={priority} variant="secondary">
                            {priority.replace(/_/g, " ")}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <Separator />

                  <div>
                    <Label className="text-muted-foreground text-xs">Next Action</Label>
                    <Input
                      className="mt-1"
                      placeholder="e.g., Follow up call"
                      defaultValue={selectedLead.nextAction || ""}
                      onBlur={(e) => {
                        if (e.target.value !== selectedLead.nextAction) {
                          updateLeadMutation.mutate({
                            id: selectedLead.id,
                            nextAction: e.target.value,
                          });
                        }
                      }}
                    />
                  </div>

                  <div>
                    <Label className="text-muted-foreground text-xs">Notes</Label>
                    <Textarea
                      className="mt-1"
                      rows={4}
                      placeholder="Add notes about this lead..."
                      defaultValue={selectedLead.notes || ""}
                      onBlur={(e) => {
                        if (e.target.value !== selectedLead.notes) {
                          updateLeadMutation.mutate({
                            id: selectedLead.id,
                            notes: e.target.value,
                          });
                        }
                      }}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="activity" className="space-y-4 mt-4">
                  {/* Add Activity */}
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      {(["note", "call", "email", "meeting"] as const).map((type) => (
                        <Button
                          key={type}
                          variant={activityType === type ? "secondary" : "ghost"}
                          size="sm"
                          onClick={() => setActivityType(type)}
                        >
                          {activityTypeIcons[type]}
                          <span className="ml-1 capitalize">{type}</span>
                        </Button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Textarea
                        placeholder={`Add a ${activityType}...`}
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        rows={2}
                        className="flex-1"
                      />
                      <Button
                        onClick={handleAddActivity}
                        disabled={!newNote.trim() || addActivityMutation.isPending}
                        data-testid="button-add-activity"
                      >
                        Add
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  {/* Activity Timeline */}
                  <div className="space-y-4">
                    {activities?.length ? (
                      activities.map((activity) => (
                        <div key={activity.id} className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                            {activityTypeIcons[activity.type]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm">{activity.description}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {activity.createdBy && `${activity.createdBy} • `}
                              {formatDateTime(activity.createdAt)}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No activity yet
                      </p>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </AdminLayout>
  );
}
