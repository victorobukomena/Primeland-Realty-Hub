import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ShieldCheck,
  MapPin,
  DollarSign,
  HeartHandshake,
  BedDouble,
  Bath,
  Car,
  ArrowRight,
  Star,
  Building2,
  Users,
  Award,
  ChevronRight,
} from "lucide-react";

const stats = [
  { icon: Building2, value: "500+", label: "Properties Sold" },
  { icon: Award, value: "12+", label: "Years Experience" },
  { icon: Users, value: "3,000+", label: "Happy Clients" },
  { icon: MapPin, value: "3", label: "Major Cities" },
];

const whyChoose = [
  {
    icon: ShieldCheck,
    title: "Verified Listings Only",
    description:
      "Every property on our platform is physically inspected and legally verified. No scams. No surprises. Just real property, with real documentation.",
  },
  {
    icon: MapPin,
    title: "Deep Lagos Knowledge",
    description:
      "We know the difference between Lekki Phase 1 and Lekki Phase 2. Our team lives and breathes Lagos real estate.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description:
      "No hidden agency fees. No inflated commissions. We give you a clear picture of what you are paying for before you sign anything.",
  },
  {
    icon: HeartHandshake,
    title: "End-to-End Support",
    description:
      "From the first property viewing to the final signing of your deed of assignment, we are with you every step of the way.",
  },
];

const featuredProperties = [
  {
    id: 1,
    image: "/images/property-1.png",
    title: "4-Bedroom Detached Duplex",
    location: "Lekki Phase 1, Lagos",
    price: "\u20A6 120,000,000",
    type: "For Sale",
    beds: 4,
    baths: 4,
    parking: 2,
    tag: "Featured",
  },
  {
    id: 2,
    image: "/images/property-2.png",
    title: "2-Bedroom Flat for Rent",
    location: "Ikeja GRA, Lagos",
    price: "\u20A6 3,500,000/yr",
    type: "For Rent",
    beds: 2,
    baths: 2,
    parking: 1,
    tag: "Serviced",
  },
  {
    id: 3,
    image: "/images/property-3.png",
    title: "Commercial Office Space",
    location: "Victoria Island, Lagos",
    price: "\u20A6 25,000,000/yr",
    type: "For Rent",
    beds: 0,
    baths: 0,
    parking: 4,
    tag: "Commercial",
  },
];

const testimonials = [
  {
    quote:
      "Primeland saved us from a very costly mistake. We almost bought a property that had a disputed title. Primeland's team flagged it during their verification process and helped us find an even better property within two weeks.",
    name: "Chukwuemeka Obi",
    role: "Business Owner, Lagos",
    rating: 5,
  },
  {
    quote:
      "I was relocating from Abuja to Lagos and needed a rental quickly. Primeland matched me with three great options within 48 hours. I moved in within a month. The whole process was smooth and transparent.",
    name: "Aisha Musa",
    role: "Marketing Director, Lagos",
    rating: 5,
  },
  {
    quote:
      "After three bad experiences with other agents, Primeland was a breath of fresh air. They kept me updated throughout the whole purchase process and made sure I understood every document I was signing.",
    name: "Taiwo Adeyemi",
    role: "Engineer, Lagos",
    rating: 5,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <section
        data-testid="section-hero"
        className="relative min-h-[90vh] flex items-center justify-center"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/hero-bg.png)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A3C5E]/80 via-[#1A3C5E]/70 to-[#1A3C5E]/90" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#C9A84C] animate-pulse" />
            <span className="text-white/90 text-sm font-medium">
              Lagos &middot; Abuja &middot; Port Harcourt
            </span>
          </div>
          <h1
            data-testid="text-hero-title"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 font-serif"
          >
            Find Your Perfect
            <br />
            <span className="text-[#C9A84C]">Property in Nigeria</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            From luxury apartments in Victoria Island to commercial spaces in Ikeja,
            we connect you with verified, high-value properties across Lagos and beyond.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/properties">
              <Button
                data-testid="button-explore-hero"
                size="lg"
                className="bg-[#C9A84C] text-white border-[#C9A84C] rounded-md text-base px-8"
              >
                Explore Properties
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                data-testid="button-speak-agent"
                size="lg"
                variant="outline"
                className="text-white border-white/30 rounded-md text-base px-8 bg-white/5 backdrop-blur-sm"
              >
                Speak to an Agent
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section data-testid="section-stats" className="bg-[#1A3C5E] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s/g, '-')}`}
                className="flex items-center gap-4 justify-center py-4"
              >
                <div className="w-12 h-12 rounded-md bg-[#C9A84C]/20 flex items-center justify-center flex-shrink-0">
                  <stat.icon className="w-6 h-6 text-[#C9A84C]" />
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
                  <p className="text-white/60 text-sm">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-testid="section-why-choose" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider">
              Why Choose Primeland
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A3C5E] mt-3 font-serif">
              We Know Nigerian Real Estate.
              <br className="hidden md:block" /> Inside Out.
            </h2>
            <p className="text-[#1A3C5E]/60 max-w-2xl mx-auto mt-4 text-lg">
              Whether you are a first-time buyer, a seasoned investor, or a company looking for
              commercial space, we bring you expertise, local connections, and honest guidance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChoose.map((item) => (
              <Card
                key={item.title}
                className="p-8 border border-[#1A3C5E]/5 bg-[#f8f9fc] hover-elevate transition-all duration-300"
              >
                <div className="flex gap-5">
                  <div className="w-14 h-14 rounded-md bg-[#1A3C5E] flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-7 h-7 text-[#C9A84C]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1A3C5E] mb-2">{item.title}</h3>
                    <p className="text-[#1A3C5E]/60 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section data-testid="section-featured" className="py-20 md:py-28 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider">
                Featured Listings
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A3C5E] mt-3 font-serif">
                Handpicked Properties For You
              </h2>
            </div>
            <Link href="/properties">
              <Button variant="outline" className="text-[#1A3C5E] border-[#1A3C5E]/20 rounded-md">
                View All Properties
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <Card
                key={property.id}
                data-testid={`card-property-${property.id}`}
                className="group bg-white border-none shadow-sm hover-elevate transition-all duration-300"
              >
                <div className="relative aspect-[4/3]">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover rounded-t-md"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-[#C9A84C] text-white text-xs font-semibold px-3 py-1 rounded-md">
                      {property.tag}
                    </span>
                    <span className="bg-[#1A3C5E] text-white text-xs font-semibold px-3 py-1 rounded-md">
                      {property.type}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-[#C9A84C] font-bold text-xl mb-1">{property.price}</p>
                  <h3 className="text-[#1A3C5E] font-bold text-lg mb-2">{property.title}</h3>
                  <div className="flex items-center gap-1 text-[#1A3C5E]/50 text-sm mb-4">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{property.location}</span>
                  </div>
                  <div className="flex items-center gap-4 pt-4 border-t border-[#1A3C5E]/5">
                    {property.beds > 0 && (
                      <div className="flex items-center gap-1.5 text-[#1A3C5E]/50 text-sm">
                        <BedDouble className="w-4 h-4" />
                        <span>{property.beds} Beds</span>
                      </div>
                    )}
                    {property.baths > 0 && (
                      <div className="flex items-center gap-1.5 text-[#1A3C5E]/50 text-sm">
                        <Bath className="w-4 h-4" />
                        <span>{property.baths} Baths</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 text-[#1A3C5E]/50 text-sm">
                      <Car className="w-4 h-4" />
                      <span>{property.parking} Parking</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section data-testid="section-testimonials" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A3C5E] mt-3 font-serif">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.name}
                data-testid={`card-testimonial-${testimonial.name.split(' ')[0].toLowerCase()}`}
                className="p-8 bg-[#f8f9fc] border border-[#1A3C5E]/5 hover-elevate transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C9A84C] text-[#C9A84C]" />
                  ))}
                </div>
                <p className="text-[#1A3C5E]/70 leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="pt-4 border-t border-[#1A3C5E]/5">
                  <p className="font-bold text-[#1A3C5E]">{testimonial.name}</p>
                  <p className="text-[#1A3C5E]/50 text-sm">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section data-testid="section-cta" className="py-20 md:py-28 bg-[#1A3C5E]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider">
            Stay Updated
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4 font-serif">
            Stay Ahead of the Market
          </h2>
          <p className="text-white/60 mb-8 text-lg">
            Subscribe to the Primeland newsletter and get weekly updates on new listings,
            property market trends, and investment opportunities in Lagos and across Nigeria.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              data-testid="input-newsletter-email"
              className="flex-1 px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#C9A84C] focus:border-transparent"
            />
            <Button
              type="submit"
              data-testid="button-subscribe"
              className="bg-[#C9A84C] text-white border-[#C9A84C] rounded-md px-6"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
