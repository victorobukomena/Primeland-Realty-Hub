import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { insertContactMessageSchema } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";
import { SiInstagram, SiX, SiLinkedin } from "react-icons/si";

const contactFormSchema = insertContactMessageSchema.extend({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(6, "Please enter a valid phone number"),
  interest: z.string().min(1, "Please select your area of interest"),
  message: z.string().min(10, "Please enter a message of at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const interestOptions = [
  { value: "buy", label: "Buy" },
  { value: "rent", label: "Rent" },
  { value: "sell", label: "Sell" },
  { value: "land", label: "Land" },
  { value: "property-management", label: "Property Management" },
  { value: "investment-advice", label: "Investment Advice" },
];

export default function Contact() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      interest: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const res = await apiRequest("POST", "/api/contact", data);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      form.reset();
      toast({
        title: "Message sent!",
        description: "We will get back to you within 24 hours.",
      });
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen">
      <section className="relative py-32 md:py-40 bg-[#1A3C5E]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A3C5E] to-[#0f2a42]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider">
            Contact Us
          </span>
          <h1
            data-testid="text-contact-title"
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 font-serif"
          >
            Let's Help You Find
            <br />
            What You're Looking For
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto mt-6 text-lg leading-relaxed">
            Whether you want to buy, sell, rent, or simply get advice about the Nigerian
            property market &mdash; our team is ready to help. Reach out today and we will
            respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-[#1A3C5E] mb-6 font-serif">
                  Get in Touch
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-md bg-[#1A3C5E] flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-[#C9A84C]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1A3C5E] mb-1">Office Address</h3>
                      <p className="text-[#1A3C5E]/60 text-sm leading-relaxed">
                        Primeland Realty Nigeria
                        <br />
                        14 Admiralty Way, Lekki Phase 1, Lagos, Nigeria
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-md bg-[#1A3C5E] flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-[#C9A84C]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1A3C5E] mb-1">Working Hours</h3>
                      <p className="text-[#1A3C5E]/60 text-sm">
                        Monday to Friday, 8am to 5pm
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-md bg-[#1A3C5E] flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-[#C9A84C]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1A3C5E] mb-1">Phone</h3>
                      <p className="text-[#1A3C5E]/60 text-sm">
                        <a href="tel:+2348012345678" className="hover:text-[#C9A84C] transition-colors">
                          +234 801 234 5678
                        </a>{" "}
                        (Sales & Lettings)
                        <br />
                        <a href="tel:+2348023456789" className="hover:text-[#C9A84C] transition-colors">
                          +234 802 345 6789
                        </a>{" "}
                        (Property Management)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-md bg-[#1A3C5E] flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-[#C9A84C]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1A3C5E] mb-1">Email</h3>
                      <p className="text-[#1A3C5E]/60 text-sm">
                        <a href="mailto:hello@primelandrealty.ng" className="hover:text-[#C9A84C] transition-colors">
                          hello@primelandrealty.ng
                        </a>{" "}
                        (General)
                        <br />
                        <a href="mailto:sales@primelandrealty.ng" className="hover:text-[#C9A84C] transition-colors">
                          sales@primelandrealty.ng
                        </a>{" "}
                        (Buy & Sell)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#1A3C5E]/5">
                <h3 className="font-semibold text-[#1A3C5E] mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  <a
                    href="https://instagram.com/primelandrealty"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-contact-instagram"
                    className="w-10 h-10 rounded-md bg-[#1A3C5E] flex items-center justify-center hover:bg-[#C9A84C] transition-colors"
                  >
                    <SiInstagram className="w-4 h-4 text-white" />
                  </a>
                  <a
                    href="https://x.com/primelandng"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-contact-x"
                    className="w-10 h-10 rounded-md bg-[#1A3C5E] flex items-center justify-center hover:bg-[#C9A84C] transition-colors"
                  >
                    <SiX className="w-4 h-4 text-white" />
                  </a>
                  <a
                    href="https://linkedin.com/company/primeland-realty-nigeria"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-contact-linkedin"
                    className="w-10 h-10 rounded-md bg-[#1A3C5E] flex items-center justify-center hover:bg-[#C9A84C] transition-colors"
                  >
                    <SiLinkedin className="w-4 h-4 text-white" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <Card className="p-8 md:p-10 bg-[#f8f9fc] border border-[#1A3C5E]/5">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#1A3C5E] mb-3 font-serif">
                      Message Sent!
                    </h3>
                    <p className="text-[#1A3C5E]/60 mb-6">
                      Thank you for reaching out. Our team will get back to you within 24 hours.
                    </p>
                    <Button
                      onClick={() => setSubmitted(false)}
                      className="bg-[#1A3C5E] text-white border-[#1A3C5E] rounded-md"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-[#1A3C5E] mb-2 font-serif">
                      Send Us a Message
                    </h2>
                    <p className="text-[#1A3C5E]/60 mb-8">
                      Fill out the form below and we will respond within 24 hours.
                    </p>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="fullName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-[#1A3C5E]">Full Name</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Your full name"
                                    data-testid="input-fullname"
                                    className="bg-white border-[#1A3C5E]/10 focus:ring-[#C9A84C]/50 focus:border-[#C9A84C]"
                                    {...field}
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
                                <FormLabel className="text-[#1A3C5E]">Email Address</FormLabel>
                                <FormControl>
                                  <Input
                                    type="email"
                                    placeholder="you@email.com"
                                    data-testid="input-email"
                                    className="bg-white border-[#1A3C5E]/10 focus:ring-[#C9A84C]/50 focus:border-[#C9A84C]"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-[#1A3C5E]">Phone Number</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="+234..."
                                    data-testid="input-phone"
                                    className="bg-white border-[#1A3C5E]/10 focus:ring-[#C9A84C]/50 focus:border-[#C9A84C]"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="interest"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-[#1A3C5E]">I am interested in</FormLabel>
                                <Select
                                  onValueChange={field.onChange}
                                  defaultValue={field.value}
                                >
                                  <FormControl>
                                    <SelectTrigger
                                      data-testid="select-interest"
                                      className="bg-white border-[#1A3C5E]/10 focus:ring-[#C9A84C]/50"
                                    >
                                      <SelectValue placeholder="Select an option" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {interestOptions.map((opt) => (
                                      <SelectItem key={opt.value} value={opt.value}>
                                        {opt.label}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-[#1A3C5E]">Message</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Tell us what you are looking for..."
                                  data-testid="input-message"
                                  className="bg-white border-[#1A3C5E]/10 focus:ring-[#C9A84C]/50 focus:border-[#C9A84C] min-h-[120px] resize-none"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button
                          type="submit"
                          data-testid="button-submit-contact"
                          disabled={mutation.isPending}
                          className="w-full bg-[#C9A84C] text-white border-[#C9A84C] rounded-md text-base"
                        >
                          {mutation.isPending ? (
                            "Sending..."
                          ) : (
                            <>
                              Send Message
                              <Send className="w-4 h-4 ml-2" />
                            </>
                          )}
                        </Button>
                      </form>
                    </Form>
                  </>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section data-testid="section-map" className="bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-10">
            <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider">
              Our Location
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A3C5E] mt-3 font-serif">
              Find Us
            </h2>
          </div>
          <div className="rounded-md overflow-hidden shadow-lg border border-[#1A3C5E]/5">
            <div className="bg-[#1A3C5E]/5 h-[400px] flex items-center justify-center relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7286354679!2d3.4578!3d6.4281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjUnNDEuMiJOIDPCsDI3JzI4LjEiRQ!5e0!3m2!1sen!2sng!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Primeland Realty Office Location"
                className="absolute inset-0"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#1A3C5E]/5 pointer-events-none opacity-0">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-[#C9A84C] mx-auto mb-4" />
                  <p className="text-[#1A3C5E] font-semibold">14 Admiralty Way, Lekki Phase 1</p>
                  <p className="text-[#1A3C5E]/50 text-sm">Lagos, Nigeria</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
