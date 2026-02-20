import { Card } from "@/components/ui/card";
import {
  Shield,
  Eye,
  MapPin,
  Heart,
  CheckCircle2,
  Users,
  Building2,
  Award,
  Clock,
} from "lucide-react";
import team1 from "@/assets/images/team-1.jpg";
import team2 from "@/assets/images/team-2.jpg";
import team3 from "@/assets/images/team-3.jpg";
import team4 from "@/assets/images/team-4.jpg";
import team5 from "@/assets/images/team-5.jpg";

const values = [
  {
    icon: Shield,
    title: "Integrity",
    description:
      "We will never recommend a property we would not buy ourselves. Our reputation means more to us than any commission.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description:
      "No hidden fees. No surprises. We give you clear, honest information at every stage of the process.",
  },
  {
    icon: MapPin,
    title: "Local Expertise",
    description:
      "We are Lagosians. We understand the neighbourhoods, the traffic, the infrastructure, and the investment potential of every area we operate in.",
  },
  {
    icon: Heart,
    title: "Client-First Service",
    description:
      "Your goals are our goals. Whether you are buying your first home or your tenth investment property, we tailor our approach to your specific needs.",
  },
];

const team = [
  {
    name: "Emeka Nwosu",
    role: "Founder & Managing Director",
    description:
      "Emeka has over 18 years of experience in Nigerian real estate. He holds a BSc in Estate Management from the University of Lagos and is a registered member of NIESV.",
    image: team1,
  },
  {
    name: "Funmi Adeyemi",
    role: "Head of Residential Sales",
    description:
      "Funmi leads the residential sales team with over 10 years of experience helping families find their dream homes across Lagos.",
    image: team2,
  },
  {
    name: "Kelechi Okafor",
    role: "Head of Commercial Properties",
    description:
      "Kelechi specialises in commercial real estate, having brokered deals worth over \u20A62 billion across Lagos and Abuja.",
    image: team3,
  },
  {
    name: "Zainab Abdullahi",
    role: "Legal & Documentation Officer",
    description:
      "Zainab ensures every transaction is legally sound. She handles title verification, C of O processing, and all legal documentation.",
    image: team4,
  },
  {
    name: "Amara Eze",
    role: "Client Relations Manager",
    description:
      "Amara oversees client relationships and ensures every buyer and seller receives personalised attention from enquiry to completion.",
    image: team5,
  },
];

const differentiators = [
  "We physically inspect every property before listing it.",
  "We verify all land documents including C of O, Deed of Assignment, Governor's Consent, and Survey Plans.",
  "We have no interest in rushing you into a deal \u2014 we want you to make the right decision.",
  "We offer post-sale support, including property management and tenant sourcing.",
  "We respond within 24 hours \u2014 every time.",
];

export default function About() {
  return (
    <div className="min-h-screen">
      <section className="relative py-32 md:py-40 bg-[#1A3C5E]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A3C5E] to-[#0f2a42]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider">
            About Us
          </span>
          <h1
            data-testid="text-about-title"
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 font-serif"
          >
            Building Trust.
            <br />
            One Property at a Time.
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto mt-6 text-lg leading-relaxed">
            Founded in 2012 by a team of property professionals who were tired of watching
            Nigerians lose money to dishonest agents and fraudulent listings.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A3C5E] mt-3 mb-6 font-serif">
                Over a Decade of Excellence
              </h2>
              <div className="space-y-4 text-[#1A3C5E]/70 leading-relaxed">
                <p>
                  Primeland Realty was founded in 2012 by a team of property professionals who set out
                  to do things differently &mdash; with integrity at the centre of everything we do.
                </p>
                <p>
                  Over a decade later, we have grown from a small Lagos-based outfit into one of the
                  most respected real estate agencies in Nigeria, with a track record of over 500
                  successful transactions across residential, commercial, and land deals.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/about-team.png"
                alt="Primeland Realty Team"
                className="w-full rounded-md shadow-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#C9A84C] text-white p-6 rounded-md shadow-lg hidden md:block">
                <p className="text-3xl font-bold">12+</p>
                <p className="text-sm text-white/80">Years of Trust</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <Card className="p-10 bg-[#1A3C5E] border-none text-white">
              <div className="w-14 h-14 rounded-md bg-[#C9A84C]/20 flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 text-[#C9A84C]" />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-serif">Our Mission</h3>
              <p className="text-white/70 leading-relaxed">
                To simplify the Nigerian real estate experience by connecting buyers, sellers,
                and renters with verified properties, honest advice, and seamless support &mdash;
                from first enquiry to final handover.
              </p>
            </Card>
            <Card className="p-10 bg-white border border-[#1A3C5E]/10">
              <div className="w-14 h-14 rounded-md bg-[#1A3C5E] flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-[#C9A84C]" />
              </div>
              <h3 className="text-2xl font-bold text-[#1A3C5E] mb-4 font-serif">Our Vision</h3>
              <p className="text-[#1A3C5E]/70 leading-relaxed">
                To be the most trusted real estate brand in Nigeria, known for our integrity,
                local expertise, and commitment to client satisfaction.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider">
              Our Values
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A3C5E] mt-3 font-serif">
              What We Stand For
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value) => (
              <Card
                key={value.title}
                className="p-8 border border-[#1A3C5E]/5 bg-[#f8f9fc] hover-elevate transition-all duration-300"
              >
                <div className="flex gap-5">
                  <div className="w-14 h-14 rounded-md bg-[#1A3C5E] flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-7 h-7 text-[#C9A84C]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1A3C5E] mb-2">{value.title}</h3>
                    <p className="text-[#1A3C5E]/60 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider">
              Our Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A3C5E] mt-3 font-serif">
              The People Behind Primeland
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {team.map((member, index) => (
              <Card
                key={member.name}
                data-testid={`card-team-${index + 1}`}
                className="overflow-hidden bg-white border border-[#1A3C5E]/5 text-center hover-elevate transition-all duration-300"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#1A3C5E] mb-1">{member.name}</h3>
                  <p className="text-[#C9A84C] text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-[#1A3C5E]/60 text-sm leading-relaxed">{member.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#1A3C5E]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider">
              Why We Are Different
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 font-serif">
              The Primeland Difference
            </h2>
            <p className="text-white/60 mt-4 text-lg">
              There are thousands of real estate agents in Lagos alone. Here is why our clients
              keep coming back.
            </p>
          </div>
          <div className="space-y-4">
            {differentiators.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-white/5 rounded-md p-5 hover:bg-white/10 transition-colors"
              >
                <CheckCircle2 className="w-6 h-6 text-[#C9A84C] flex-shrink-0 mt-0.5" />
                <p className="text-white/80 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
