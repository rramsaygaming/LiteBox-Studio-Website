import { useMutation, useQuery } from "@tanstack/react-query";
import { Mail, Phone, Building, GripVertical } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Lead } from "@shared/schema";

interface PipelineBoardProps {
  onSelectLead: (lead: Lead) => void;
}

const stageConfig = [
  { value: "new", label: "New", color: "bg-blue-500", bgColor: "bg-blue-50 dark:bg-blue-950/30" },
  { value: "contacted", label: "Contacted", color: "bg-yellow-500", bgColor: "bg-yellow-50 dark:bg-yellow-950/30" },
  { value: "walkthrough_scheduled", label: "Walkthrough", color: "bg-purple-500", bgColor: "bg-purple-50 dark:bg-purple-950/30" },
  { value: "proposal_sent", label: "Proposal Sent", color: "bg-orange-500", bgColor: "bg-orange-50 dark:bg-orange-950/30" },
  { value: "won", label: "Won", color: "bg-green-500", bgColor: "bg-green-50 dark:bg-green-950/30" },
  { value: "lost", label: "Lost", color: "bg-gray-500", bgColor: "bg-gray-50 dark:bg-gray-950/30" },
];

const scoreColors: Record<string, string> = {
  hot: "text-red-500 border-red-300 bg-red-50 dark:bg-red-950/30",
  warm: "text-orange-500 border-orange-300 bg-orange-50 dark:bg-orange-950/30",
  cold: "text-blue-500 border-blue-300 bg-blue-50 dark:bg-blue-950/30",
};

export function PipelineBoard({ onSelectLead }: PipelineBoardProps) {
  const { toast } = useToast();
  
  const { data: groupedLeads, isLoading } = useQuery<Record<string, Lead[]>>({
    queryKey: ["/api/leads/pipeline/grouped"],
  });

  const updateLeadMutation = useMutation({
    mutationFn: async ({ id, stage, boardOrder }: { id: string; stage: string; boardOrder?: number }) => {
      return apiRequest("PATCH", `/api/leads/${id}`, { stage, boardOrder });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/leads/pipeline/grouped"] });
      queryClient.invalidateQueries({ queryKey: ["/api/leads"] });
    },
    onError: () => {
      toast({ title: "Failed to move lead", variant: "destructive" });
    },
  });

  const handleDragStart = (e: React.DragEvent, lead: Lead) => {
    e.dataTransfer.setData("leadId", lead.id);
    e.dataTransfer.setData("sourceStage", lead.stage);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStage: string) => {
    e.preventDefault();
    const leadId = e.dataTransfer.getData("leadId");
    const sourceStage = e.dataTransfer.getData("sourceStage");
    
    if (sourceStage !== targetStage) {
      const targetLeads = groupedLeads?.[targetStage] || [];
      const newBoardOrder = targetLeads.length > 0 
        ? Math.max(...targetLeads.map(l => l.boardOrder || 0)) + 1 
        : 0;
      updateLeadMutation.mutate({ id: leadId, stage: targetStage, boardOrder: newBoardOrder });
      toast({ title: `Lead moved to ${stageConfig.find(s => s.value === targetStage)?.label}` });
    }
  };

  if (isLoading) {
    return (
      <div className="flex gap-4 overflow-x-auto pb-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="flex-shrink-0 w-72">
            <Skeleton className="h-8 w-full mb-4" />
            <div className="space-y-3">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <ScrollArea className="w-full">
      <div className="flex gap-4 pb-4 min-w-max">
        {stageConfig.map((stage) => {
          const leads = groupedLeads?.[stage.value] || [];
          return (
            <div
              key={stage.value}
              className={`flex-shrink-0 w-72 rounded-lg p-3 ${stage.bgColor}`}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, stage.value)}
              data-testid={`column-${stage.value}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                  <h3 className="font-medium text-sm">{stage.label}</h3>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {leads.length}
                </Badge>
              </div>
              
              <div className="space-y-2">
                {leads.map((lead) => (
                  <Card
                    key={lead.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, lead)}
                    onClick={() => onSelectLead(lead)}
                    className="cursor-pointer hover-elevate"
                    data-testid={`card-lead-${lead.id}`}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-sm truncate">{lead.name}</p>
                          {lead.company && (
                            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1 truncate">
                              <Building className="h-3 w-3 flex-shrink-0" />
                              {lead.company}
                            </p>
                          )}
                        </div>
                        <GripVertical className="h-4 w-4 text-muted-foreground flex-shrink-0 cursor-grab" />
                      </div>
                      
                      <div className="flex items-center gap-2 mt-3">
                        {lead.score && (
                          <Badge
                            variant="outline"
                            className={`text-xs ${scoreColors[lead.score] || ""}`}
                          >
                            {lead.score}
                          </Badge>
                        )}
                        <div className="flex-1" />
                        {lead.email && (
                          <Mail className="h-3 w-3 text-muted-foreground" />
                        )}
                        {lead.phone && (
                          <Phone className="h-3 w-3 text-muted-foreground" />
                        )}
                      </div>
                      
                      {lead.nextAction && (
                        <div className="mt-2 pt-2 border-t">
                          <p className="text-xs text-muted-foreground truncate">
                            Next: {lead.nextAction}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
                
                {leads.length === 0 && (
                  <div className="py-8 text-center text-sm text-muted-foreground">
                    No leads
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
