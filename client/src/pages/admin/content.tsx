import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Edit, Trash2, Eye, EyeOff, Star, Upload, Image, FileText, ExternalLink, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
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
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminLayout } from "@/components/layout/admin-layout";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { ObjectUploader } from "@/components/ObjectUploader";
import { ImagePicker } from "@/components/image-picker";
import type { CaseStudy, Testimonial, Faq, Page, Media, PageTemplate, PageContent, BlockType, PageTemplateBlock } from "@shared/schema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const categoryLabels: Record<string, string> = {
  broadcast: "Broadcast",
  content: "Content",
  culinary: "Culinary",
};

export default function AdminContent() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("pages");

  // Pages (CMS)
  const { data: pages, isLoading: loadingPages } = useQuery<Page[]>({
    queryKey: ["/api/pages"],
  });

  // Page Templates
  const { data: templates, isLoading: loadingTemplates } = useQuery<PageTemplate[]>({
    queryKey: ["/api/templates"],
  });

  // Media Library
  const { data: mediaItems, isLoading: loadingMedia } = useQuery<Media[]>({
    queryKey: ["/api/media"],
  });

  // Case Studies
  const { data: caseStudies, isLoading: loadingCaseStudies } = useQuery<CaseStudy[]>({
    queryKey: ["/api/case-studies"],
  });

  // Testimonials
  const { data: testimonials, isLoading: loadingTestimonials } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  // FAQs
  const { data: faqs, isLoading: loadingFaqs } = useQuery<Faq[]>({
    queryKey: ["/api/faqs"],
  });

  // Case Study Dialog State
  const [caseStudyDialog, setCaseStudyDialog] = useState<{
    open: boolean;
    data: Partial<CaseStudy> | null;
  }>({ open: false, data: null });

  // Testimonial Dialog State
  const [testimonialDialog, setTestimonialDialog] = useState<{
    open: boolean;
    data: Partial<Testimonial> | null;
  }>({ open: false, data: null });

  // FAQ Dialog State
  const [faqDialog, setFaqDialog] = useState<{
    open: boolean;
    data: Partial<Faq> | null;
  }>({ open: false, data: null });

  // Page Dialog State
  const [pageDialog, setPageDialog] = useState<{
    open: boolean;
    data: Partial<Page> | null;
    contentBlocks: Record<string, any>;
  }>({ open: false, data: null, contentBlocks: {} });
  
  // Get selected template for page dialog
  const selectedTemplate = templates?.find(t => t.key === pageDialog.data?.templateKey);

  // Media Dialog State (for viewing/editing media)
  const [mediaDialog, setMediaDialog] = useState<{
    open: boolean;
    data: Partial<Media> | null;
  }>({ open: false, data: null });

  // Mutations
  const caseStudyMutation = useMutation({
    mutationFn: async (data: Partial<CaseStudy>) => {
      if (data.id) {
        return apiRequest("PATCH", `/api/case-studies/${data.id}`, data);
      }
      return apiRequest("POST", "/api/case-studies", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/case-studies"] });
      setCaseStudyDialog({ open: false, data: null });
      toast({ title: "Case study saved" });
    },
    onError: () => {
      toast({ title: "Failed to save case study", variant: "destructive" });
    },
  });

  const testimonialMutation = useMutation({
    mutationFn: async (data: Partial<Testimonial>) => {
      if (data.id) {
        return apiRequest("PATCH", `/api/testimonials/${data.id}`, data);
      }
      return apiRequest("POST", "/api/testimonials", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/testimonials"] });
      setTestimonialDialog({ open: false, data: null });
      toast({ title: "Testimonial saved" });
    },
    onError: () => {
      toast({ title: "Failed to save testimonial", variant: "destructive" });
    },
  });

  const faqMutation = useMutation({
    mutationFn: async (data: Partial<Faq>) => {
      if (data.id) {
        return apiRequest("PATCH", `/api/faqs/${data.id}`, data);
      }
      return apiRequest("POST", "/api/faqs", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/faqs"] });
      setFaqDialog({ open: false, data: null });
      toast({ title: "FAQ saved" });
    },
    onError: () => {
      toast({ title: "Failed to save FAQ", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async ({ type, id }: { type: string; id: string }) => {
      return apiRequest("DELETE", `/api/${type}/${id}`);
    },
    onSuccess: (_, { type }) => {
      queryClient.invalidateQueries({ queryKey: [`/api/${type}`] });
      toast({ title: "Item deleted" });
    },
    onError: () => {
      toast({ title: "Failed to delete item", variant: "destructive" });
    },
  });

  // Page mutation
  const pageMutation = useMutation({
    mutationFn: async (data: Partial<Page>) => {
      if (data.id) {
        return apiRequest("PATCH", `/api/pages/${data.id}`, data);
      }
      return apiRequest("POST", "/api/pages", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pages"] });
      setPageDialog({ open: false, data: null, contentBlocks: {} });
      toast({ title: "Page saved" });
    },
    onError: () => {
      toast({ title: "Failed to save page", variant: "destructive" });
    },
  });

  // Media mutation
  const mediaMutation = useMutation({
    mutationFn: async (data: Partial<Media>) => {
      return apiRequest("POST", "/api/media", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/media"] });
      toast({ title: "Media uploaded" });
    },
    onError: () => {
      toast({ title: "Failed to save media", variant: "destructive" });
    },
  });

  // Helper to get presigned URL for upload
  const getUploadParams = async (file: any) => {
    const response = await apiRequest("POST", "/api/object-storage/upload-url", {
      fileName: file.name,
      contentType: file.type || "application/octet-stream",
    });
    const data = await response.json();
    return {
      method: "PUT" as const,
      url: data.url as string,
      headers: { "Content-Type": file.type || "application/octet-stream" },
    };
  };

  // Handle upload complete - save to media library
  const handleUploadComplete = async (result: any) => {
    const successFiles = result.successful || [];
    for (const file of successFiles) {
      await mediaMutation.mutateAsync({
        filename: file.name,
        originalName: file.name,
        mimeType: file.type,
        size: file.size,
        objectPath: `public/${file.name}`,
      });
    }
    queryClient.invalidateQueries({ queryKey: ["/api/media"] });
  };

  // Copy URL to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "URL copied to clipboard" });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-page-title">
            Content Management
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage case studies, testimonials, and FAQs
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="pages" data-testid="tab-pages">
              <FileText className="h-4 w-4 mr-2" />
              Pages
            </TabsTrigger>
            <TabsTrigger value="media" data-testid="tab-media">
              <Image className="h-4 w-4 mr-2" />
              Media
            </TabsTrigger>
            <TabsTrigger value="case-studies" data-testid="tab-case-studies">
              Case Studies
            </TabsTrigger>
            <TabsTrigger value="testimonials" data-testid="tab-testimonials">
              Testimonials
            </TabsTrigger>
            <TabsTrigger value="faqs" data-testid="tab-faqs">
              FAQs
            </TabsTrigger>
          </TabsList>

          {/* Pages (CMS) */}
          <TabsContent value="pages" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle>Website Pages</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Manage page content, hero images, and navigation visibility
                  </p>
                </div>
                <Button
                  onClick={() =>
                    setPageDialog({
                      open: true,
                      data: { published: true, showInHeader: false, showInFooter: false, navOrder: 0 },
                      contentBlocks: {},
                    })
                  }
                  data-testid="button-add-page"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Page
                </Button>
              </CardHeader>
              <CardContent>
                {loadingPages ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-16 w-full" />
                    ))}
                  </div>
                ) : pages?.length ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Page</TableHead>
                        <TableHead>Slug</TableHead>
                        <TableHead>Template</TableHead>
                        <TableHead>Navigation</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-24"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pages.map((page) => (
                        <TableRow key={page.id} data-testid={`row-page-${page.id}`}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{page.title}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <code className="text-xs bg-muted px-2 py-1 rounded">/{page.slug}</code>
                          </TableCell>
                          <TableCell>
                            {page.templateKey ? (
                              <Badge variant="outline">{templates?.find(t => t.key === page.templateKey)?.name || page.templateKey}</Badge>
                            ) : (
                              <span className="text-muted-foreground text-sm">None</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              {page.showInHeader && <Badge variant="secondary">Header</Badge>}
                              {page.showInFooter && <Badge variant="secondary">Footer</Badge>}
                              {!page.showInHeader && !page.showInFooter && (
                                <span className="text-muted-foreground text-sm">Hidden</span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            {page.published ? (
                              <Badge>Published</Badge>
                            ) : (
                              <Badge variant="outline">Draft</Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setPageDialog({ 
                                  open: true, 
                                  data: page,
                                  contentBlocks: (page.content as PageContent)?.blocks || {}
                                })}
                                data-testid={`button-edit-page-${page.id}`}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  deleteMutation.mutate({
                                    type: "pages",
                                    id: page.id,
                                  })
                                }
                                data-testid={`button-delete-page-${page.id}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <p className="text-center py-8 text-muted-foreground">
                    No pages yet. Add your first page to get started.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Media Library */}
          <TabsContent value="media" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle>Media Library</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Upload and manage images for your website
                  </p>
                </div>
                <ObjectUploader
                  maxNumberOfFiles={10}
                  maxFileSize={10485760}
                  onGetUploadParameters={getUploadParams}
                  onComplete={handleUploadComplete}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Images
                </ObjectUploader>
              </CardHeader>
              <CardContent>
                {loadingMedia ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <Skeleton key={i} className="aspect-square w-full" />
                    ))}
                  </div>
                ) : mediaItems?.length ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {mediaItems.map((item) => (
                      <div
                        key={item.id}
                        className="group relative aspect-square bg-muted rounded-md overflow-hidden border"
                        data-testid={`media-item-${item.id}`}
                      >
                        {item.mimeType.startsWith("image/") ? (
                          <img
                            src={`https://storage.googleapis.com/${process.env.DEFAULT_OBJECT_STORAGE_BUCKET_ID || 'bucket'}/${item.objectPath}`}
                            alt={item.altText || item.originalName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <FileText className="h-8 w-8 text-muted-foreground" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <Button
                            size="icon"
                            variant="secondary"
                            onClick={() => copyToClipboard(item.objectPath)}
                            data-testid={`button-copy-url-${item.id}`}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="destructive"
                            onClick={() =>
                              deleteMutation.mutate({
                                type: "media",
                                id: item.id,
                              })
                            }
                            data-testid={`button-delete-media-${item.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-1">
                          <p className="text-xs text-white truncate">{item.originalName}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Image className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground mb-4">
                      No images uploaded yet
                    </p>
                    <ObjectUploader
                      maxNumberOfFiles={10}
                      maxFileSize={10485760}
                      onGetUploadParameters={getUploadParams}
                      onComplete={handleUploadComplete}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Your First Image
                    </ObjectUploader>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Case Studies */}
          <TabsContent value="case-studies" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <CardTitle>Case Studies</CardTitle>
                <Button
                  onClick={() =>
                    setCaseStudyDialog({
                      open: true,
                      data: { published: false, featured: false },
                    })
                  }
                  data-testid="button-add-case-study"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Case Study
                </Button>
              </CardHeader>
              <CardContent>
                {loadingCaseStudies ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-16 w-full" />
                    ))}
                  </div>
                ) : caseStudies?.length ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Client</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-24"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {caseStudies.map((study) => (
                        <TableRow key={study.id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {study.featured && (
                                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                              )}
                              <span className="font-medium">{study.title}</span>
                            </div>
                          </TableCell>
                          <TableCell>{study.client}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">
                              {categoryLabels[study.category]}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {study.published ? (
                              <Badge>Published</Badge>
                            ) : (
                              <Badge variant="outline">Draft</Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  setCaseStudyDialog({ open: true, data: study })
                                }
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  deleteMutation.mutate({
                                    type: "case-studies",
                                    id: study.id,
                                  })
                                }
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <p className="text-center py-8 text-muted-foreground">
                    No case studies yet
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Testimonials */}
          <TabsContent value="testimonials" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <CardTitle>Testimonials</CardTitle>
                <Button
                  onClick={() =>
                    setTestimonialDialog({
                      open: true,
                      data: { published: true, featured: false },
                    })
                  }
                  data-testid="button-add-testimonial"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Testimonial
                </Button>
              </CardHeader>
              <CardContent>
                {loadingTestimonials ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-16 w-full" />
                    ))}
                  </div>
                ) : testimonials?.length ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>Quote</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-24"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {testimonials.map((testimonial) => (
                        <TableRow key={testimonial.id}>
                          <TableCell className="font-medium">
                            {testimonial.name}
                          </TableCell>
                          <TableCell>{testimonial.company || "—"}</TableCell>
                          <TableCell className="max-w-xs truncate">
                            {testimonial.quote}
                          </TableCell>
                          <TableCell>
                            {testimonial.published ? (
                              <Badge>Published</Badge>
                            ) : (
                              <Badge variant="outline">Hidden</Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  setTestimonialDialog({
                                    open: true,
                                    data: testimonial,
                                  })
                                }
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  deleteMutation.mutate({
                                    type: "testimonials",
                                    id: testimonial.id,
                                  })
                                }
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <p className="text-center py-8 text-muted-foreground">
                    No testimonials yet
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* FAQs */}
          <TabsContent value="faqs" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <CardTitle>FAQs</CardTitle>
                <Button
                  onClick={() =>
                    setFaqDialog({
                      open: true,
                      data: { published: true, order: 0 },
                    })
                  }
                  data-testid="button-add-faq"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add FAQ
                </Button>
              </CardHeader>
              <CardContent>
                {loadingFaqs ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-16 w-full" />
                    ))}
                  </div>
                ) : faqs?.length ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Question</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-24"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {faqs.map((faq) => (
                        <TableRow key={faq.id}>
                          <TableCell className="font-medium max-w-md truncate">
                            {faq.question}
                          </TableCell>
                          <TableCell>{faq.category || "—"}</TableCell>
                          <TableCell>
                            {faq.published ? (
                              <Badge>Published</Badge>
                            ) : (
                              <Badge variant="outline">Hidden</Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  setFaqDialog({ open: true, data: faq })
                                }
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  deleteMutation.mutate({
                                    type: "faqs",
                                    id: faq.id,
                                  })
                                }
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <p className="text-center py-8 text-muted-foreground">
                    No FAQs yet
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Case Study Dialog */}
      <Dialog
        open={caseStudyDialog.open}
        onOpenChange={(open) =>
          setCaseStudyDialog({ open, data: open ? caseStudyDialog.data : null })
        }
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {caseStudyDialog.data?.id ? "Edit" : "Add"} Case Study
            </DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              caseStudyMutation.mutate({
                ...caseStudyDialog.data,
                title: formData.get("title") as string,
                client: formData.get("client") as string,
                category: formData.get("category") as any,
                description: formData.get("description") as string,
              });
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                defaultValue={caseStudyDialog.data?.title}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="client">Client</Label>
              <Input
                id="client"
                name="client"
                defaultValue={caseStudyDialog.data?.client}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select
                name="category"
                defaultValue={caseStudyDialog.data?.category || "broadcast"}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="broadcast">Broadcast</SelectItem>
                  <SelectItem value="content">Content</SelectItem>
                  <SelectItem value="culinary">Culinary</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                rows={4}
                defaultValue={caseStudyDialog.data?.description}
                required
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Switch
                  id="published"
                  checked={caseStudyDialog.data?.published ?? false}
                  onCheckedChange={(checked) =>
                    setCaseStudyDialog({
                      ...caseStudyDialog,
                      data: { ...caseStudyDialog.data, published: checked },
                    })
                  }
                />
                <Label htmlFor="published">Published</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  id="featured"
                  checked={caseStudyDialog.data?.featured ?? false}
                  onCheckedChange={(checked) =>
                    setCaseStudyDialog({
                      ...caseStudyDialog,
                      data: { ...caseStudyDialog.data, featured: checked },
                    })
                  }
                />
                <Label htmlFor="featured">Featured</Label>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" disabled={caseStudyMutation.isPending}>
                {caseStudyMutation.isPending ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Testimonial Dialog */}
      <Dialog
        open={testimonialDialog.open}
        onOpenChange={(open) =>
          setTestimonialDialog({
            open,
            data: open ? testimonialDialog.data : null,
          })
        }
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {testimonialDialog.data?.id ? "Edit" : "Add"} Testimonial
            </DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              testimonialMutation.mutate({
                ...testimonialDialog.data,
                name: formData.get("name") as string,
                company: formData.get("company") as string,
                title: formData.get("title") as string,
                quote: formData.get("quote") as string,
              });
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={testimonialDialog.data?.name}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  name="company"
                  defaultValue={testimonialDialog.data?.company || ""}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                defaultValue={testimonialDialog.data?.title || ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quote">Quote</Label>
              <Textarea
                id="quote"
                name="quote"
                rows={4}
                defaultValue={testimonialDialog.data?.quote}
                required
              />
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="testimonialPublished"
                checked={testimonialDialog.data?.published ?? false}
                onCheckedChange={(checked) =>
                  setTestimonialDialog({
                    ...testimonialDialog,
                    data: { ...testimonialDialog.data, published: checked },
                  })
                }
              />
              <Label htmlFor="testimonialPublished">Published</Label>
            </div>
            <DialogFooter>
              <Button type="submit" disabled={testimonialMutation.isPending}>
                {testimonialMutation.isPending ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* FAQ Dialog */}
      <Dialog
        open={faqDialog.open}
        onOpenChange={(open) =>
          setFaqDialog({ open, data: open ? faqDialog.data : null })
        }
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {faqDialog.data?.id ? "Edit" : "Add"} FAQ
            </DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              faqMutation.mutate({
                ...faqDialog.data,
                question: formData.get("question") as string,
                answer: formData.get("answer") as string,
                category: formData.get("category") as string,
              });
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="question">Question</Label>
              <Input
                id="question"
                name="question"
                defaultValue={faqDialog.data?.question}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="answer">Answer</Label>
              <Textarea
                id="answer"
                name="answer"
                rows={4}
                defaultValue={faqDialog.data?.answer}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                name="category"
                defaultValue={faqDialog.data?.category || ""}
                placeholder="e.g., General, Pricing, Technical"
              />
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="faqPublished"
                checked={faqDialog.data?.published ?? false}
                onCheckedChange={(checked) =>
                  setFaqDialog({
                    ...faqDialog,
                    data: { ...faqDialog.data, published: checked },
                  })
                }
              />
              <Label htmlFor="faqPublished">Published</Label>
            </div>
            <DialogFooter>
              <Button type="submit" disabled={faqMutation.isPending}>
                {faqMutation.isPending ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Page Dialog - Enhanced with Template & Block Editing */}
      <Dialog
        open={pageDialog.open}
        onOpenChange={(open) =>
          setPageDialog({ open, data: open ? pageDialog.data : null, contentBlocks: open ? pageDialog.contentBlocks : {} })
        }
      >
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {pageDialog.data?.id ? "Edit" : "Add"} Page
            </DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              pageMutation.mutate({
                ...pageDialog.data,
                slug: formData.get("slug") as string,
                title: formData.get("title") as string,
                description: formData.get("description") as string,
                seoTitle: formData.get("seoTitle") as string,
                seoDescription: formData.get("seoDescription") as string,
                navOrder: parseInt(formData.get("navOrder") as string) || 0,
                content: { blocks: pageDialog.contentBlocks } as PageContent,
              });
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pageTitle">Page Title</Label>
                <Input
                  id="pageTitle"
                  name="title"
                  defaultValue={pageDialog.data?.title}
                  required
                  data-testid="input-page-title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pageSlug">URL Slug</Label>
                <Input
                  id="pageSlug"
                  name="slug"
                  defaultValue={pageDialog.data?.slug}
                  placeholder="e.g., about-us"
                  required
                  data-testid="input-page-slug"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="pageDescription">Description</Label>
              <Textarea
                id="pageDescription"
                name="description"
                rows={2}
                defaultValue={pageDialog.data?.description || ""}
                data-testid="input-page-description"
              />
            </div>

            {/* Template Selection */}
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium mb-3">Page Template</h4>
              {loadingTemplates ? (
                <Skeleton className="h-9 w-full" />
              ) : (
                <Select
                  value={pageDialog.data?.templateKey || ""}
                  onValueChange={(value) =>
                    setPageDialog({
                      ...pageDialog,
                      data: { ...pageDialog.data, templateKey: value },
                    })
                  }
                >
                  <SelectTrigger data-testid="select-template">
                    <SelectValue placeholder="Select a template" />
                  </SelectTrigger>
                  <SelectContent>
                    {templates?.map((template) => (
                      <SelectItem key={template.key} value={template.key}>
                        {template.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              {selectedTemplate?.description && (
                <p className="text-xs text-muted-foreground mt-1">{selectedTemplate.description}</p>
              )}
            </div>

            {/* Content Blocks Editor */}
            {loadingTemplates && pageDialog.data?.templateKey && (
              <div className="border-t pt-4">
                <h4 className="text-sm font-medium mb-3">Page Content</h4>
                <div className="space-y-3">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </div>
            )}
            {!loadingTemplates && pageDialog.data?.templateKey && !selectedTemplate && (
              <div className="border-t pt-4">
                <p className="text-sm text-muted-foreground">
                  Template "{pageDialog.data.templateKey}" not found. Please select a different template.
                </p>
              </div>
            )}
            {selectedTemplate && (
              <div className="border-t pt-4">
                <h4 className="text-sm font-medium mb-3">Page Content</h4>
                <Accordion type="multiple" className="w-full">
                  {(selectedTemplate.blocks as PageTemplateBlock[])?.map((block) => (
                    <AccordionItem key={block.key} value={block.key}>
                      <AccordionTrigger className="text-sm">
                        {block.label}
                        {block.required && <Badge variant="secondary" className="ml-2">Required</Badge>}
                      </AccordionTrigger>
                      <AccordionContent>
                        <BlockEditor
                          blockType={block.type}
                          blockKey={block.key}
                          value={pageDialog.contentBlocks[block.key] || {}}
                          onChange={(value) =>
                            setPageDialog({
                              ...pageDialog,
                              contentBlocks: {
                                ...pageDialog.contentBlocks,
                                [block.key]: value,
                              },
                            })
                          }
                        />
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            )}

            <div className="border-t pt-4">
              <h4 className="text-sm font-medium mb-3">Navigation</h4>
              <div className="grid grid-cols-3 gap-4 items-end">
                <div className="flex items-center gap-2">
                  <Switch
                    id="showInHeader"
                    checked={pageDialog.data?.showInHeader || false}
                    onCheckedChange={(checked) =>
                      setPageDialog({
                        ...pageDialog,
                        data: { ...pageDialog.data, showInHeader: checked },
                      })
                    }
                  />
                  <Label htmlFor="showInHeader">Show in Header</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    id="showInFooter"
                    checked={pageDialog.data?.showInFooter || false}
                    onCheckedChange={(checked) =>
                      setPageDialog({
                        ...pageDialog,
                        data: { ...pageDialog.data, showInFooter: checked },
                      })
                    }
                  />
                  <Label htmlFor="showInFooter">Show in Footer</Label>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="navOrder">Nav Order</Label>
                  <Input
                    id="navOrder"
                    name="navOrder"
                    type="number"
                    defaultValue={pageDialog.data?.navOrder || 0}
                    data-testid="input-nav-order"
                  />
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="text-sm font-medium mb-3">SEO Settings</h4>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="seoTitle">SEO Title</Label>
                  <Input
                    id="seoTitle"
                    name="seoTitle"
                    defaultValue={pageDialog.data?.seoTitle || ""}
                    placeholder="Leave blank to use page title"
                    data-testid="input-seo-title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="seoDescription">SEO Description</Label>
                  <Textarea
                    id="seoDescription"
                    name="seoDescription"
                    rows={2}
                    defaultValue={pageDialog.data?.seoDescription || ""}
                    placeholder="Meta description for search engines"
                    data-testid="input-seo-description"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 border-t pt-4">
              <Switch
                id="pagePublished"
                checked={pageDialog.data?.published ?? true}
                onCheckedChange={(checked) =>
                  setPageDialog({
                    ...pageDialog,
                    data: { ...pageDialog.data, published: checked },
                  })
                }
              />
              <Label htmlFor="pagePublished">Published</Label>
            </div>
            
            <DialogFooter>
              <Button type="submit" disabled={pageMutation.isPending} data-testid="button-save-page">
                {pageMutation.isPending ? "Saving..." : "Save Page"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}

// Block Editor Component - renders different editors based on block type
function BlockEditor({ 
  blockType, 
  blockKey, 
  value, 
  onChange 
}: { 
  blockType: BlockType; 
  blockKey: string;
  value: any; 
  onChange: (value: any) => void;
}) {
  switch (blockType) {
    case "hero":
      return (
        <div className="space-y-3">
          <ImagePicker
            label="Hero Image"
            value={value.image || ""}
            onChange={(img) => onChange({ ...value, image: img })}
            placeholder="Select or upload a hero image"
          />
          <div className="space-y-2">
            <Label>Headline</Label>
            <Input
              value={value.headline || ""}
              onChange={(e) => onChange({ ...value, headline: e.target.value })}
              data-testid={`input-${blockKey}-headline`}
            />
          </div>
          <div className="space-y-2">
            <Label>Subheadline</Label>
            <Textarea
              value={value.subheadline || ""}
              onChange={(e) => onChange({ ...value, subheadline: e.target.value })}
              rows={2}
              data-testid={`input-${blockKey}-subheadline`}
            />
          </div>
        </div>
      );

    case "header":
      return (
        <div className="space-y-3">
          <div className="space-y-2">
            <Label>Headline</Label>
            <Input
              value={value.headline || ""}
              onChange={(e) => onChange({ ...value, headline: e.target.value })}
              data-testid={`input-${blockKey}-headline`}
            />
          </div>
          <div className="space-y-2">
            <Label>Subheadline</Label>
            <Textarea
              value={value.subheadline || ""}
              onChange={(e) => onChange({ ...value, subheadline: e.target.value })}
              rows={2}
              data-testid={`input-${blockKey}-subheadline`}
            />
          </div>
        </div>
      );

    case "heroImage":
      return (
        <div className="space-y-3">
          <ImagePicker
            label="Image"
            value={value.image || ""}
            onChange={(img) => onChange({ ...value, image: img })}
            placeholder="Select or upload an image"
          />
          <div className="space-y-2">
            <Label>Alt Text</Label>
            <Input
              value={value.alt || ""}
              onChange={(e) => onChange({ ...value, alt: e.target.value })}
              data-testid={`input-${blockKey}-alt`}
            />
          </div>
        </div>
      );

    case "text":
      return (
        <div className="space-y-3">
          <div className="space-y-2">
            <Label>Paragraphs (one per line)</Label>
            <Textarea
              value={(value.paragraphs || []).join("\n\n")}
              onChange={(e) => onChange({ ...value, paragraphs: e.target.value.split("\n\n").filter(Boolean) })}
              rows={6}
              data-testid={`input-${blockKey}-paragraphs`}
            />
          </div>
        </div>
      );

    case "twoColumn":
      return (
        <div className="space-y-4">
          {(value.items || [{}, {}]).map((item: any, index: number) => (
            <div key={index} className="p-3 border rounded-md space-y-3">
              <h5 className="text-sm font-medium">Item {index + 1}</h5>
              <div className="space-y-2">
                <Label>Title</Label>
                <Input
                  value={item.title || ""}
                  onChange={(e) => {
                    const items = [...(value.items || [{}, {}])];
                    items[index] = { ...items[index], title: e.target.value };
                    onChange({ ...value, items });
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={item.description || ""}
                  onChange={(e) => {
                    const items = [...(value.items || [{}, {}])];
                    items[index] = { ...items[index], description: e.target.value };
                    onChange({ ...value, items });
                  }}
                  rows={2}
                />
              </div>
              <ImagePicker
                label="Image"
                value={item.image || ""}
                onChange={(img) => {
                  const items = [...(value.items || [{}, {}])];
                  items[index] = { ...items[index], image: img };
                  onChange({ ...value, items });
                }}
              />
              <div className="space-y-2">
                <Label>Features (one per line)</Label>
                <Textarea
                  value={(item.features || []).join("\n")}
                  onChange={(e) => {
                    const items = [...(value.items || [{}, {}])];
                    items[index] = { ...items[index], features: e.target.value.split("\n").filter(Boolean) };
                    onChange({ ...value, items });
                  }}
                  rows={4}
                />
              </div>
            </div>
          ))}
        </div>
      );

    case "servicePillars":
      return (
        <div className="space-y-4">
          {(value.items || [{}, {}, {}]).map((item: any, index: number) => (
            <div key={index} className="p-3 border rounded-md space-y-3">
              <h5 className="text-sm font-medium">Service {index + 1}</h5>
              <div className="space-y-2">
                <Label>Title</Label>
                <Input
                  value={item.title || ""}
                  onChange={(e) => {
                    const items = [...(value.items || [{}, {}, {}])];
                    items[index] = { ...items[index], title: e.target.value };
                    onChange({ ...value, items });
                  }}
                />
              </div>
              <ImagePicker
                label="Service Image"
                value={item.image || ""}
                onChange={(img) => {
                  const items = [...(value.items || [{}, {}, {}])];
                  items[index] = { ...items[index], image: img };
                  onChange({ ...value, items });
                }}
              />
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={item.description || ""}
                  onChange={(e) => {
                    const items = [...(value.items || [{}, {}, {}])];
                    items[index] = { ...items[index], description: e.target.value };
                    onChange({ ...value, items });
                  }}
                  rows={2}
                />
              </div>
              <div className="space-y-2">
                <Label>Features (one per line)</Label>
                <Textarea
                  value={(item.features || []).join("\n")}
                  onChange={(e) => {
                    const items = [...(value.items || [{}, {}, {}])];
                    items[index] = { ...items[index], features: e.target.value.split("\n").filter(Boolean) };
                    onChange({ ...value, items });
                  }}
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Link Text</Label>
                  <Input
                    value={item.linkText || ""}
                    onChange={(e) => {
                      const items = [...(value.items || [{}, {}, {}])];
                      items[index] = { ...items[index], linkText: e.target.value };
                      onChange({ ...value, items });
                    }}
                    placeholder="e.g., Learn more"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Link URL</Label>
                  <Input
                    value={item.linkUrl || ""}
                    onChange={(e) => {
                      const items = [...(value.items || [{}, {}, {}])];
                      items[index] = { ...items[index], linkUrl: e.target.value };
                      onChange({ ...value, items });
                    }}
                    placeholder="e.g., /events"
                  />
                </div>
              </div>
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              const items = [...(value.items || [])];
              items.push({});
              onChange({ ...value, items });
            }}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Service
          </Button>
        </div>
      );

    case "featureGrid":
      return (
        <div className="space-y-3">
          <div className="space-y-2">
            <Label>Section Title (optional)</Label>
            <Input
              value={value.title || ""}
              onChange={(e) => onChange({ ...value, title: e.target.value })}
              data-testid={`input-${blockKey}-title`}
            />
          </div>
          <div className="space-y-2">
            <Label>Features (one per line)</Label>
            <Textarea
              value={(value.features || []).join("\n")}
              onChange={(e) => onChange({ ...value, features: e.target.value.split("\n").filter(Boolean) })}
              rows={8}
              data-testid={`input-${blockKey}-features`}
            />
          </div>
          <div className="space-y-2">
            <Label>Columns</Label>
            <Select
              value={String(value.columns || 3)}
              onValueChange={(v) => onChange({ ...value, columns: parseInt(v) })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2">2 Columns</SelectItem>
                <SelectItem value="3">3 Columns</SelectItem>
                <SelectItem value="4">4 Columns</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case "stats":
      return (
        <div className="space-y-4">
          {(value.stats || [{}, {}, {}]).map((stat: any, index: number) => (
            <div key={index} className="grid grid-cols-2 gap-3 p-3 border rounded-md">
              <div className="space-y-2">
                <Label>Value</Label>
                <Input
                  value={stat.value || ""}
                  onChange={(e) => {
                    const stats = [...(value.stats || [{}, {}, {}])];
                    stats[index] = { ...stats[index], value: e.target.value };
                    onChange({ ...value, stats });
                  }}
                  placeholder="e.g., 4,000"
                />
              </div>
              <div className="space-y-2">
                <Label>Label</Label>
                <Input
                  value={stat.label || ""}
                  onChange={(e) => {
                    const stats = [...(value.stats || [{}, {}, {}])];
                    stats[index] = { ...stats[index], label: e.target.value };
                    onChange({ ...value, stats });
                  }}
                  placeholder="e.g., square feet"
                />
              </div>
            </div>
          ))}
        </div>
      );

    case "imageList":
      return (
        <div className="space-y-3">
          <ImagePicker
            label="Image"
            value={value.image || ""}
            onChange={(img) => onChange({ ...value, image: img })}
            placeholder="Select or upload an image"
          />
          <div className="space-y-2">
            <Label>Image Alt Text</Label>
            <Input
              value={value.imageAlt || ""}
              onChange={(e) => onChange({ ...value, imageAlt: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Section Title</Label>
            <Input
              value={value.title || ""}
              onChange={(e) => onChange({ ...value, title: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>List Items (one per line)</Label>
            <Textarea
              value={(value.items || []).join("\n")}
              onChange={(e) => onChange({ ...value, items: e.target.value.split("\n").filter(Boolean) })}
              rows={6}
              data-testid={`input-${blockKey}-items`}
            />
          </div>
        </div>
      );

    case "cta":
      return (
        <div className="space-y-3">
          <div className="space-y-2">
            <Label>Headline</Label>
            <Input
              value={value.headline || ""}
              onChange={(e) => onChange({ ...value, headline: e.target.value })}
              data-testid={`input-${blockKey}-headline`}
            />
          </div>
          <div className="space-y-2">
            <Label>Subheadline</Label>
            <Textarea
              value={value.subheadline || ""}
              onChange={(e) => onChange({ ...value, subheadline: e.target.value })}
              rows={2}
              data-testid={`input-${blockKey}-subheadline`}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Button Text</Label>
              <Input
                value={value.buttonText || ""}
                onChange={(e) => onChange({ ...value, buttonText: e.target.value })}
                data-testid={`input-${blockKey}-buttonText`}
              />
            </div>
            <div className="space-y-2">
              <Label>Button Link</Label>
              <Input
                value={value.buttonLink || ""}
                onChange={(e) => onChange({ ...value, buttonLink: e.target.value })}
                placeholder="/visit"
                data-testid={`input-${blockKey}-buttonLink`}
              />
            </div>
          </div>
        </div>
      );

    default:
      return (
        <p className="text-sm text-muted-foreground">
          Block type "{blockType}" editor not implemented yet.
        </p>
      );
  }
}
