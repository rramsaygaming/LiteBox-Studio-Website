import { useState } from "react";
import { MapPin, Phone, Mail, Clock, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { PublicLayout } from "@/components/layout/public-layout";
import { useToast } from "@/hooks/use-toast";

const priorities = [
  { id: "look_feel", label: "Look & feel / design quality" },
  { id: "live_broadcast", label: "Live broadcast capability" },
  { id: "hospitality", label: "Hospitality & comfort" },
  { id: "speed", label: "Speed / quick turnaround" },
  { id: "guidance", label: "Full guidance & support" },
];

const contactInfo = [
  {
    icon: MapPin,
    label: "Location",
    value: "Hartford, CT",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(860) 555-0123",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@thelitebox.com",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon-Fri, 9am-6pm ET",
  },
];

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    inquiryType: "",
    desiredDates: "",
    estimatedScale: "",
    priorities: [] as string[],
    message: "",
  });

  const handlePriorityChange = (priorityId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      priorities: checked
        ? [...prev.priorities, priorityId]
        : prev.priorities.filter((p) => p !== priorityId),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to submit");

      setIsSubmitted(true);
      toast({
        title: "Thank you!",
        description: "We'll be in touch within 24 hours.",
      });
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <PublicLayout>
        <section className="min-h-[70vh] flex items-center justify-center py-20">
          <div className="max-w-xl mx-auto px-4 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Check className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold mb-4">
              Thank You!
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              We've received your inquiry and will be in touch within 24 hours.
              In the meantime, feel free to explore our work or learn more about
              our studios.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild>
                <a href="/work">View Our Work</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="/">Back to Home</a>
              </Button>
            </div>
          </div>
        </section>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight"
              data-testid="text-page-heading"
            >
              Let's Talk
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed">
              Whether you have a fully formed vision or just the seed of an
              idea, we're here to help bring it to life. Tell us about your
              project and we'll start a conversation.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-sm">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-semibold mb-6">
                    Start a Conversation
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name *</Label>
                        <Input
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          data-testid="input-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company">Company</Label>
                        <Input
                          id="company"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({ ...formData, company: e.target.value })
                          }
                          data-testid="input-company"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          data-testid="input-email"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          data-testid="input-phone"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="inquiryType">
                        What are you interested in? *
                      </Label>
                      <Select
                        value={formData.inquiryType}
                        onValueChange={(value) =>
                          setFormData({ ...formData, inquiryType: value })
                        }
                        required
                      >
                        <SelectTrigger data-testid="select-inquiry-type">
                          <SelectValue placeholder="Select an option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="broadcast">
                            Corporate Broadcast & Events
                          </SelectItem>
                          <SelectItem value="studio_a">
                            Studio A — Brand Content
                          </SelectItem>
                          <SelectItem value="studio_b">
                            Studio B — Kitchen + Bar
                          </SelectItem>
                          <SelectItem value="not_sure">
                            Not sure yet / General inquiry
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="desiredDates">Desired Date(s)</Label>
                        <Input
                          id="desiredDates"
                          placeholder="e.g., Q1 2024 or specific dates"
                          value={formData.desiredDates}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              desiredDates: e.target.value,
                            })
                          }
                          data-testid="input-dates"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="estimatedScale">Estimated Scale</Label>
                        <Input
                          id="estimatedScale"
                          placeholder="e.g., 50 attendees or 2-day shoot"
                          value={formData.estimatedScale}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              estimatedScale: e.target.value,
                            })
                          }
                          data-testid="input-scale"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label>What's most important to you? (Select all that apply)</Label>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {priorities.map((priority) => (
                          <div
                            key={priority.id}
                            className="flex items-center space-x-3"
                          >
                            <Checkbox
                              id={priority.id}
                              checked={formData.priorities.includes(priority.id)}
                              onCheckedChange={(checked) =>
                                handlePriorityChange(
                                  priority.id,
                                  checked as boolean
                                )
                              }
                              data-testid={`checkbox-${priority.id}`}
                            />
                            <Label
                              htmlFor={priority.id}
                              className="text-sm font-normal cursor-pointer"
                            >
                              {priority.label}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Tell us more about your project</Label>
                      <Textarea
                        id="message"
                        rows={5}
                        placeholder="Share any details about your vision, goals, or questions you have..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        data-testid="input-message"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full sm:w-auto"
                      disabled={isSubmitting}
                      data-testid="button-submit"
                    >
                      {isSubmitting ? "Sending..." : "Send Inquiry"}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>
                <div className="space-y-4">
                  {contactInfo.map((info) => (
                    <div
                      key={info.label}
                      className="flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <info.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">
                          {info.label}
                        </div>
                        <div className="font-medium">{info.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Card className="border-0 bg-primary text-primary-foreground">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-2">
                    Prefer a call?
                  </h3>
                  <p className="text-sm opacity-90 mb-4">
                    Schedule a 15-minute call to discuss your project and see if
                    The LiteBox is right for you.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    data-testid="button-schedule-call"
                  >
                    Schedule a Call
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
