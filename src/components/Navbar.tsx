import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, Menu, X, ArrowRight, Phone } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useRouter } from "../lib/router";
import { ASSETS, CONTACT_INFO, PRODUCT_CATEGORIES } from "../data/siteData";

export function Navbar() {
  const { pathname } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimeout = useRef<number | null>(null);

  const isHome = pathname === "/";
  const isSolid = !isHome || scrolled || megaOpen || mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const commercialCats = PRODUCT_CATEGORIES.filter((c) => c.line === "commercial");
  const householdCats = PRODUCT_CATEGORIES.filter((c) => c.line === "household");

  const openMega = () => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    closeTimeout.current = window.setTimeout(() => setMegaOpen(false), 140);
  };

  const navLinkClass = (active: boolean) =>
    `relative text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 ${
      isSolid
        ? active
          ? "text-[#1689D5]"
          : "text-[#202B36] hover:text-[#1689D5]"
        : active
        ? "text-[#DDF3FC]"
        : "text-white/90 hover:text-white"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isSolid
          ? "bg-white/96 backdrop-blur-md border-b border-slate-200/80 shadow-[0_2px_16px_rgba(7,27,51,0.05)]"
          : "bg-gradient-to-b from-[#071B33]/80 via-[#071B33]/40 to-transparent"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          aria-label="Varioline Intercool Home"
        >
          <img
            src={ASSETS.logoLight}
            alt="Varioline Intercool"
            className={`h-9 sm:h-11 w-auto object-contain transition-all duration-200 ${
              isSolid ? "" : "brightness-0 invert"
            }`}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
          <span
            className={`font-display font-bold text-base tracking-tight sr-only ${
              isSolid ? "text-[#071B33]" : "text-white"
            }`}
          >
            Varioline Intercool
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          className="hidden xl:flex items-center gap-6"
          aria-label="Primary Navigation"
        >
          <Link to="/" className={navLinkClass(pathname === "/")}>
            Home
          </Link>
          <Link to="/about" className={navLinkClass(pathname === "/about")}>
            About Us
          </Link>

          {/* Products Mega Menu Trigger */}
          <div
            ref={megaRef}
            className="relative"
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
          >
            <button
              type="button"
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              className={`flex items-center gap-1 cursor-pointer ${navLinkClass(
                pathname.startsWith("/products")
              )}`}
            >
              <span>Products</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  megaOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          <Link
            to="/sustainability"
            className={navLinkClass(pathname === "/sustainability")}
          >
            Sustainability
          </Link>
          <Link
            to="/services"
            className={navLinkClass(pathname === "/services")}
          >
            Services
          </Link>
          <Link
            to="/suppliers"
            className={navLinkClass(pathname === "/suppliers")}
          >
            Suppliers
          </Link>
          <Link to="/careers" className={navLinkClass(pathname === "/careers")}>
            Careers
          </Link>
          <Link to="/contact" className={navLinkClass(pathname === "/contact")}>
            Contact Us
          </Link>
        </nav>

        {/* Zone 3: Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/products"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#1689D5] text-white hover:bg-[#123E66] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Explore Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className={`xl:hidden w-11 h-11 flex items-center justify-center rounded-md transition-colors cursor-pointer ${
              isSolid
                ? "text-[#071B33] hover:bg-slate-100"
                : "text-white hover:bg-white/10"
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Products Mega Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
            className="hidden xl:block absolute left-0 right-0 top-[76px] bg-white border-b border-slate-200 shadow-[0_24px_48px_rgba(7,27,51,0.12)]"
          >
            <div className="max-w-[1360px] mx-auto px-8 py-8 grid grid-cols-12 gap-8">
              {/* Commercial Column */}
              <div className="col-span-7 border-r border-slate-100 pr-8">
                <div className="flex items-baseline justify-between mb-4">
                  <Link
                    to="/products?line=commercial"
                    className="font-display font-bold text-sm text-[#071B33] hover:text-[#1689D5] transition-colors"
                  >
                    Commercial Refrigeration
                  </Link>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    73 Models · 8 Categories
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                  {commercialCats.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/products?category=${cat.slug}`}
                      className="group flex items-center justify-between py-2.5 px-3 rounded-md hover:bg-[#F4F7FA] transition-colors"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#071B33] group-hover:text-[#1689D5] transition-colors">
                          {cat.name}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-slate-400 group-hover:text-[#123E66] tabular-nums">
                        {cat.count}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Household Column */}
              <div className="col-span-3 border-r border-slate-100 pr-6">
                <div className="flex items-baseline justify-between mb-4">
                  <Link
                    to="/products?line=household"
                    className="font-display font-bold text-sm text-[#071B33] hover:text-[#1689D5] transition-colors"
                  >
                    Household Appliances
                  </Link>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    15 Models
                  </span>
                </div>
                <div className="space-y-2">
                  {householdCats.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/products?category=${cat.slug}`}
                      className="group flex items-center justify-between py-2.5 px-3 rounded-md hover:bg-[#F4F7FA] transition-colors"
                    >
                      <p className="text-sm font-medium text-[#071B33] group-hover:text-[#1689D5] transition-colors">
                        {cat.name}
                      </p>
                      <span className="font-mono text-xs text-slate-400 group-hover:text-[#123E66] tabular-nums">
                        {cat.count}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Catalogue Quick Action Column */}
              <div className="col-span-2 flex flex-col justify-between">
                <div>
                  <p className="font-display font-semibold text-sm text-[#071B33] mb-2">
                    Complete Catalogue
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    Search, filter, and compare specifications across all 88 verified refrigeration models.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <Link
                    to="/products"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md bg-[#071B33] text-white hover:bg-[#123E66] transition-colors whitespace-nowrap"
                  >
                    <span>Browse All 88 Models</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium rounded-md border border-slate-200 text-[#071B33] hover:bg-[#F4F7FA] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#1689D5]" />
                    <span>Sales Support</span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="xl:hidden bg-white border-b border-slate-200 max-h-[calc(100vh-76px)] overflow-y-auto"
          >
            <div className="px-6 py-6 space-y-1">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block py-3 text-base font-medium text-[#071B33] border-b border-slate-100"
                >
                  {item.label}
                </Link>
              ))}

              {/* Expandable Products Section */}
              <div className="border-b border-slate-100">
                <button
                  type="button"
                  onClick={() => setMobileProductsExpanded((p) => !p)}
                  className="w-full flex items-center justify-between py-3 text-base font-medium text-[#071B33] cursor-pointer"
                >
                  <span>Products (88 Models)</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileProductsExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileProductsExpanded && (
                  <div className="pb-4 pl-3 space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-[#123E66] mb-2">
                        Commercial (73)
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {commercialCats.map((cat) => (
                          <Link
                            key={cat.slug}
                            to={`/products?category=${cat.slug}`}
                            className="text-sm text-slate-600 hover:text-[#1689D5] py-1"
                          >
                            {cat.name} ({cat.count})
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#123E66] mb-2">
                        Household (15)
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {householdCats.map((cat) => (
                          <Link
                            key={cat.slug}
                            to={`/products?category=${cat.slug}`}
                            className="text-sm text-slate-600 hover:text-[#1689D5] py-1"
                          >
                            {cat.name} ({cat.count})
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {[
                { label: "Sustainability", to: "/sustainability" },
                { label: "Services", to: "/services" },
                { label: "Suppliers", to: "/suppliers" },
                { label: "Careers", to: "/careers" },
                { label: "Contact Us", to: "/contact" },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block py-3 text-base font-medium text-[#071B33] border-b border-slate-100"
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-4 space-y-3">
                <Link
                  to="/products"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-[#1689D5] text-white"
                >
                  <span>Explore All Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-xs text-slate-500 text-center">
                  Sales Helpline: {CONTACT_INFO.helpline}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
