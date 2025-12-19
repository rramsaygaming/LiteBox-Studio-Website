import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { PublicLayout } from "@/components/layout/public-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  company: z.string().optional(),
  inquiryType: z.enum(["broadcast", "studio_a", "studio_b", "not_sure"]),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function Visit() {
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      inquiryType: "not_sure",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: FormData) => {
      return apiRequest("POST", "/api/leads", data);
    },
    onSuccess: () => {
      setSubmitted(true);
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    mutation.mutate(data);
  };

  if (submitted) {
    return (
      <PublicLayout>
        <section className="pt-32 pb-20 px-6 lg:px-8 min-h-[70vh] flex items-center">
          <div className="max-w-2xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-3xl font-light" data-testid="text-thankyou">Thank you</h1>
            <p className="text-muted-foreground font-light">
              We'll be in touch soon.
            </p>
          </div>
        </section>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="space-y-6 mb-16 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl font-light tracking-wide" data-testid="text-visit-heading">
              Visit
            </h1>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              Schedule a walkthrough. See the space in person.
            </p>
          </div>

          <div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-light">Name</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 font-light"
                          data-testid="input-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-light">Email</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 font-light"
                          data-testid="input-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-light">
                        Company (optional)
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 font-light"
                          data-testid="input-company"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="inquiryType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-light">
                        Interest
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger
                            className="border-0 border-b border-border rounded-none px-0 focus:ring-0 font-light"
                            data-testid="select-inquiry-type"
                          >
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="not_sure">General inquiry</SelectItem>
                          <SelectItem value="broadcast">
                            Corporate broadcast
                          </SelectItem>
                          <SelectItem value="studio_a">Studio A</SelectItem>
                          <SelectItem value="studio_b">Studio B</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-light">
                        Message (optional)
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          rows={4}
                          className="border-0 border-b border-border rounded-none px-0 resize-none focus-visible:ring-0 font-light"
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  variant="outline"
                  className="font-light"
                  disabled={mutation.isPending}
                  data-testid="button-submit"
                >
                  {mutation.isPending ? "Sending..." : "Schedule a walkthrough"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="text-xl font-light">Location</h2>
          <div className="space-y-2 text-muted-foreground font-light">
            <p>Hartford, Connecticut</p>
            <p className="text-sm">Walkthrough by appointment</p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
