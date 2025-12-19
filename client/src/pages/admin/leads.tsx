import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Mail,
  Phone,
  Calendar,
  Building,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminLayout } from "@/components/layout/admin-layout";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Lead } from "@shared/schema";

const stageOptions = [
  { value: "new", label: "New", color: "bg-blue-500" },
  { value: "contacted", label: "Contacted", color: "bg-yellow-500" },
  { value: "walkthrough_scheduled", label: "Walkthrough Scheduled", color: "bg-purple-500" },
  { value: "proposal_sent", label: "Proposal Sent", color: "bg-orange-500" },
  { value: "won", label: "Won", color: "bg-green-500" },
  { value: "lost", label: "Lost", color: "bg-gray-500" },
];

const inquiryTypeLabels: Record<string, string> = {
  broadcast: "Corporate Broadcast",
  studio_a: "Studio A",
  studio_b: "Studio B",
  not_sure: "Not Sure",
};

export default function AdminLeads() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const { data: leads, isLoading } = useQuery<Lead[]>({
    queryKey: ["/api/leads"],
  });

  const updateStageMutation = useMutation({
    mutationFn: async ({ id, stage }: { id: string; stage: string }) => {
      return apiRequest("PATCH", `/api/leads/${id}`, { stage });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/leads"] });
      toast({ title: "Lead updated successfully" });
    },
    onError: () => {
      toast({ title: "Failed to update lead", variant: "destructive" });
    },
  });

  const updateNotesMutation = useMutation({
    mutationFn: async ({ id, notes }: { id: string; notes: string }) => {
      return apiRequest("PATCH", `/api/leads/${id}`, { notes });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/leads"] });
      toast({ title: "Notes saved" });
    },
    onError: () => {
      toast({ title: "Failed to save notes", variant: "destructive" });
    },
  });

  const filteredLeads = leads?.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStage = stageFilter === "all" || lead.stage === stageFilter;
    return matchesSearch && matchesStage;
  });

  const formatDate = (date: Date | string | null) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getStageInfo = (stage: string) =>
    stageOptions.find((s) => s.value === stage) || stageOptions[0];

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
        </div>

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
            </div>
          </CardContent>
        </Card>

        {/* Leads Table */}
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
                    <TableHead>Name</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Stage</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.map((lead) => {
                    const stageInfo = getStageInfo(lead.stage);
                    return (
                      <TableRow
                        key={lead.id}
                        className="cursor-pointer"
                        onClick={() => setSelectedLead(lead)}
                        data-testid={`row-lead-${lead.id}`}
                      >
                        <TableCell>
                          <div>
                            <p className="font-medium">{lead.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {lead.email}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>{lead.company || "—"}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="font-normal">
                            {inquiryTypeLabels[lead.inquiryType]}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Select
                            value={lead.stage}
                            onValueChange={(value) => {
                              updateStageMutation.mutate({
                                id: lead.id,
                                stage: value,
                              });
                            }}
                          >
                            <SelectTrigger
                              className="w-44 h-8"
                              onClick={(e) => e.stopPropagation()}
                            >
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
                {searchQuery || stageFilter !== "all"
                  ? "No leads match your filters"
                  : "No leads yet"}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Lead Detail Dialog */}
      <Dialog open={!!selectedLead} onOpenChange={() => setSelectedLead(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Lead Details</DialogTitle>
          </DialogHeader>
          {selectedLead && (
            <div className="space-y-6">
              {/* Contact Info */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{selectedLead.name}</h3>
                  {selectedLead.company && (
                    <p className="text-muted-foreground flex items-center gap-2 mt-1">
                      <Building className="h-4 w-4" />
                      {selectedLead.company}
                    </p>
                  )}
                </div>
                <div className="space-y-2 text-sm">
                  <p className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <a
                      href={`mailto:${selectedLead.email}`}
                      className="text-primary hover:underline"
                    >
                      {selectedLead.email}
                    </a>
                  </p>
                  {selectedLead.phone && (
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <a
                        href={`tel:${selectedLead.phone}`}
                        className="hover:underline"
                      >
                        {selectedLead.phone}
                      </a>
                    </p>
                  )}
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    {formatDate(selectedLead.createdAt)}
                  </p>
                </div>
              </div>

              {/* Inquiry Details */}
              <div className="space-y-4 pt-4 border-t">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Inquiry Type</Label>
                    <p className="font-medium mt-1">
                      {inquiryTypeLabels[selectedLead.inquiryType]}
                    </p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Stage</Label>
                    <Select
                      value={selectedLead.stage}
                      onValueChange={(value) => {
                        updateStageMutation.mutate({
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
                              <div
                                className={`w-2 h-2 rounded-full ${stage.color}`}
                              />
                              {stage.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {selectedLead.desiredDates && (
                  <div>
                    <Label className="text-muted-foreground">Desired Dates</Label>
                    <p className="mt-1">{selectedLead.desiredDates}</p>
                  </div>
                )}

                {selectedLead.estimatedScale && (
                  <div>
                    <Label className="text-muted-foreground">Estimated Scale</Label>
                    <p className="mt-1">{selectedLead.estimatedScale}</p>
                  </div>
                )}

                {selectedLead.priorities && selectedLead.priorities.length > 0 && (
                  <div>
                    <Label className="text-muted-foreground">Priorities</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedLead.priorities.map((priority) => (
                        <Badge key={priority} variant="secondary">
                          {priority.replace(/_/g, " ")}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selectedLead.message && (
                  <div>
                    <Label className="text-muted-foreground">Message</Label>
                    <p className="mt-1 text-sm whitespace-pre-wrap">
                      {selectedLead.message}
                    </p>
                  </div>
                )}
              </div>

              {/* Notes */}
              <div className="space-y-2 pt-4 border-t">
                <Label htmlFor="notes">Internal Notes</Label>
                <Textarea
                  id="notes"
                  rows={4}
                  placeholder="Add notes about this lead..."
                  defaultValue={selectedLead.notes || ""}
                  onBlur={(e) => {
                    if (e.target.value !== selectedLead.notes) {
                      updateNotesMutation.mutate({
                        id: selectedLead.id,
                        notes: e.target.value,
                      });
                    }
                  }}
                />
              </div>

              {/* Source Info */}
              {(selectedLead.source ||
                selectedLead.utmSource ||
                selectedLead.referrer) && (
                <div className="space-y-2 pt-4 border-t text-sm text-muted-foreground">
                  <Label className="text-muted-foreground">Source Information</Label>
                  <div className="grid sm:grid-cols-3 gap-4 mt-2">
                    {selectedLead.source && (
                      <div>
                        <span className="text-xs uppercase">Source</span>
                        <p className="text-foreground">{selectedLead.source}</p>
                      </div>
                    )}
                    {selectedLead.utmSource && (
                      <div>
                        <span className="text-xs uppercase">UTM Source</span>
                        <p className="text-foreground">{selectedLead.utmSource}</p>
                      </div>
                    )}
                    {selectedLead.referrer && (
                      <div>
                        <span className="text-xs uppercase">Referrer</span>
                        <p className="text-foreground truncate">
                          {selectedLead.referrer}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
