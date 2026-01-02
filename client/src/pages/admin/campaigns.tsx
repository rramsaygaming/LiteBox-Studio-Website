import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { AdminLayout } from "@/components/layout/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Plus,
  Copy,
  ExternalLink,
  MousePointer,
  Users,
  Trash2,
  Link as LinkIcon,
  Check,
  Pencil,
  Sparkles,
  Loader2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import type { Campaign } from "@shared/schema";

const sourceOptions = [
  { value: "instagram", label: "Instagram" },
  { value: "facebook", label: "Facebook" },
  { value: "tiktok", label: "TikTok" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "youtube", label: "YouTube" },
  { value: "google", label: "Google" },
  { value: "email", label: "Email" },
  { value: "other", label: "Other" },
];

const campaignFormSchema = z.object({
  name: z.string().min(1, "Campaign name is required"),
  description: z.string().optional(),
  source: z.enum(["instagram", "facebook", "tiktok", "linkedin", "youtube", "google", "email", "other"]),
  medium: z.string().min(1, "Medium is required"),
  campaign: z.string().min(1, "Campaign tag is required"),
  content: z.string().optional(),
  term: z.string().optional(),
  targetUrl: z.string().url("Must be a valid URL"),
  active: z.boolean().default(true),
});

type CampaignFormValues = z.infer<typeof campaignFormSchema>;

function CampaignForm({ 
  onSubmit, 
  isLoading,
  defaultValues,
  mode = "create",
}: { 
  onSubmit: (values: CampaignFormValues) => void;
  isLoading: boolean;
  defaultValues?: Partial<CampaignFormValues>;
  mode?: "create" | "edit";
}) {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  
  const form = useForm<CampaignFormValues>({
    resolver: zodResolver(campaignFormSchema),
    defaultValues: {
      name: "",
      description: "",
      source: "instagram",
      medium: "social",
      campaign: "",
      content: "",
      term: "",
      targetUrl: "https://thelitebox.com/visit",
      active: true,
      ...defaultValues,
    },
  });

  const watchedValues = form.watch();
  
  const generatedUrl = (() => {
    try {
      const url = new URL(watchedValues.targetUrl || "https://thelitebox.com/visit");
      if (watchedValues.source) url.searchParams.set("utm_source", watchedValues.source);
      if (watchedValues.medium) url.searchParams.set("utm_medium", watchedValues.medium);
      if (watchedValues.campaign) url.searchParams.set("utm_campaign", watchedValues.campaign);
      if (watchedValues.content) url.searchParams.set("utm_content", watchedValues.content);
      if (watchedValues.term) url.searchParams.set("utm_term", watchedValues.term);
      return url.toString();
    } catch {
      return "";
    }
  })();

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    try {
      const response = await apiRequest("POST", "/api/campaigns/generate-content", {
        name: watchedValues.name,
        source: watchedValues.source,
        medium: watchedValues.medium,
        campaign: watchedValues.campaign,
      });
      const data = await response.json();
      
      if (data.description) {
        form.setValue("description", data.description);
      }
      if (data.tags) {
        form.setValue("term", data.tags);
      }
      toast({ title: "AI content generated successfully" });
    } catch (error) {
      toast({ title: "Failed to generate AI content", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Campaign Name</FormLabel>
              <FormControl>
                <Input placeholder="Q1 Instagram Promo" {...field} data-testid="input-campaign-name" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center justify-between gap-2">
                <FormLabel>Description (optional)</FormLabel>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleGenerateAI}
                  disabled={isGenerating}
                  data-testid="button-generate-ai"
                >
                  {isGenerating ? (
                    <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4 mr-1" />
                  )}
                  {isGenerating ? "Generating..." : "Generate with AI"}
                </Button>
              </div>
              <FormControl>
                <Textarea 
                  placeholder="Brief description of the campaign..." 
                  {...field} 
                  data-testid="input-campaign-description"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="source"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Source (utm_source)</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-campaign-source">
                      <SelectValue placeholder="Select source" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {sourceOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="medium"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Medium (utm_medium)</FormLabel>
                <FormControl>
                  <Input placeholder="social, email, cpc..." {...field} data-testid="input-campaign-medium" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="campaign"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Campaign Tag (utm_campaign)</FormLabel>
              <FormControl>
                <Input placeholder="spring_promo_2025" {...field} data-testid="input-campaign-tag" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Content (optional)</FormLabel>
                <FormControl>
                  <Input placeholder="banner_ad, text_link..." {...field} data-testid="input-campaign-content" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="term"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tags/Keywords (optional)</FormLabel>
                <FormControl>
                  <Input placeholder="events, production, culinary..." {...field} data-testid="input-campaign-term" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="targetUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Landing Page URL</FormLabel>
              <FormControl>
                <Input placeholder="https://thelitebox.com/visit" {...field} data-testid="input-campaign-url" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="active"
          render={({ field }) => (
            <FormItem className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <FormLabel>Active Campaign</FormLabel>
                <p className="text-sm text-muted-foreground">Enable link tracking for this campaign</p>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  data-testid="switch-campaign-active"
                />
              </FormControl>
            </FormItem>
          )}
        />

        {generatedUrl && (
          <div className="rounded-lg border p-3 bg-muted/50">
            <Label className="text-xs text-muted-foreground">Generated URL Preview</Label>
            <p className="text-xs font-mono break-all mt-1">{generatedUrl}</p>
          </div>
        )}

        <Button type="submit" className="w-full" disabled={isLoading} data-testid="button-save-campaign">
          {isLoading ? "Saving..." : mode === "edit" ? "Update Campaign" : "Save Campaign"}
        </Button>
      </form>
    </Form>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    toast({ title: "Copied to clipboard" });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleCopy}
      data-testid="button-copy-link"
    >
      {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
    </Button>
  );
}

export default function AdminCampaigns() {
  const { toast } = useToast();
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);

  const { data: campaigns, isLoading } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"],
  });

  const createMutation = useMutation({
    mutationFn: async (values: CampaignFormValues) => {
      return apiRequest("POST", "/api/campaigns", values);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      setCreateDialogOpen(false);
      toast({ title: "Campaign created successfully" });
    },
    onError: () => {
      toast({ title: "Failed to create campaign", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, values }: { id: string; values: CampaignFormValues }) => {
      return apiRequest("PATCH", `/api/campaigns/${id}`, values);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      setEditingCampaign(null);
      toast({ title: "Campaign updated successfully" });
    },
    onError: () => {
      toast({ title: "Failed to update campaign", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/campaigns/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      toast({ title: "Campaign deleted" });
    },
    onError: () => {
      toast({ title: "Failed to delete campaign", variant: "destructive" });
    },
  });

  const generateUtmUrl = (campaign: Campaign) => {
    try {
      const url = new URL(campaign.targetUrl);
      url.searchParams.set("utm_source", campaign.source);
      url.searchParams.set("utm_medium", campaign.medium);
      url.searchParams.set("utm_campaign", campaign.campaign);
      if (campaign.content) url.searchParams.set("utm_content", campaign.content);
      if (campaign.term) url.searchParams.set("utm_term", campaign.term);
      return url.toString();
    } catch {
      return campaign.targetUrl;
    }
  };

  const totalClicks = campaigns?.reduce((sum, c) => sum + (c.clicks || 0), 0) || 0;
  const totalLeads = campaigns?.reduce((sum, c) => sum + (c.leads || 0), 0) || 0;
  const activeCampaigns = campaigns?.filter(c => c.active).length || 0;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold">Campaigns</h1>
            <p className="text-muted-foreground">Track marketing campaigns with UTM links</p>
          </div>
          <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-create-campaign">
                <Plus className="h-4 w-4 mr-2" />
                Create Campaign
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create Campaign</DialogTitle>
              </DialogHeader>
              <CampaignForm
                onSubmit={(values) => createMutation.mutate(values)}
                isLoading={createMutation.isPending}
                mode="create"
              />
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card data-testid="card-active-campaigns">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
              <LinkIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeCampaigns}</div>
            </CardContent>
          </Card>
          <Card data-testid="card-total-clicks">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Clicks</CardTitle>
              <MousePointer className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalClicks}</div>
            </CardContent>
          </Card>
          <Card data-testid="card-attributed-leads">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Attributed Leads</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalLeads}</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-4 space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : !campaigns?.length ? (
              <div className="p-8 text-center">
                <LinkIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-medium mb-2">No campaigns yet</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Create your first campaign to start tracking marketing efforts
                </p>
                <Button onClick={() => setCreateDialogOpen(true)} data-testid="button-create-first-campaign">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Campaign
                </Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Campaign</TableHead>
                    <TableHead>Source / Medium</TableHead>
                    <TableHead className="text-center">Clicks</TableHead>
                    <TableHead className="text-center">Leads</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {campaigns.map((campaign) => (
                    <TableRow key={campaign.id} data-testid={`row-campaign-${campaign.id}`}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{campaign.name}</p>
                          <p className="text-xs text-muted-foreground font-mono">{campaign.campaign}</p>
                          {campaign.description && (
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{campaign.description}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{campaign.source}</Badge>
                          <span className="text-muted-foreground">/</span>
                          <span className="text-sm">{campaign.medium}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center font-medium">{campaign.clicks || 0}</TableCell>
                      <TableCell className="text-center font-medium">{campaign.leads || 0}</TableCell>
                      <TableCell>
                        <Badge variant={campaign.active ? "default" : "secondary"}>
                          {campaign.active ? "Active" : "Paused"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-1">
                          <CopyButton text={generateUtmUrl(campaign)} />
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setEditingCampaign(campaign)}
                            data-testid={`button-edit-campaign-${campaign.id}`}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            asChild
                          >
                            <a href={generateUtmUrl(campaign)} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              if (confirm("Delete this campaign?")) {
                                deleteMutation.mutate(campaign.id);
                              }
                            }}
                            data-testid={`button-delete-campaign-${campaign.id}`}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Dialog open={!!editingCampaign} onOpenChange={(open) => !open && setEditingCampaign(null)}>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Campaign</DialogTitle>
            </DialogHeader>
            {editingCampaign && (
              <CampaignForm
                onSubmit={(values) => updateMutation.mutate({ id: editingCampaign.id, values })}
                isLoading={updateMutation.isPending}
                mode="edit"
                defaultValues={{
                  name: editingCampaign.name,
                  description: editingCampaign.description || "",
                  source: editingCampaign.source as CampaignFormValues["source"],
                  medium: editingCampaign.medium,
                  campaign: editingCampaign.campaign,
                  content: editingCampaign.content || "",
                  term: editingCampaign.term || "",
                  targetUrl: editingCampaign.targetUrl,
                  active: editingCampaign.active ?? true,
                }}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
