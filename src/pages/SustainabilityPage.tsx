import React from "react";
import { FileDown, Leaf, ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "../lib/router";
import { SafeImage } from "../components/SafeImage";
import {
  ASSETS,
  OFFICIAL_DOCUMENTS,
  SUSTAINABILITY_TECHNOLOGIES,
} from "../data/siteData";

export function SustainabilityPage() {
  return (
    <div className="pt-[76px]">
      {/* Hero */}
      <section className="bg-[#071B33] text-white py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#DDF3FC]">
              <Leaf className="w-4 h-4 text-[#1689D5]" />
              <span>Sustainability &amp; Corporate Responsibility</span>
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.08] text-white">
              Devoted to Environmentally Responsible Cooling.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Varioline Intercool is devoted to promoting sustainability. Concern for the environment and supporting a broader sustainability agenda are integral to our professional activities and to the management of this organization. It is our aim to follow and promote good sustainability policy and practice to reduce the environmental impacts of all activities carried out by us.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/15 bg-[#123E66]">
              <SafeImage
                src={ASSETS.officialSustainabilityBanner}
                alt="Varioline Intercool environmental stewardship and sustainable refrigeration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Energy-Efficient Component Technology */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-14 space-y-3">
            <p className="text-sm font-semibold text-[#1689D5]">
              Our Technology
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#071B33]">
              Maximizing Energy Efficiency &amp; Lowering Impact
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Varioline Intercool partners with leading brands to research and develop components that maximize energy efficiencies of our products while reducing their environmental impact.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUSTAINABILITY_TECHNOLOGIES.map((tech, idx) => (
              <div
                key={tech.title}
                className="p-6 rounded-xl bg-[#F4F7FA] border border-slate-200/80 space-y-3"
              >
                <span className="font-mono text-xs font-semibold text-[#1689D5]">
                  0{idx + 1}.
                </span>
                <h3 className="font-display font-bold text-lg text-[#071B33]">
                  {tech.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LCCP & Total Cost of Ownership */}
      <section className="py-20 lg:py-24 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-[#1689D5]">
              Total Cost of Ownership
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#071B33] leading-tight">
              Life Cycle Cost Projection (LCCP)
            </h2>
            <p className="text-base text-[#202B36]/85 leading-relaxed">
              Life Cycle Cost Projection (LCCP) is globally considered the most comprehensive measurement system to calculate and document the environmental impact of cooling systems.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              At Varioline Intercool, combining ecological refrigerant gases with high-efficiency components allows us to obtain the least environmental impact measured through Life Cycle Cost Projection (LCCP)—aligning environmental stewardship with our mission to deliver the lowest total cost of ownership.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-xl border border-slate-200 p-8 lg:p-10 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1689D5]">
                  Responsible Operations &amp; Supply Chain
                </p>
                <h3 className="font-display font-bold text-2xl text-[#071B33]">
                  Integrated Environmental &amp; Ethical Governance
                </h3>
              </div>

              <div className="divide-y divide-slate-100">
                <div className="py-4">
                  <p className="font-display font-semibold text-sm text-[#071B33]">
                    Responsible Manufacturing (ISO 14001 &amp; ISO 45001)
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    Certified environmental and occupational health &amp; safety management systems across our manufacturing operations.
                  </p>
                </div>
                <div className="py-4">
                  <p className="font-display font-semibold text-sm text-[#071B33]">
                    Sustainable Sourcing &amp; Supply Chain (Sedex)
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    Engaging ethical suppliers who share our social responsibility and environmental targets across the value chain.
                  </p>
                </div>
                <div className="py-4">
                  <p className="font-display font-semibold text-sm text-[#071B33]">
                    End-of-Life Appliance Disposal
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    Orderly retirement and compliant disposal of worn-out commercial refrigeration equipment via VSERVE.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Policy Documents */}
      <section className="py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#1689D5] mb-2">
              Official Resources
            </p>
            <h2 className="font-display font-bold text-3xl text-[#071B33]">
              Sustainability Policy &amp; Supporting Documents
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              OFFICIAL_DOCUMENTS.sustainabilityBrochure,
              OFFICIAL_DOCUMENTS.sustainabilityPolicy,
            ].map((doc) => (
              <a
                key={doc.url}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-7 rounded-xl bg-[#F4F7FA] border border-slate-200 hover:border-[#1689D5] transition-colors flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#071B33] text-white flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-base text-[#071B33] group-hover:text-[#1689D5] transition-colors">
                      {doc.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Official Varioline Intercool corporate publication · Opens PDF
                    </p>
                  </div>
                </div>
                <FileDown className="w-5 h-5 text-[#123E66] group-hover:text-[#1689D5] shrink-0" />
              </a>
            ))}
          </div>

          <div className="mt-12 pt-10 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Interested in our supplier sustainability expectations and ethics standards?
            </p>
            <Link
              to="/suppliers"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123E66] hover:text-[#1689D5]"
            >
              <span>Visit Suppliers &amp; Ethics</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
