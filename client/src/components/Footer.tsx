import { Link } from "wouter";
import { MapPin, Phone, Mail } from "lucide-react";
import { SiInstagram, SiX, SiLinkedin, SiFacebook } from "react-icons/si";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Properties", href: "/properties" },
  { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  { label: "Buy Property", href: "/services" },
  { label: "Rent Property", href: "/services" },
  { label: "Sell Property", href: "/services" },
  { label: "Land Sales", href: "/services" },
  { label: "Property Management", href: "/services" },
  { label: "Investment Advisory", href: "/services" },
];

const socialLinks = [
  { icon: SiInstagram, href: "https://instagram.com/primelandrealty", label: "Instagram" },
  { icon: SiX, href: "https://x.com/primelandng", label: "X (Twitter)" },
  { icon: SiLinkedin, href: "https://linkedin.com/company/primeland-realty-nigeria", label: "LinkedIn" },
  { icon: SiFacebook, href: "https://facebook.com/primelandrealty", label: "Facebook" },
];

export default function Footer() {
  return (
    <footer data-testid="footer" className="bg-[#1A3C5E] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-md bg-[#C9A84C] flex items-center justify-center">
                <span className="text-white font-bold text-lg font-serif">P</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg tracking-tight leading-tight">
                  Primeland
                </span>
                <span className="text-[#C9A84C] text-xs tracking-widest uppercase leading-tight">
                  Realty
                </span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Your Trusted Partner in Premium Nigerian Real Estate. We connect you with verified, high-value properties across Lagos and beyond.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`link-social-${social.label.toLowerCase().replace(/[^a-z]/g, '')}`}
                  className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center hover:bg-[#C9A84C] transition-colors duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href}>
                    <span
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                      className="text-white/60 hover:text-[#C9A84C] transition-colors text-sm cursor-pointer"
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider mb-6">
              Our Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-white/60 hover:text-[#C9A84C] transition-colors text-sm cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider mb-6">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C9A84C] mt-1 flex-shrink-0" />
                <span className="text-white/60 text-sm">
                  14 Admiralty Way, Lekki Phase 1, Lagos, Nigeria
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C9A84C] mt-1 flex-shrink-0" />
                <div className="text-white/60 text-sm">
                  <a href="tel:+2348012345678" className="hover:text-[#C9A84C] transition-colors block">
                    +234 801 234 5678
                  </a>
                  <a href="tel:+2348023456789" className="hover:text-[#C9A84C] transition-colors block">
                    +234 802 345 6789
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C9A84C] mt-1 flex-shrink-0" />
                <div className="text-white/60 text-sm">
                  <a href="mailto:hello@primelandrealty.ng" className="hover:text-[#C9A84C] transition-colors block">
                    hello@primelandrealty.ng
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs text-center md:text-left">
              &copy; {new Date().getFullYear()} Primeland Realty Nigeria. All rights reserved. | RC 1234567 | NIESV Registered
            </p>
            <p className="text-white/40 text-xs">
              www.primelandrealty.ng
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
