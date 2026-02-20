import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Properties", href: "/properties" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      data-testid="navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#1A3C5E]/95 backdrop-blur-md shadow-lg"
          : "bg-[#1A3C5E]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" data-testid="link-home-logo">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-md bg-[#C9A84C] flex items-center justify-center">
                <span className="text-white font-bold text-sm md:text-lg font-serif">P</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-base md:text-lg tracking-tight leading-tight">
                  Primeland
                </span>
                <span className="text-[#C9A84C] text-[10px] md:text-xs tracking-widest uppercase leading-tight">
                  Realty
                </span>
              </div>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  data-testid={`link-nav-${link.label.toLowerCase()}`}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                    location === link.href
                      ? "text-[#C9A84C]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+2348012345678"
              className="flex items-center gap-2 text-white/80 hover:text-white text-sm transition-colors"
              data-testid="link-phone"
            >
              <Phone className="w-4 h-4" />
              <span>+234 801 234 5678</span>
            </a>
            <Link href="/properties">
              <Button
                data-testid="button-explore-nav"
                className="bg-[#C9A84C] text-white border-[#C9A84C] rounded-md text-sm"
              >
                Explore Properties
              </Button>
            </Link>
          </div>

          <button
            data-testid="button-mobile-menu"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#1A3C5E] border-t border-white/10 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                data-testid={`link-mobile-${link.label.toLowerCase()}`}
                className={`block px-4 py-3 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  location === link.href
                    ? "text-[#C9A84C] bg-white/5"
                    : "text-white/80 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </span>
            </Link>
          ))}
          <div className="pt-3 border-t border-white/10">
            <Link href="/properties">
              <Button
                data-testid="button-explore-mobile"
                className="w-full bg-[#C9A84C] text-white border-[#C9A84C] rounded-md"
              >
                Explore Properties
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
