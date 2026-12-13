import React, { useState } from "react";
import {
  FileDown,
  Handshake,
  ShieldCheck,
  Send,
  CheckCircle2,
  AlertCircle,
  Upload,
} from "lucide-react";
import { OFFICIAL_DOCUMENTS } from "../data/siteData";

const SUPPLIER_CATEGORIES = [
  "Compressors & Cooling Systems",
  "Glass Doors & Thermal Insulation",
  "Electronic Motors & Energy Management",
  "Sheet Metal & Fabrication Materials",
  "Electrical, LED & Harness Components",
  "Packaging, Logistics & Fleet Services",
  "Other Industrial Supplies",
];

export function SuppliersPage() {
  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState(SUPPLIER_CATEGORIES[0]);
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState<{
    name: string;
    size: number;
    type: string;
  } | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setAttachment(null);
      return;
    }
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!["pdf", "doc", "docx"].includes(ext)) {
      setError("Company profile attachment must be a PDF, DOC, or DOCX file.");
      e.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Attachment must be smaller than 5 MB.");
      e.target.value = "";
      return;
    }
    setAttachment({ name: file.name, size: file.size, type: file.type });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/supplier-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: companyName.trim(),
          contactPerson: contactPerson.trim(),
          email: email.trim(),
          phone: phone.trim(),
          category,
          companyWebsite: companyWebsite.trim(),
          message: message.trim(),
          attachmentName: attachment?.name || "",
          attachmentSize: attachment?.size || 0,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit supplier enquiry.");
      } else {
        setReferenceId(data.referenceId);
      }
    } catch {
      setError("Network error while submitting supplier enquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pt-[76px]">
      {/* Page Hero */}
      <section className="bg-[#071B33] text-white py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 max-w-4xl">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#DDF3FC] mb-4">
            <Handshake className="w-4 h-4 text-[#1689D5]" />
            <span>Supplier Partnerships &amp; Procurement</span>
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.08] text-white mb-6">
            Doing Business with Varioline Intercool
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Varioline Intercool understands the importance of collaboration in the business world; hence we build professional, principled relationships with suppliers who share our quality standards and social responsibility.
          </p>
        </div>
      </section>

      {/* Core Procurement Principles */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display font-bold text-3xl text-[#071B33]">
              Ethical Selection, Quality Standards &amp; Social Responsibility
            </h2>
            <p className="text-base text-[#202B36]/85 leading-relaxed">
              We, as a company, are well aware of the ethical challenges that the corporate industry faces and realize our social responsibility toward the community. We choose the best suppliers who meet our technical requirements and help our business grow while honoring our duties to society.
            </p>
            <p className="text-base text-[#202B36]/85 leading-relaxed">
              We do not pick suppliers simply because they cost less—we thoroughly evaluate their social standing, ethical principles, and quality systems to ensure alignment. We never compromise on quality and ethical values. Our business partners are selected to uphold our expectations and create lasting value for our clients.
            </p>

            <div className="pt-6 border-t border-slate-200 space-y-3">
              <h3 className="font-display font-bold text-xl text-[#071B33]">
                Working Together – Building Successful Relationships
              </h3>
              <p className="text-base text-slate-600 leading-relaxed">
                We believe collaboration and innovation across our supply chain are critical to delivering our sustainability targets. Together with our suppliers, we aim to create mutual value and work with partners committed to helping deliver our sustainability plan.
              </p>
            </div>
          </div>

          {/* Verified Official Further Resources */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-xl bg-[#F4F7FA] border border-slate-200 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#1689D5] mb-1">
                  Further Resources
                </p>
                <h3 className="font-display font-bold text-xl text-[#071B33]">
                  Official Supplier Policies &amp; Billing Guides
                </h3>
              </div>

              <div className="space-y-3">
                {[
                  {
                    doc: OFFICIAL_DOCUMENTS.businessEthicsPolicy,
                    desc: "Anti-Bribery & Corruption standards governing all vendor relationships.",
                  },
                  {
                    doc: OFFICIAL_DOCUMENTS.howToInvoiceUs,
                    desc: "Official invoicing procedure and accounts payable documentation requirements.",
                  },
                ].map(({ doc, desc }) => (
                  <a
                    key={doc.url}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block p-5 rounded-lg bg-white border border-slate-200 hover:border-[#1689D5] transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-[#123E66] shrink-0 mt-0.5" />
                        <div>
                          <p className="font-display font-semibold text-sm text-[#071B33] group-hover:text-[#1689D5]">
                            {doc.title}
                          </p>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            {desc}
                          </p>
                        </div>
                      </div>
                      <FileDown className="w-4 h-4 text-[#1689D5] shrink-0 mt-0.5" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supplier Enquiry Form */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <div className="mb-10 space-y-2">
            <p className="text-sm font-semibold text-[#1689D5]">
              Supplier Registration
            </p>
            <h2 className="font-display font-bold text-3xl text-[#071B33]">
              Partner with Our Procurement Team
            </h2>
            <p className="text-base text-slate-600">
              Submit your company details, product category, and optional capability profile for review by Varioline Intercool Procurement.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-7 sm:p-10">
            {referenceId ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#071B33]">
                  Supplier Enquiry Submitted
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, {contactPerson}. Your supplier registration for{" "}
                  <span className="font-semibold text-[#071B33]">{companyName}</span>{" "}
                  has been received by our procurement team.
                </p>
                <p className="font-mono text-xs text-[#123E66] bg-[#F4F7FA] inline-block px-3.5 py-1.5 rounded">
                  Reference: {referenceId}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setReferenceId(null);
                      setMessage("");
                      setAttachment(null);
                    }}
                    className="text-sm font-semibold text-[#1689D5] hover:text-[#071B33] cursor-pointer"
                  >
                    Submit another supplier enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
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
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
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
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                      Supplier Category *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                    >
                      {SUPPLIER_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                      Company Website
                    </label>
                    <input
                      type="url"
                      value={companyWebsite}
                      onChange={(e) => setCompanyWebsite(e.target.value)}
                      placeholder="https://example.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                    Company Profile / Certifications Document (Optional · PDF/DOC/DOCX, max 5 MB)
                  </label>
                  <label className="flex items-center justify-between gap-3 px-4 py-3 rounded-md border border-dashed border-slate-300 bg-[#F4F7FA] hover:border-[#1689D5] cursor-pointer transition-colors">
                    <span className="flex items-center gap-2.5 text-sm text-slate-600 truncate">
                      <Upload className="w-4 h-4 text-[#1689D5] shrink-0" />
                      <span className="truncate">
                        {attachment
                          ? `${attachment.name} (${Math.round(attachment.size / 1024)} KB)`
                          : "Attach company profile or quality certifications"}
                      </span>
                    </span>
                    <span className="text-xs font-semibold text-[#123E66] shrink-0">
                      Choose File
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                    Supply Capabilities &amp; Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Outline your primary products, quality certifications, lead times, and regional supply capacity..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold rounded-md bg-[#1689D5] text-white hover:bg-[#123E66] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? "Submitting..." : "Submit Supplier Enquiry"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
