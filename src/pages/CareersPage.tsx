import React, { useState } from "react";
import {
  Briefcase,
  Upload,
  Send,
  CheckCircle2,
  AlertCircle,
  Info,
} from "lucide-react";

export function CareersPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [position, setPosition] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [cvFile, setCvFile] = useState<{
    name: string;
    size: number;
    type: string;
  } | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  function handleCvSelect(e: React.ChangeEvent<HTMLInputElement>) {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setCvFile(null);
      return;
    }
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!["pdf", "doc", "docx"].includes(ext)) {
      setError("CV attachment must be a PDF, DOC, or DOCX document.");
      e.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("CV file size must not exceed 5 MB.");
      e.target.value = "";
      return;
    }
    setCvFile({ name: file.name, size: file.size, type: file.type });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!cvFile) {
      setError("Please attach your CV (PDF, DOC, or DOCX) before submitting.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/career-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          position: position.trim(),
          subject: subject.trim(),
          message: message.trim(),
          cvFileName: cvFile.name,
          cvFileSize: cvFile.size,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit application.");
      } else {
        setReferenceId(data.referenceId);
      }
    } catch {
      setError("Network error while submitting application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pt-[76px]">
      {/* Hero */}
      <section className="bg-[#071B33] text-white py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 max-w-4xl">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#DDF3FC] mb-4">
            <Briefcase className="w-4 h-4 text-[#1689D5]" />
            <span>Careers at Varioline Intercool</span>
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.08] text-white mb-6">
            Achieving Excellence Through Innovation &amp; Hard Work.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Varioline Intercool Pakistan (Pvt.) Ltd is always on the lookout for self-motivated and innovative professionals who are full of energy and determined to achieve excellence through innovation and hard work. We are proud of our value-based work environment.
          </p>
        </div>
      </section>

      {/* Why Work With Us & Culture */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-[#1689D5]">
              Why Work With Us
            </p>
            <h2 className="font-display font-bold text-3xl text-[#071B33] leading-tight">
              A Value-Based Work Environment Built Around Shared Strengths
            </h2>
            <p className="text-base text-[#202B36]/85 leading-relaxed">
              Our HR team believes that every individual has a different set of competencies that together can create remarkable results. Keeping this in view, we constantly engage in harnessing each other’s strengths and working in harmony to meet ongoing engineering and operational challenges.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              With a workforce of more than 700 employees spanning R&amp;D, precision manufacturing, quality assurance, commercial sales, and VSERVE field engineering, Varioline offers meaningful careers grounded in our core values of Excellence, Innovation, Leadership, and Service.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="p-8 rounded-xl bg-[#F4F7FA] border border-slate-200 space-y-4">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#123E66] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold text-lg text-[#071B33]">
                    Current Job Vacancies
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    There are currently no specific public job postings listed on this portal. However, our HR department actively reviews open applications year-round across engineering, production, quality assurance, sales, and VSERVE field operations.
                  </p>
                  <p className="text-xs text-[#123E66] font-medium mt-3">
                    Submit your CV using the application form below to be considered for upcoming roles matching your competencies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Application Form */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-[900px] mx-auto px-5 sm:px-8">
          <div className="mb-10 space-y-2">
            <p className="text-sm font-semibold text-[#1689D5]">
              Direct HR Submission
            </p>
            <h2 className="font-display font-bold text-3xl text-[#071B33]">
              Submit Your Application
            </h2>
            <p className="text-base text-slate-600">
              Complete the fields below and attach your CV in PDF, DOC, or DOCX format (up to 5 MB).
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-7 sm:p-10">
            {referenceId ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#071B33]">
                  Application Delivered to HR
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, {fullName}. Your application for{" "}
                  <span className="font-semibold text-[#071B33]">{position}</span>{" "}
                  ({cvFile?.name}) has been securely logged for review by our HR team.
                </p>
                <p className="font-mono text-xs text-[#123E66] bg-[#F4F7FA] inline-block px-3.5 py-1.5 rounded">
                  Application Reference: {referenceId}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setReferenceId(null);
                      setCvFile(null);
                      setMessage("");
                    }}
                    className="text-sm font-semibold text-[#1689D5] hover:text-[#071B33] cursor-pointer"
                  >
                    Submit another application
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
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  <div>
                    <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                      Position Applied For *
                    </label>
                    <input
                      type="text"
                      required
                      value={position}
                      onChange={(e) => setPosition(e.target.value)}
                      placeholder="e.g., Refrigeration R&D Engineer / Open Application"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                    />
                  </div>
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
                    placeholder="Application subject line"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                    CV Attachment * (PDF, DOC, or DOCX — max 5 MB)
                  </label>
                  <label className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-md border border-dashed border-slate-300 bg-[#F4F7FA] hover:border-[#1689D5] cursor-pointer transition-colors">
                    <span className="flex items-center gap-2.5 text-sm text-slate-600 truncate">
                      <Upload className="w-4 h-4 text-[#1689D5] shrink-0" />
                      <span className="truncate">
                        {cvFile
                          ? `${cvFile.name} (${Math.round(cvFile.size / 1024)} KB)`
                          : "Select your CV file (PDF / DOC / DOCX)"}
                      </span>
                    </span>
                    <span className="text-xs font-semibold text-[#123E66] shrink-0">
                      Upload CV
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleCvSelect}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                    Cover Message (Optional)
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief summary of your qualifications and career goals..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold rounded-md bg-[#1689D5] text-white hover:bg-[#123E66] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? "Submitting..." : "Submit Application"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
