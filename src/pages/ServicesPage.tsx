import React, { useState } from "react";
import {
  GraduationCap,
  Truck,
  ShieldCheck,
  Wrench,
  RefreshCw,
  Recycle,
  Check,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { SafeImage } from "../components/SafeImage";
import {
  ASSETS,
  CONTACT_INFO,
  SERVICES_LIST,
  VSERVE_BENEFITS,
  VSERVE_EXPECTATIONS,
} from "../data/siteData";

const ICONS = [GraduationCap, Truck, ShieldCheck, Wrench, RefreshCw, Recycle];

export function ServicesPage() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [serviceType, setServiceType] = useState(SERVICES_LIST[0].title);
  const [unitsCount, setUnitsCount] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/service-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          city: city.trim(),
          serviceType,
          unitsCount: unitsCount.trim(),
          message: message.trim(),
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit service enquiry.");
      } else {
        setReferenceId(data.referenceId);
      }
    } catch {
      setError("Network error while submitting enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pt-[76px]">
      {/* Hero */}
      <section className="bg-[#071B33] text-white py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-semibold text-[#DDF3FC]">
              After-Sales Technical Services · VSERVE
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.08] text-white">
              Reliable Field Support for Every Stage of Equipment Life.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Varioline Intercool offers post-sales services to ensure smooth operation and a dependable experience for our customers. Standard operating procedures complying with health, safety, and environmental regulations—coupled with rigorous training of our extensive service network personnel—ensure quality and efficient support.
            </p>
            <p className="text-xs text-slate-400">
              Note: Service availability may vary by location. National Helpline:{" "}
              <span className="font-mono text-[#DDF3FC] tabular-nums">
                {CONTACT_INFO.helpline}
              </span>
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/15 bg-[#123E66]">
              <SafeImage
                src={ASSETS.servicesTechnician}
                alt="VSERVE refrigeration technician conducting preventive maintenance diagnostics"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated 6 Services Grid */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-semibold text-[#1689D5] mb-2">
              Service Capabilities
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#071B33]">
              Six End-to-End After-Sales Programs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_LIST.map((svc, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div
                  key={svc.slug}
                  className="p-8 rounded-xl bg-[#F4F7FA] border border-slate-200/80 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#1689D5]">
                        {svc.index}.
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#123E66]">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#071B33]">
                      {svc.title}
                    </h3>
                    <p className="text-sm font-medium text-[#123E66]">
                      {svc.summary}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {svc.details}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-200/80">
                    <button
                      type="button"
                      onClick={() => {
                        setServiceType(svc.title);
                        document
                          .getElementById("service-enquiry-form")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-xs font-semibold text-[#1689D5] hover:text-[#071B33] transition-colors cursor-pointer"
                    >
                      Request {svc.title} &rarr;
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VSERVE Value Proposition (Verified Original Content) */}
      <section className="py-20 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-slate-200 p-8 lg:p-10">
            <p className="text-xs font-semibold text-[#1689D5] mb-2">
              VSERVE Standards
            </p>
            <h2 className="font-display font-bold text-2xl text-[#071B33] mb-6">
              What You Should Expect from VSERVE
            </h2>
            <ul className="space-y-4">
              {VSERVE_EXPECTATIONS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#202B36]">
                  <Check className="w-4 h-4 text-[#1689D5] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#071B33] text-white rounded-xl p-8 lg:p-10">
            <p className="text-xs font-semibold text-[#DDF3FC] mb-2">
              Business Outcomes
            </p>
            <h2 className="font-display font-bold text-2xl text-white mb-6">
              What VSERVE Can Do for You
            </h2>
            <ul className="space-y-4">
              {VSERVE_BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
                  <Check className="w-4 h-4 text-[#1689D5] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Service Enquiry Form */}
      <section id="service-enquiry-form" className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-sm font-semibold text-[#1689D5]">
              Schedule Field Support
            </p>
            <h2 className="font-display font-bold text-3xl text-[#071B33] leading-tight">
              Submit a Service Enquiry
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Whether you need fleet-wide preventive maintenance, emergency corrective repair, installation scheduling, or unit refurbishment, our VSERVE dispatch coordinators will respond with service availability for your region.
            </p>
            <div className="pt-4 border-t border-slate-200 space-y-2 text-sm">
              <p className="text-slate-500">Direct Service Helpline</p>
              <p className="font-mono font-semibold text-lg text-[#071B33] tabular-nums">
                {CONTACT_INFO.helpline}
              </p>
              <p className="text-slate-500 pt-2">Head Office Desk</p>
              <p className="font-mono text-sm text-[#123E66] tabular-nums">
                {CONTACT_INFO.headOffice.phone} · {CONTACT_INFO.headOffice.email}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#F4F7FA] rounded-xl border border-slate-200 p-7 sm:p-9">
              {referenceId ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#071B33]">
                    Service Request Logged
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, {name}. Your request for{" "}
                    <span className="font-semibold text-[#071B33]">{serviceType}</span>{" "}
                    has been routed to our VSERVE operations desk.
                  </p>
                  <p className="font-mono text-xs text-[#123E66] bg-white border border-slate-200 inline-block px-3.5 py-1.5 rounded">
                    Reference: {referenceId}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setReferenceId(null);
                        setMessage("");
                      }}
                      className="text-sm font-semibold text-[#1689D5] hover:text-[#071B33] cursor-pointer"
                    >
                      Submit another service enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  {error && (
                    <div className="flex items-start gap-2.5 p-3.5 rounded-md bg-red-50 border border-red-200 text-sm text-red-800">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                        Company / Retail Chain *
                      </label>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-1">
                      <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                        City / Region *
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g., Lahore"
                        className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                        Service Required *
                      </label>
                      <select
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                      >
                        {SERVICES_LIST.map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-1">
                      <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                        Equipment Units
                      </label>
                      <input
                        type="text"
                        value={unitsCount}
                        onChange={(e) => setUnitsCount(e.target.value)}
                        placeholder="e.g., 15 coolers"
                        className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                      Service Details *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe equipment models, service location, or maintenance requirements..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold rounded-md bg-[#1689D5] text-white hover:bg-[#123E66] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? "Submitting..." : "Submit Service Enquiry"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
