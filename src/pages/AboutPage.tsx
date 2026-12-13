import React from "react";
import { ArrowRight, Globe2, ShieldCheck } from "lucide-react";
import { Link } from "../lib/router";
import { SafeImage } from "../components/SafeImage";
import {
  ASSETS,
  CERTIFICATIONS,
  CORE_VALUES,
  VERIFIED_FACTS,
} from "../data/siteData";

export function AboutPage() {
  return (
    <div className="pt-[76px]">
      {/* Page Hero */}
      <section className="bg-[#071B33] text-white py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-semibold text-[#DDF3FC]">About Varioline Intercool</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.08] text-white">
              Pioneering Commercial &amp; Household Refrigeration Since 1995.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Varioline Intercool offers a complete range of refrigeration solutions for the food and beverage industry globally, combining a 600,000 sq. ft. manufacturing footprint with continuous component innovation and international compliance certifications.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/15 bg-[#123E66]">
              <SafeImage
                src={ASSETS.heroManufacturing}
                alt="Varioline Intercool industrial refrigeration manufacturing plant"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="p-8 lg:p-10 rounded-xl bg-[#F4F7FA] border border-slate-200/80 space-y-4">
              <p className="font-mono text-xs font-semibold text-[#1689D5]">01 · Corporate Vision</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#071B33] leading-snug">
                “To be the market leader and the preferred choice of customers”.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Guiding our commercial product portfolio, international export growth, and long-term relationships with global beverage, dairy, and food service partners.
              </p>
            </div>

            <div className="p-8 lg:p-10 rounded-xl bg-[#071B33] text-white space-y-4">
              <p className="font-mono text-xs font-semibold text-[#DDF3FC]">02 · Corporate Mission</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white leading-snug">
                “Varioline aims to supply quality products while ensuring lowest total cost of ownership”.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Delivered through efficient manufacturing, energy-conscious cooling engineering, and reliable field support through VSERVE.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 lg:py-24 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-semibold text-[#1689D5] mb-2">Our Beliefs</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#071B33]">
              Core Values That Define How We Engineer &amp; Serve
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CORE_VALUES.map((val) => (
              <div
                key={val.title}
                className="bg-white rounded-xl border border-slate-200 p-7 flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#1689D5]">
                    {val.index}.
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#071B33] mt-3 mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documented Capabilities & Scale */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-semibold text-[#1689D5]">
                  Manufacturing &amp; Market Footprint
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#071B33] leading-tight">
                  Verified Industrial Capacity Built Over Three Decades
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  As a pioneer in commercial refrigeration in Pakistan, Varioline Intercool integrates sheet-metal fabrication, foaming, assembly, thermal testing, and after-sales field servicing under a unified quality management framework.
                </p>
              </div>
              <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3]">
                <SafeImage
                  src={ASSETS.officialAboutHero}
                  alt="Varioline Intercool corporate facility and refrigeration showcase"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 content-start">
              {VERIFIED_FACTS.map((fact, idx) => (
                <div
                  key={fact.label}
                  className="p-6 rounded-xl bg-[#F4F7FA] border border-slate-200/75 flex flex-col justify-between"
                >
                  <span className="font-mono text-xs text-slate-400">
                    0{idx + 1}
                  </span>
                  <div className="mt-5">
                    <p className="font-mono font-semibold text-2xl text-[#071B33] tabular-nums">
                      {fact.value}
                    </p>
                    <p className="text-sm text-slate-600 mt-1">{fact.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Official Company & Product Certifications */}
      <section className="py-20 lg:py-24 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-14">
          <div className="max-w-3xl space-y-3">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#1689D5]">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Standards</span>
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#071B33]">
              Company &amp; Product Certifications
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Varioline Intercool is certified by reputable international organizations, and these certifications reflect the quality standards we maintain across our manufacturing management systems and exported product lines.
            </p>
          </div>

          <div className="space-y-10">
            {/* Company Certifications */}
            <div>
              <h3 className="font-display font-semibold text-lg text-[#071B33] mb-5">
                Company Management &amp; Supply Chain Certifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {CERTIFICATIONS.company.map((cert) => (
                  <div
                    key={cert.name}
                    className="bg-white rounded-xl border border-slate-200 p-6 flex items-center gap-5"
                  >
                    <div className="w-24 h-20 shrink-0 flex items-center justify-center bg-[#F4F7FA] rounded-lg p-2">
                      <SafeImage
                        src={cert.image}
                        alt={cert.name}
                        fallbackTitle={cert.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="font-display font-bold text-base text-[#071B33]">
                        {cert.name}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Certifications */}
            <div>
              <h3 className="font-display font-semibold text-lg text-[#071B33] mb-5">
                Product Compliance Marks
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {CERTIFICATIONS.product.map((cert) => (
                  <div
                    key={cert.name}
                    className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col items-center text-center"
                  >
                    <div className="w-24 h-20 flex items-center justify-center mb-4">
                      <SafeImage
                        src={cert.image}
                        alt={cert.name}
                        fallbackTitle={cert.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <p className="font-display font-bold text-base text-[#071B33]">
                      {cert.name}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#1689D5]">
              <Globe2 className="w-4 h-4" />
              <span>Global Presence</span>
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#071B33] leading-tight">
              Exporting Refrigeration Equipment to 15 Countries
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Alongside holding over 80% share in the local commercial refrigeration market, Varioline Intercool exports commercial coolers, freezers, and food-service cabinets to 15 countries, meeting CE, NOM, SABS, and SASO regional technical requirements.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#1689D5] text-white hover:bg-[#123E66] transition-colors"
              >
                <span>Explore Product Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md border border-slate-300 text-[#071B33] hover:bg-[#F4F7FA] transition-colors"
              >
                <span>Contact Export Team</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6">
              <SafeImage
                src={ASSETS.officialGlobalMap}
                alt="Varioline Intercool international export presence map"
                fallbackTitle="Global Export Footprint — 15 Countries"
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
