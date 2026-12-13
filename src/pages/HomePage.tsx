import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  GraduationCap,
  Truck,
  ShieldCheck,
  Wrench,
  RefreshCw,
  Recycle,
  Leaf,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "../lib/router";
import { SafeImage } from "../components/SafeImage";
import {
  ASSETS,
  CLIENT_LOGOS,
  HERO_SLIDES,
  PRODUCT_CATEGORIES,
  SERVICES_LIST,
  SUSTAINABILITY_TECHNOLOGIES,
  VERIFIED_FACTS,
  WHY_VARIOLINE,
} from "../data/siteData";

const SERVICE_ICONS = [
  GraduationCap,
  Truck,
  ShieldCheck,
  Wrench,
  RefreshCw,
  Recycle,
];

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [videoMode, setVideoMode] = useState(false);
  const [categoryTab, setCategoryTab] = useState<"commercial" | "household">("commercial");
  const [clientView, setClientView] = useState<"grid" | "marquee">("grid");

  useEffect(() => {
    if (videoMode) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [videoMode]);

  const currentSlide = HERO_SLIDES[slideIdx];
  const visibleCategories = PRODUCT_CATEGORIES.filter((c) => c.line === categoryTab);

  return (
    <div>
      {/* 1. FULL-SCREEN HERO SLIDER */}
      <section
        aria-label="Hero showcase"
        className="relative h-screen min-h-[640px] max-h-[920px] w-full overflow-hidden bg-[#071B33]"
      >
        {videoMode ? (
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            poster={ASSETS.heroManufacturing}
          >
            <source src={ASSETS.heroVideo} type="video/mp4" />
          </video>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0.2, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.2 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <SafeImage
                src={currentSlide.image}
                alt={currentSlide.alt}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        )}

        {/* Measured High-Contrast Editorial Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071B33]/92 via-[#071B33]/65 to-[#071B33]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#071B33]/80 via-transparent to-[#071B33]/35"
          aria-hidden="true"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 h-full max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col justify-between pt-28 pb-10">
          <div className="my-auto max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={videoMode ? "video" : currentSlide.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-sm font-medium text-[#DDF3FC] tracking-wide mb-4">
                  {videoMode
                    ? "Varioline Intercool · Manufacturing Overview"
                    : currentSlide.kicker}
                </p>
                <h1 className="font-display font-bold text-white leading-[1.06] tracking-[-0.03em] text-[clamp(2.35rem,4.8vw,4.25rem)] mb-6">
                  {videoMode
                    ? "Engineering Cooling. Powering Possibilities."
                    : currentSlide.headline}
                </h1>
                <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-2xl mb-9">
                  {videoMode
                    ? "Advanced commercial and household refrigeration solutions engineered since 1995 for performance, reliability, and lowest total cost of ownership."
                    : currentSlide.subheadline}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold rounded-md bg-[#1689D5] text-white hover:bg-[#123E66] transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>Explore Our Products</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-md bg-white/10 text-white border border-white/25 hover:bg-white/20 backdrop-blur-xs transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>Discover Varioline</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Hero Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/15">
            {/* Slide Indicators */}
            <div className="flex items-center gap-6">
              {HERO_SLIDES.map((slide, idx) => {
                const active = !videoMode && idx === slideIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      setVideoMode(false);
                      setSlideIdx(idx);
                    }}
                    className={`group text-left cursor-pointer transition-opacity ${
                      active ? "opacity-100" : "opacity-55 hover:opacity-85"
                    }`}
                  >
                    <span className="block font-mono text-xs text-[#DDF3FC] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="hidden md:block text-xs font-medium text-white mt-0.5 max-w-[160px] truncate">
                      {slide.kicker}
                    </span>
                    <span
                      className={`block h-0.5 mt-2 transition-all duration-300 ${
                        active ? "w-full bg-[#1689D5]" : "w-8 bg-white/30"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Arrows & Ambient Video Toggle */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setVideoMode((v) => !v)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                {videoMode ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Photo Slides</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Facility Film</span>
                  </>
                )}
              </button>

              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => {
                  setVideoMode(false);
                  setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
                }}
                className="w-10 h-10 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => {
                  setVideoMode(false);
                  setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
                }}
                className="w-10 h-10 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION + VERIFIED PROOF BAND */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-sm font-semibold text-[#1689D5]">
                  About Varioline Intercool
                </p>
                <h2 className="font-display font-bold text-[#071B33] text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12]">
                  Engineering Excellence in Refrigeration.
                </h2>
                <p className="text-base text-[#202B36]/85 leading-relaxed">
                  Varioline Intercool offers a complete range of refrigeration solutions for the food and beverage industry globally. Having a diverse portfolio of commercial and household products and post-sales services, Varioline is one of the leading brands in the industry.
                </p>
                <p className="text-base text-[#202B36]/80 leading-relaxed">
                  Manufacturing since 1995 across a 600,000 sq. ft. facility, we continue to grow in markets served through efficient manufacturing capability and continuous focus on researching environmentally friendly, energy-efficient components and developing attractive product designs.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6 border-t border-slate-200">
                <div className="pt-5">
                  <p className="text-xs font-medium text-slate-500 mb-1">Our Mission</p>
                  <p className="text-sm font-medium text-[#071B33] max-w-md">
                    “Varioline aims to supply quality products while ensuring lowest total cost of ownership.”
                  </p>
                </div>
                <div className="pt-5">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#071B33] text-white hover:bg-[#123E66] transition-colors whitespace-nowrap"
                  >
                    <span>Discover More</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-[#F4F7FA]">
                <SafeImage
                  src={ASSETS.aboutLab}
                  alt="Varioline Intercool refrigeration research, testing, and thermal engineering laboratory"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Verified Industrial Capability Strip (Directly Adjacent to Company Claim) */}
          <div className="mt-16 pt-12 border-t border-slate-200">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-8">
              {VERIFIED_FACTS.map((fact) => (
                <div key={fact.label} className="space-y-1">
                  <p className="font-mono font-semibold text-xl sm:text-2xl text-[#071B33] tabular-nums tracking-tight">
                    {fact.value}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500">{fact.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCT CATEGORIES */}
      <section className="py-20 lg:py-28 bg-[#F4F7FA] border-y border-slate-200/80">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#1689D5] mb-3">
                Complete Product Portfolio
              </p>
              <h2 className="font-display font-bold text-[#071B33] text-3xl sm:text-4xl leading-tight">
                88 Refrigeration Models Across Commercial &amp; Household Lines
              </h2>
            </div>

            {/* Interactive Segmented Category Switcher */}
            <div
              className="inline-flex items-center p-1 bg-white rounded-lg border border-slate-200 self-start md:self-auto"
              role="tablist"
              aria-label="Product line filter"
            >
              <button
                type="button"
                role="tab"
                aria-selected={categoryTab === "commercial"}
                onClick={() => setCategoryTab("commercial")}
                className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  categoryTab === "commercial"
                    ? "bg-[#071B33] text-white"
                    : "text-slate-600 hover:text-[#071B33]"
                }`}
              >
                Commercial (73)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={categoryTab === "household"}
                onClick={() => setCategoryTab("household")}
                className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  categoryTab === "household"
                    ? "bg-[#071B33] text-white"
                    : "text-slate-600 hover:text-[#071B33]"
                }`}
              >
                Household (15)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/products?category=${cat.slug}`}
                className="group bg-white rounded-xl border border-slate-200/90 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1689D5]/60 hover:shadow-[0_14px_30px_rgba(7,27,51,0.08)]"
              >
                <div className="aspect-[4/3] bg-white p-6 flex items-center justify-center border-b border-slate-100 overflow-hidden">
                  <SafeImage
                    src={cat.image}
                    alt={`Varioline Intercool ${cat.name}`}
                    fallbackTitle={cat.name}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="capitalize">{cat.line}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {cat.count} {cat.count === 1 ? "Model" : "Models"}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#071B33] group-hover:text-[#1689D5] transition-colors mb-2">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#123E66] group-hover:text-[#1689D5] transition-colors">
                    <span>Explore Products</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-md border border-[#071B33] text-[#071B33] hover:bg-[#071B33] hover:text-white transition-colors"
            >
              <span>View Complete 88-Product Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE VARIOLINE */}
      <section className="py-20 lg:py-28 bg-[#071B33] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-sm font-semibold text-[#DDF3FC]">
                Why Choose Varioline
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-white">
                Engineered Around Durability, Efficiency &amp; Value.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Every commercial cooler, freezer, and household unit is developed to deliver dependable thermal performance while minimizing total ownership cost across its operating lifecycle.
              </p>
              <div className="pt-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#DDF3FC] hover:text-white transition-colors"
                >
                  <span>Review Certifications &amp; Capabilities</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
              {WHY_VARIOLINE.map((item) => (
                <div
                  key={item.index}
                  className="pt-6 border-t border-white/15 space-y-2.5"
                >
                  <p className="font-mono text-xs text-[#1689D5] font-medium">
                    {item.index}.
                  </p>
                  <h3 className="font-display font-semibold text-lg text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300/85 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLIENTS & PARTNERS (ALL 25 GENUINE OFFICIAL CLIENT LOGOS) */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-[#1689D5] mb-2">
                Clients &amp; Partners
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#071B33]">
                Trusted by Leading Beverage, Dairy &amp; Food Brands
              </h2>
            </div>

            <div className="inline-flex items-center p-1 bg-[#F4F7FA] rounded-lg border border-slate-200 self-start">
              <button
                type="button"
                onClick={() => setClientView("grid")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  clientView === "grid"
                    ? "bg-white text-[#071B33] shadow-xs"
                    : "text-slate-600 hover:text-[#071B33]"
                }`}
              >
                Full Directory ({CLIENT_LOGOS.length})
              </button>
              <button
                type="button"
                onClick={() => setClientView("marquee")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  clientView === "marquee"
                    ? "bg-white text-[#071B33] shadow-xs"
                    : "text-slate-600 hover:text-[#071B33]"
                }`}
              >
                Showcase Reel
              </button>
            </div>
          </div>

          {clientView === "grid" ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {CLIENT_LOGOS.map((client) => (
                <div
                  key={client.name}
                  className="h-24 bg-white rounded-lg border border-slate-200/80 px-5 py-3 flex items-center justify-center hover:border-[#1689D5]/50 transition-colors"
                >
                  <SafeImage
                    src={client.image}
                    alt={`${client.name} logo`}
                    fallbackTitle={client.name}
                    className="max-h-14 max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-hidden relative py-4">
              <div className="flex w-max animate-marquee gap-6">
                {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, idx) => (
                  <div
                    key={`${client.name}-${idx}`}
                    className="w-44 h-24 bg-white rounded-lg border border-slate-200/80 px-5 py-3 flex items-center justify-center shrink-0"
                  >
                    <SafeImage
                      src={client.image}
                      alt={`${client.name} logo`}
                      fallbackTitle={client.name}
                      className="max-h-14 max-w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. SUSTAINABILITY PREVIEW */}
      <section className="py-20 lg:py-28 bg-[#F4F7FA]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="h-full min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-white">
                <SafeImage
                  src={ASSETS.officialSustainabilityBanner}
                  alt="Varioline Intercool environmental sustainability and eco-friendly cooling engineering"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#123E66]">
                  <Leaf className="w-4 h-4 text-[#1689D5]" />
                  <span>Sustainability &amp; Environment</span>
                </p>
                <h2 className="font-display font-bold text-[#071B33] text-3xl sm:text-4xl leading-tight">
                  Reducing Environmental Impact Across the Cooling Lifecycle
                </h2>
                <p className="text-base text-[#202B36]/85 leading-relaxed">
                  Concern for the environment and supporting a broader sustainability agenda are integral to our professional activities and to the management of Varioline Intercool. We combine ecological refrigerant gases with high-efficiency components to minimize environmental impact measured through Life Cycle Cost Projection (LCCP).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-slate-200">
                {SUSTAINABILITY_TECHNOLOGIES.slice(0, 6).map((tech) => (
                  <p
                    key={tech.title}
                    className="text-sm font-medium text-[#071B33] py-1"
                  >
                    {tech.title}
                  </p>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/sustainability"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#123E66] text-white hover:bg-[#071B33] transition-colors"
                >
                  <span>Explore Our Sustainability Approach</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SERVICES BY VSERVE PREVIEW */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#1689D5] mb-2">
                After-Sales Support · VSERVE
              </p>
              <h2 className="font-display font-bold text-[#071B33] text-3xl sm:text-4xl leading-tight">
                Comprehensive Field Lifecycle Services
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                Standard operating procedures complying with health, safety, and environmental regulations, backed by trained service technicians across our network.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123E66] hover:text-[#1689D5] transition-colors whitespace-nowrap"
            >
              <span>All VSERVE Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {SERVICES_LIST.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <Link
                  key={service.slug}
                  to="/services"
                  className="group pt-6 border-t border-slate-200 hover:border-[#1689D5] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-semibold text-[#1689D5]">
                        {service.index}.
                      </span>
                      <Icon className="w-5 h-5 text-[#123E66] group-hover:text-[#1689D5] transition-colors" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#071B33] group-hover:text-[#1689D5] transition-colors mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#123E66] group-hover:text-[#1689D5]">
                    <span>Learn more</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FINAL CALL TO ACTION */}
      <section className="py-20 bg-[#123E66] text-white relative overflow-hidden">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(22,137,213,0.35),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight mb-3">
              Looking for the Right Refrigeration Solution?
            </h2>
            <p className="text-base text-[#DDF3FC]/90 leading-relaxed">
              Connect with our team to discover refrigeration solutions that meet your business requirements.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-md bg-white text-[#071B33] hover:bg-[#DDF3FC] transition-colors whitespace-nowrap"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-md border border-white/30 text-white hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <span>Explore Products</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
