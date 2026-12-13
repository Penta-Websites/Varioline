import React from "react";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { Link } from "../lib/router";
import { ASSETS, CONTACT_INFO, PRODUCT_CATEGORIES, SERVICES_LIST } from "../data/siteData";

export function Footer() {
  const commercialCats = PRODUCT_CATEGORIES.filter((c) => c.line === "commercial");
  const householdCats = PRODUCT_CATEGORIES.filter((c) => c.line === "household");

  return (
    <footer className="bg-[#071B33] text-slate-300 border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Column 1: Brand & Overview */}
          <div className="lg:col-span-3 space-y-5">
            <Link to="/" className="inline-block">
              <img
                src={ASSETS.logoLight}
                alt="Varioline Intercool"
                referrerPolicy="no-referrer"
                className="h-9 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-sm text-slate-300/85 leading-relaxed">
              Varioline Intercool offers a complete range of commercial and household refrigeration solutions for the food and beverage industry, engineered since 1995 for performance and lowest total cost of ownership.
            </p>
            <div className="flex items-center gap-4 pt-1">
              <a
                href={CONTACT_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-white/80 hover:text-[#DDF3FC] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-white/25" aria-hidden="true">·</span>
              <a
                href={CONTACT_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-white/80 hover:text-[#DDF3FC] transition-colors"
              >
                <span>Facebook</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "Sustainability", to: "/sustainability" },
                { label: "Services (VSERVE)", to: "/services" },
                { label: "Suppliers", to: "/suppliers" },
                { label: "Careers", to: "/careers" },
                { label: "Contact Us", to: "/contact" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-300/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Commercial Products */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm text-white mb-4">
              Commercial
            </h3>
            <ul className="space-y-2.5 text-sm">
              {commercialCats.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/products?category=${cat.slug}`}
                    className="text-slate-300/80 hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Household & Services */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="font-display font-semibold text-sm text-white mb-4">
                Household
              </h3>
              <ul className="space-y-2.5 text-sm">
                {householdCats.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      to={`/products?category=${cat.slug}`}
                      className="text-slate-300/80 hover:text-white transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm text-white mb-3">
                After-Sales Services
              </h3>
              <ul className="space-y-2 text-xs text-slate-300/75">
                {SERVICES_LIST.slice(0, 4).map((svc) => (
                  <li key={svc.slug}>
                    <Link to="/services" className="hover:text-white transition-colors">
                      {svc.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 5: Offices & Contact */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="font-display font-semibold text-sm text-white mb-4">
                Head Office &amp; Factory
              </h3>
              <div className="space-y-2.5 text-sm text-slate-300/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#1689D5] shrink-0 mt-0.5" />
                  <span>{CONTACT_INFO.headOffice.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#1689D5] shrink-0" />
                  <a
                    href={`tel:${CONTACT_INFO.headOffice.phone}`}
                    className="hover:text-white transition-colors font-mono text-xs tabular-nums"
                  >
                    {CONTACT_INFO.headOffice.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#1689D5] shrink-0" />
                  <a
                    href={`mailto:${CONTACT_INFO.headOffice.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {CONTACT_INFO.headOffice.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10">
              <p className="font-display font-semibold text-xs text-white mb-1.5">
                Regional Sales Offices
              </p>
              <p className="text-xs text-slate-300/75 leading-relaxed">
                Lahore · Rawalpindi · Faisalabad · Karachi
              </p>
              <p className="text-xs text-[#DDF3FC] font-mono tabular-nums mt-1.5">
                Helpline: {CONTACT_INFO.helpline}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} Varioline Intercool Pakistan (Pvt.) Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/products" className="hover:text-white transition-colors">
              Product Catalogue
            </Link>
            <span className="text-white/20" aria-hidden="true">·</span>
            <Link to="/suppliers" className="hover:text-white transition-colors">
              Business Ethics Policy
            </Link>
            <span className="text-white/20" aria-hidden="true">·</span>
            <Link to="/contact" className="hover:text-white transition-colors">
              Offices &amp; Inquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
