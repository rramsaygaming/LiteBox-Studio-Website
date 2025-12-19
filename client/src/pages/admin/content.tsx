import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Edit, Trash2, Eye, EyeOff, Star } from "lucide-react";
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
import type { CaseStudy, Testimonial, Faq } from "@shared/schema";

const categoryLabels: Record<string, string> = {
  broadcast: "Broadcast",
  content: "Content",
  culinary: "Culinary",
};

export default function AdminContent() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("case-studies");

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
                  checked={caseStudyDialog.data?.published}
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
                  checked={caseStudyDialog.data?.featured}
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
                checked={testimonialDialog.data?.published}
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
                checked={faqDialog.data?.published}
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
    </AdminLayout>
  );
}
