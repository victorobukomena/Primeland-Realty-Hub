import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Home,
  Key,
  Building2,
  Landmark,
  Settings,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Residential Property Sales",
    description:
      "We help individuals and families buy and sell homes across Lagos, Abuja, and Port Harcourt. Our listings include apartments, duplexes, terraced houses, detached homes, and luxury villas.",
    features: [
      "Curated property shortlist based on your budget and preferences",
      "Accompanied property viewings at your convenience",
      "Price negotiation on your behalf",
      "Full legal documentation and title verification",
      "Handover coordination and post-purchase support",
    ],
  },
  {
    icon: Key,
    title: "Residential Lettings & Rentals",
    description:
      "Looking for a flat, apartment, or house to rent? Or are you a landlord who needs a reliable tenant fast? We handle both sides of the rental market with speed and professionalism.",
    features: [
      "Access to hundreds of verified rental listings across Lagos",
      "Flexible search by location, price, and property type",
      "Transparent agency fees \u2014 no surprises",
      "Tenancy agreement drafting and review",
      "Tenant screening and background checks",
    ],
  },
  {
    icon: Building2,
    title: "Commercial Property",
    description:
      "We work with businesses of all sizes to find the right commercial spaces \u2014 from small retail outlets in Yaba to large corporate offices in Victoria Island.",
    features: [
      "Office spaces (open plan, partitioned, and serviced offices)",
      "Retail shops and showrooms",
      "Warehouses and industrial properties",
      "Event centres and hospitality spaces",
      "Land for commercial development",
    ],
  },
  {
    icon: Landmark,
    title: "Land Sales & Land Banking",
    description:
      "Land remains one of the safest and most profitable investments in Nigeria. We offer verified land for sale across rapidly developing areas in Lagos.",
    features: [
      "Title verification (C of O, Gazette, Deed of Assignment, Excision)",
      "Survey plan and beacons installation",
      "Land documentation and allocation letter",
      "Investment advisory for land banking clients",
    ],
  },
  {
    icon: Settings,
    title: "Property Management",
    description:
      "Own a property but do not want the headache of managing tenants and maintenance? We offer full-service property management for landlords and corporate property owners.",
    features: [
      "Tenant sourcing and vetting",
      "Rent collection and remittance",
      "Routine maintenance coordination",
      "Periodic inspection reports with photos",
      "Lease renewal management",
      "24/7 emergency support for tenants",
    ],
  },
  {
    icon: TrendingUp,
    title: "Real Estate Investment Advisory",
    description:
      "For clients looking to grow wealth through real estate, our investment advisory team provides market insights, ROI projections, and portfolio strategies.",
    features: [
      "First-time real estate investors who want guidance",
      "Diaspora Nigerians looking to invest back home",
      "High-net-worth individuals building a property portfolio",
      "Corporate entities looking to diversify assets",
    ],
  },
];

export default function Services() {
  return (
    <div className="min-h-screen">
      <section className="relative py-32 md:py-40 bg-[#1A3C5E]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A3C5E] to-[#0f2a42]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h1
            data-testid="text-services-title"
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 font-serif"
          >
            Everything You Need.
            <br />
            All Under One Roof.
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto mt-6 text-lg leading-relaxed">
            From buying your first flat to managing a portfolio of investment properties,
            we offer a full suite of real estate services tailored to the Nigerian market.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, i) => (
              <div
                key={service.title}
                data-testid={`section-service-${i + 1}`}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${
                  i > 0 ? "pt-16 border-t border-[#1A3C5E]/5" : ""
                }`}
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-md bg-[#1A3C5E] flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-7 h-7 text-[#C9A84C]" />
                    </div>
                    <div>
                      <span className="text-[#C9A84C] text-sm font-semibold uppercase tracking-wider">
                        Service {String(i + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-2xl md:text-3xl font-bold text-[#1A3C5E] font-serif">
                        {service.title}
                      </h2>
                    </div>
                  </div>
                  <p className="text-[#1A3C5E]/70 leading-relaxed text-lg mb-6">
                    {service.description}
                  </p>
                  <Link href="/contact">
                    <Button className="bg-[#C9A84C] text-white border-[#C9A84C] rounded-md">
                      Get Started
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
                <Card
                  className={`p-8 bg-[#f8f9fc] border border-[#1A3C5E]/5 ${
                    i % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <h3 className="text-sm font-semibold text-[#1A3C5E]/50 uppercase tracking-wider mb-6">
                    {i === 5 ? "Ideal For" : "What's Included"}
                  </h3>
                  <div className="space-y-4">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#C9A84C] flex-shrink-0 mt-0.5" />
                        <span className="text-[#1A3C5E]/70">{feature}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#1A3C5E]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif">
            Ready to Get Started?
          </h2>
          <p className="text-white/60 mb-8 text-lg">
            Contact our team today and let us help you find exactly what you need.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-[#C9A84C] text-white border-[#C9A84C] rounded-md text-base px-8"
            >
              Contact Us Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
