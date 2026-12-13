import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Building2,
} from "lucide-react";
import { CONTACT_INFO } from "../data/siteData";

export function ContactPage() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [office, setOffice] = useState("Head Office & Factory (Lahore)");
  const [subject, setSubject] = useState("");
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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          office,
          subject: subject.trim(),
          message: message.trim(),
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send your message.");
      } else {
        setReferenceId(data.referenceId);
      }
    } catch {
      setError("Network error while sending message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pt-[76px]">
      {/* Page Hero */}
      <section className="bg-[#071B33] text-white py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 max-w-4xl">
          <p className="text-sm font-semibold text-[#DDF3FC] mb-3">
            Contact Varioline Intercool
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.08] text-white mb-5">
            Connect with Our Manufacturing &amp; Regional Sales Teams.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Reach our Head Office &amp; Factory in Lahore or connect directly with our regional sales offices in Lahore, Rawalpindi, Faisalabad, and Karachi.
          </p>
        </div>
      </section>

      {/* Office Directory + Contact Form */}
      <section className="py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Verified Head Office & Regional Sales Offices */}
          <div className="lg:col-span-5 space-y-8">
            {/* Head Office & Factory */}
            <div className="p-8 rounded-xl bg-[#071B33] text-white space-y-5">
              <div className="flex items-center gap-2.5 text-[#DDF3FC] text-xs font-semibold">
                <Building2 className="w-4 h-4 text-[#1689D5]" />
                <span>Primary Manufacturing Plant</span>
              </div>
              <h2 className="font-display font-bold text-2xl text-white">
                {CONTACT_INFO.headOffice.title}
              </h2>
              <div className="space-y-3 text-sm text-slate-200">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#1689D5] shrink-0 mt-1" />
                  <span>{CONTACT_INFO.headOffice.address}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#1689D5] shrink-0" />
                  <a
                    href={`tel:${CONTACT_INFO.headOffice.phone}`}
                    className="font-mono tabular-nums hover:text-[#DDF3FC]"
                  >
                    {CONTACT_INFO.headOffice.phone}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#1689D5] shrink-0" />
                  <a
                    href={`mailto:${CONTACT_INFO.headOffice.email}`}
                    className="hover:text-[#DDF3FC]"
                  >
                    {CONTACT_INFO.headOffice.email}
                  </a>
                </p>
              </div>
            </div>

            {/* Regional Sales Offices */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display font-bold text-xl text-[#071B33]">
                  Regional Sales Offices
                </h2>
                <span className="font-mono text-xs text-[#1689D5] tabular-nums">
                  Helpline: {CONTACT_INFO.helpline}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {CONTACT_INFO.salesOffices.map((item) => (
                  <div
                    key={item.city}
                    className="p-5 rounded-xl bg-[#F4F7FA] border border-slate-200/80 space-y-1.5"
                  >
                    <h3 className="font-display font-bold text-base text-[#071B33]">
                      {item.city}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.address}
                    </p>
                    <p className="font-mono text-xs text-[#123E66] tabular-nums pt-1">
                      Helpline: {item.helpline}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Direct Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F4F7FA] rounded-xl border border-slate-200 p-7 sm:p-10">
              <div className="mb-7 space-y-2">
                <p className="text-xs font-semibold text-[#1689D5]">
                  Direct Message
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#071B33]">
                  Send an Enquiry to Our Team
                </h2>
                <p className="text-sm text-slate-600">
                  For commercial fleet orders, export inquiries, household dealers, or corporate correspondence.
                </p>
              </div>

              {referenceId ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#071B33]">
                    Message Received
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, {name}. Your enquiry has been routed to our{" "}
                    <span className="font-semibold text-[#071B33]">{office}</span>{" "}
                    representatives.
                  </p>
                  <p className="font-mono text-xs text-[#123E66] bg-white border border-slate-200 inline-block px-3.5 py-1.5 rounded">
                    Reference: {referenceId}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setReferenceId(null);
                        setSubject("");
                        setMessage("");
                      }}
                      className="text-sm font-semibold text-[#1689D5] hover:text-[#071B33] cursor-pointer"
                    >
                      Send another message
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
                        Company / Organization
                      </label>
                      <input
                        type="text"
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                        Preferred Office / Department
                      </label>
                      <select
                        value={office}
                        onChange={(e) => setOffice(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                      >
                        <option>Head Office &amp; Factory (Lahore)</option>
                        <option>Lahore Sales Office</option>
                        <option>Rawalpindi Sales Office</option>
                        <option>Faisalabad Sales Office</option>
                        <option>Karachi Sales Office</option>
                        <option>International / Export Sales</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                        Subject *
                      </label>
                      <input
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="How can we help?"
                        className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your requirements, product models of interest, or questions..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold rounded-md bg-[#1689D5] text-white hover:bg-[#123E66] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? "Sending..." : "Send Message"}</span>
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
