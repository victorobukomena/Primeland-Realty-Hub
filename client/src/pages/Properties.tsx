import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  BedDouble,
  Bath,
  Car,
  Maximize,
  Search,
  SlidersHorizontal,
  ChevronDown,
} from "lucide-react";

const allProperties = [
  {
    id: 1,
    image: "/images/property-4.png",
    title: "Luxury 5-Bedroom Duplex",
    location: "Banana Island, Lagos",
    price: "\u20A6 450,000,000",
    type: "For Sale",
    category: "Residential",
    beds: 5,
    baths: 6,
    parking: 3,
    size: "800 sqm",
    features: ["Swimming Pool", "Smart Home", "Waterfront"],
    description:
      "An exceptional waterfront duplex in the prestigious Banana Island neighbourhood. Features include a private swimming pool, home cinema, smart home automation, and a stunning view of the Lagos Lagoon.",
  },
  {
    id: 2,
    image: "/images/property-5.png",
    title: "3-Bedroom Flat",
    location: "Lekki Phase 1, Lagos",
    price: "\u20A6 65,000,000",
    type: "For Sale",
    category: "Residential",
    beds: 3,
    baths: 3,
    parking: 1,
    size: "180 sqm",
    features: ["Serviced Estate", "Gym Access", "Generator"],
    description:
      "Well-maintained 3-bedroom flat on the 4th floor of a modern serviced building. The building has a backup generator, fitted kitchen, and a rooftop gym.",
  },
  {
    id: 3,
    image: "/images/property-6.png",
    title: "Mini Flat for Rent",
    location: "Yaba, Lagos",
    price: "\u20A6 1,200,000/yr",
    type: "For Rent",
    category: "Residential",
    beds: 1,
    baths: 1,
    parking: 0,
    size: "45 sqm",
    features: ["Prepaid Meter", "Quiet Compound"],
    description:
      "Compact, well-finished mini flat in a quiet compound in Yaba. Close to UNILAG, Tejuosho market, and the Yaba tech hub.",
  },
  {
    id: 4,
    image: "/images/property-7.png",
    title: "Plot of Land",
    location: "Ibeju-Lekki, Lagos",
    price: "\u20A6 15,000,000",
    type: "For Sale",
    category: "Land",
    beds: 0,
    baths: 0,
    parking: 0,
    size: "600 sqm",
    features: ["C of O Title", "Dry Land", "Survey Plan"],
    description:
      "Strategic dry land in the rapidly developing Ibeju-Lekki corridor, not far from the Dangote Refinery and Lekki Free Trade Zone.",
  },
  {
    id: 5,
    image: "/images/property-1.png",
    title: "4-Bedroom Detached Duplex",
    location: "Lekki Phase 1, Lagos",
    price: "\u20A6 120,000,000",
    type: "For Sale",
    category: "Residential",
    beds: 4,
    baths: 4,
    parking: 2,
    size: "350 sqm",
    features: ["Gated Estate", "24hr Security", "BQ"],
    description:
      "A beautifully finished duplex in a serene, gated estate with 24-hour security. Perfect for families looking for comfort in one of Lagos's most sought-after neighbourhoods.",
  },
  {
    id: 6,
    image: "/images/property-2.png",
    title: "2-Bedroom Flat for Rent",
    location: "Ikeja GRA, Lagos",
    price: "\u20A6 3,500,000/yr",
    type: "For Rent",
    category: "Residential",
    beds: 2,
    baths: 2,
    parking: 1,
    size: "120 sqm",
    features: ["Serviced", "Boys Quarters", "Near Airport"],
    description:
      "Spacious, newly refurbished flat in a quiet compound within Ikeja GRA. Close to the airport, shopping malls, and major business hubs.",
  },
  {
    id: 7,
    image: "/images/property-3.png",
    title: "Commercial Office Space",
    location: "Victoria Island, Lagos",
    price: "\u20A6 25,000,000/yr",
    type: "For Rent",
    category: "Commercial",
    beds: 0,
    baths: 0,
    parking: 4,
    size: "500 sqm",
    features: ["Open Plan", "Dedicated Power", "Central AC"],
    description:
      "Modern, open-plan office space in the heart of VI. Comes with a generator, central air conditioning, and dedicated parking spaces.",
  },
];

type FilterType = "All" | "For Sale" | "For Rent";
type CategoryType = "All" | "Residential" | "Commercial" | "Land";

export default function Properties() {
  const [typeFilter, setTypeFilter] = useState<FilterType>("All");
  const [categoryFilter, setCategoryFilter] = useState<CategoryType>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = allProperties.filter((p) => {
    if (typeFilter !== "All" && p.type !== typeFilter) return false;
    if (categoryFilter !== "All" && p.category !== categoryFilter) return false;
    if (
      searchQuery &&
      !p.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !p.location.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="min-h-screen">
      <section className="relative py-32 md:py-40 bg-[#1A3C5E]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A3C5E] to-[#0f2a42]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider">
            Our Properties
          </span>
          <h1
            data-testid="text-properties-title"
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 font-serif"
          >
            Browse Our Verified
            <br />
            Property Listings
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto mt-6 text-lg leading-relaxed">
            All properties have been physically inspected by our team and are legally verified.
            Use the filters below to find exactly what you are looking for.
          </p>
        </div>
      </section>

      <section className="py-8 bg-white border-b border-[#1A3C5E]/5 sticky top-16 md:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A3C5E]/40" />
              <input
                type="search"
                placeholder="Search by property name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-properties"
                className="w-full pl-10 pr-4 py-3 rounded-md border border-[#1A3C5E]/10 bg-[#f8f9fc] text-[#1A3C5E] placeholder:text-[#1A3C5E]/40 focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/50 focus:border-[#C9A84C]"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <div className="flex items-center gap-1 bg-[#f8f9fc] rounded-md p-1">
                {(["All", "For Sale", "For Rent"] as FilterType[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTypeFilter(t)}
                    data-testid={`button-filter-${t.toLowerCase().replace(/\s/g, '-')}`}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      typeFilter === t
                        ? "bg-[#1A3C5E] text-white"
                        : "text-[#1A3C5E]/60 hover:text-[#1A3C5E]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1 bg-[#f8f9fc] rounded-md p-1">
                {(["All", "Residential", "Commercial", "Land"] as CategoryType[]).map(
                  (c) => (
                    <button
                      key={c}
                      onClick={() => setCategoryFilter(c)}
                      data-testid={`button-category-${c.toLowerCase()}`}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                        categoryFilter === c
                          ? "bg-[#1A3C5E] text-white"
                          : "text-[#1A3C5E]/60 hover:text-[#1A3C5E]"
                      }`}
                    >
                      {c}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#1A3C5E]/50 text-sm mb-8">
            Showing {filtered.length} {filtered.length === 1 ? "property" : "properties"}
          </p>
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <SlidersHorizontal className="w-12 h-12 text-[#1A3C5E]/20 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#1A3C5E] mb-2">No properties found</h3>
              <p className="text-[#1A3C5E]/50">Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filtered.map((property) => (
                <Card
                  key={property.id}
                  data-testid={`card-listing-${property.id}`}
                  className="bg-white border-none shadow-sm hover-elevate transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-5">
                    <div className="lg:col-span-2 relative">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-full h-full min-h-[200px] object-cover rounded-t-md lg:rounded-l-md lg:rounded-tr-none"
                      />
                      <div className="absolute top-3 left-3 flex gap-2">
                        <span
                          className={`text-white text-xs font-semibold px-3 py-1 rounded-md ${
                            property.type === "For Sale" ? "bg-[#1A3C5E]" : "bg-[#C9A84C]"
                          }`}
                        >
                          {property.type}
                        </span>
                      </div>
                    </div>
                    <div className="lg:col-span-3 p-6">
                      <p className="text-[#C9A84C] font-bold text-xl mb-1">{property.price}</p>
                      <h3 className="text-[#1A3C5E] font-bold text-lg mb-2">{property.title}</h3>
                      <div className="flex items-center gap-1 text-[#1A3C5E]/50 text-sm mb-3">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{property.location}</span>
                      </div>
                      <p className="text-[#1A3C5E]/60 text-sm leading-relaxed mb-4 line-clamp-2">
                        {property.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {property.features.map((f) => (
                          <Badge
                            key={f}
                            variant="secondary"
                            className="bg-[#f8f9fc] text-[#1A3C5E]/70 text-xs no-default-active-elevate"
                          >
                            {f}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-4 pt-4 border-t border-[#1A3C5E]/5">
                        {property.beds > 0 && (
                          <div className="flex items-center gap-1.5 text-[#1A3C5E]/50 text-sm">
                            <BedDouble className="w-4 h-4" />
                            <span>{property.beds}</span>
                          </div>
                        )}
                        {property.baths > 0 && (
                          <div className="flex items-center gap-1.5 text-[#1A3C5E]/50 text-sm">
                            <Bath className="w-4 h-4" />
                            <span>{property.baths}</span>
                          </div>
                        )}
                        {property.parking > 0 && (
                          <div className="flex items-center gap-1.5 text-[#1A3C5E]/50 text-sm">
                            <Car className="w-4 h-4" />
                            <span>{property.parking}</span>
                          </div>
                        )}
                        {property.size && (
                          <div className="flex items-center gap-1.5 text-[#1A3C5E]/50 text-sm">
                            <Maximize className="w-4 h-4" />
                            <span>{property.size}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
