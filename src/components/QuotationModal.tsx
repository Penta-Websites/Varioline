import React, { useState, useEffect } from "react";
import { X, CheckCircle2, Send, AlertCircle } from "lucide-react";

interface QuotationModalProps {
  open: boolean;
  onClose: () => void;
  productName?: string;
  categoryName?: string;
  initialSubject?: string;
}

export function QuotationModal({
  open,
  onClose,
  productName,
  categoryName,
  initialSubject,
}: QuotationModalProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setError(null);
      setReferenceId(null);
      if (initialSubject) {
        setMessage(initialSubject);
      } else if (productName) {
        setMessage(
          `Requesting quotation and technical details for ${productName}${
            categoryName ? ` (${categoryName})` : ""
          }.`
        );
      }
    }
  }, [open, productName, categoryName, initialSubject]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          productName: productName || "General Product Enquiry",
          categoryName: categoryName || "",
          quantity: quantity.trim(),
          message: message.trim(),
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit quotation request.");
      } else {
        setReferenceId(data.referenceId);
      }
    } catch {
      setError("Network error while sending request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#071B33]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between px-6 py-5 bg-[#071B33] text-white">
          <div>
            <p className="text-xs text-[#DDF3FC] mb-1">
              Varioline Intercool Sales Engineering
            </p>
            <h2 id="quote-modal-title" className="font-display font-bold text-xl">
              {productName ? `Request Quotation — ${productName}` : "Request a Quotation"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-md flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {referenceId ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#071B33]">
                Quotation Request Received
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you, {name}. Our commercial sales team has logged your enquiry for{" "}
                <span className="font-semibold text-[#071B33]">
                  {productName || "Varioline equipment"}
                </span>
                .
              </p>
              <p className="font-mono text-xs text-[#123E66] bg-[#F4F7FA] inline-block px-3 py-1.5 rounded">
                Reference: {referenceId}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 text-sm font-semibold rounded-md bg-[#071B33] text-white hover:bg-[#123E66] transition-colors cursor-pointer"
                >
                  Return to Catalogue
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot anti-spam field */}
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
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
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
                    placeholder="Organization name"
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
                    placeholder="name@company.com"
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
                    placeholder="+92-300-0000000"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                    Selected Model
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={productName || "General Commercial / Household Inquiry"}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-200 bg-[#F4F7FA] text-[#071B33] font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                    Estimated Quantity
                  </label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g., 10 units"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#202B36] mb-1.5">
                  Project Requirements / Delivery Location *
                </label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share destination city, customization requirements, or technical questions..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#071B33] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-md bg-[#1689D5] text-white hover:bg-[#123E66] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? "Submitting..." : "Submit Quotation Request"}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
