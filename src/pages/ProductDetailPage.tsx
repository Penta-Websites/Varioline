import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  FileDown,
  Scale,
  Check,
  ZoomIn,
  X,
  AlertCircle,
  MessageSquare,
} from "lucide-react";
import { PRODUCTS } from "../data/products";
import { PRODUCT_CATEGORIES } from "../data/siteData";
import { Link } from "../lib/router";
import { SafeImage } from "../components/SafeImage";
import { useCompare } from "../components/CompareContext";
import { QuotationModal } from "../components/QuotationModal";

interface ProductDetailPageProps {
  slug: string;
}

export function ProductDetailPage({ slug }: ProductDetailPageProps) {
  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug),
    [slug]
  );

  const [zoomOpen, setZoomOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteSubject, setQuoteSubject] = useState<string | undefined>(undefined);
  const { toggleCompare, isSelected } = useCompare();

  if (!product) {
    return (
      <div className="pt-[120px] pb-24 max-w-[960px] mx-auto px-6 text-center space-y-5">
        <h1 className="font-display font-bold text-3xl text-[#071B33]">
          Product Model Not Found
        </h1>
        <p className="text-slate-600">
          The requested model could not be located in the Varioline Intercool catalogue.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#071B33] text-white hover:bg-[#123E66]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All 88 Models</span>
        </Link>
      </div>
    );
  }

  const categoryMeta = PRODUCT_CATEGORIES.find(
    (c) => c.slug === product.categorySlug
  );
  const relatedProducts = PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.slug !== product.slug
  ).slice(0, 4);

  const compared = isSelected(product.slug);

  const openQuoteModal = (customSubject?: string) => {
    setQuoteSubject(customSubject);
    setQuoteOpen(true);
  };

  return (
    <div className="pt-[76px] bg-white min-h-screen">
      {/* Breadcrumb Bar */}
      <div className="bg-[#F4F7FA] border-b border-slate-200/80">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-slate-500"
          >
            <Link to="/" className="hover:text-[#071B33]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/products" className="hover:text-[#071B33]">
              Products
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to={`/products?line=${product.line}`}
              className="capitalize hover:text-[#071B33]"
            >
              {product.line}
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to={`/products?category=${product.categorySlug}`}
              className="hover:text-[#071B33]"
            >
              {product.categoryName}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#071B33]">{product.name}</span>
          </nav>

          <Link
            to={`/products?category=${product.categorySlug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123E66] hover:text-[#1689D5]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All {product.categoryName}</span>
          </Link>
        </div>
      </div>

      {/* Main Product Hero & Contiguous Spec/Enquiry Module */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Official Product Image Stage */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
            <div className="relative aspect-[4/3] bg-[#F4F7FA] rounded-xl border border-slate-200 p-8 sm:p-12 flex items-center justify-center overflow-hidden">
              <SafeImage
                src={product.image || undefined}
                alt={`Varioline Intercool ${product.name} ${product.categoryName}`}
                fallbackTitle={product.name}
                fallbackSubtitle="Official photograph pending — contact sales engineering"
                className="max-h-full max-w-full object-contain"
              />
              {product.image && (
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label="Inspect full-size product photograph"
                  className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white/95 text-[#071B33] border border-slate-200 rounded-md hover:border-[#1689D5] transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5 text-[#1689D5]" />
                  <span>Inspect Image</span>
                </button>
              )}
            </div>

            {!product.image && (
              <div className="flex items-start gap-2.5 p-4 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Official product photograph for {product.name} is pending publication. Use the quotation request button to obtain factory imagery from our sales team.
                </span>
              </div>
            )}
          </div>

          {/* Right: Overview, Engineering Highlights, Actions & Complete Spec Table */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1689D5]">
                <span className="capitalize">{product.line} Refrigeration</span>
                <span aria-hidden="true">·</span>
                <span>{product.categoryName}</span>
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#071B33]">
                {product.name}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                {categoryMeta?.description ||
                  "Engineered by Varioline Intercool for reliable commercial and household refrigeration performance and lowest total cost of ownership."}
              </p>
            </div>

            {/* Key Metric Summary Grid */}
            <div className="grid grid-cols-2 gap-4 p-5 rounded-xl bg-[#F4F7FA] border border-slate-200/80">
              <div>
                <p className="text-xs text-slate-500">Capacity / Volume</p>
                <p className="font-mono font-semibold text-sm text-[#071B33] tabular-nums mt-1">
                  {product.capacity || "See technical table"}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Operating Temperature</p>
                <p className="font-mono font-semibold text-sm text-[#071B33] tabular-nums mt-1">
                  {product.temperature || "See technical table"}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Dimensions W×D×H (mm)</p>
                <p className="font-mono font-semibold text-sm text-[#071B33] tabular-nums mt-1">
                  {product.dimensions || "See technical table"}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Refrigerant</p>
                <p className="font-mono font-semibold text-sm text-[#071B33] tabular-nums mt-1">
                  {product.refrigerant || "See technical table"}
                </p>
              </div>
            </div>

            {/* Primary Actions & Official PDF Datasheet */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-md bg-[#1689D5] text-white hover:bg-[#123E66] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Request a Quotation</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleCompare(product)}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                    compared
                      ? "bg-[#071B33] text-white border-[#071B33]"
                      : "bg-white text-[#071B33] border-slate-300 hover:bg-[#F4F7FA]"
                  }`}
                >
                  {compared ? <Check className="w-4 h-4" /> : <Scale className="w-4 h-4" />}
                  <span>{compared ? "Added to Comparison" : "Compare Specs"}</span>
                </button>
              </div>

              {/* Official PDF Datasheet Box (or transparent pending notice) */}
              {product.datasheetUrl ? (
                <a
                  href={product.datasheetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-4 rounded-lg border border-slate-200 bg-white hover:border-[#1689D5] transition-colors group"
                >
                  <div>
                    <p className="font-display font-semibold text-sm text-[#071B33] group-hover:text-[#1689D5]">
                      Download Official Product Datasheet (PDF)
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Verified factory specification document for {product.name}
                    </p>
                  </div>
                  <FileDown className="w-5 h-5 text-[#123E66] group-hover:text-[#1689D5] shrink-0" />
                </a>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg border border-slate-200 bg-[#F4F7FA]">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-[#123E66] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-[#071B33]">
                        Official PDF Datasheet Pending Online Publication
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        All verified specification parameters are listed below. Request the factory PDF directly from Varioline Engineering.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal(
                        `Please send the official engineering PDF datasheet for ${product.name} (${product.categoryName}).`
                      )
                    }
                    className="text-xs font-semibold text-[#1689D5] hover:text-[#071B33] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Request PDF Sheet &rarr;
                  </button>
                </div>
              )}
            </div>

            {/* Complete Verified Technical Specifications Table */}
            <div className="pt-4">
              <div className="flex items-baseline justify-between mb-4">
                <h2 className="font-display font-bold text-xl text-[#071B33]">
                  Technical Specifications
                </h2>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {product.specs.length} Parameters
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <tbody className="divide-y divide-slate-200/80 text-sm">
                    {product.specs.map((spec, idx) => (
                      <tr
                        key={`${spec.label}-${idx}`}
                        className={idx % 2 === 0 ? "bg-white" : "bg-[#F4F7FA]/70"}
                      >
                        <th
                          scope="row"
                          className="py-3.5 px-5 font-medium text-slate-600 w-1/2 align-top text-xs sm:text-sm"
                        >
                          {spec.label}
                        </th>
                        <td className="py-3.5 px-5 font-mono text-xs sm:text-sm font-medium text-[#071B33] tabular-nums align-top">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-[#F4F7FA] border-t border-slate-200">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold text-[#1689D5] mb-1">
                  Same Category
                </p>
                <h2 className="font-display font-bold text-2xl text-[#071B33]">
                  Related {product.categoryName}
                </h2>
              </div>
              <Link
                to={`/products?category=${product.categorySlug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123E66] hover:text-[#1689D5]"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/products/${rel.slug}`}
                  className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-[#1689D5] transition-colors flex flex-col"
                >
                  <div className="aspect-[4/3] bg-white p-5 flex items-center justify-center border-b border-slate-100">
                    <SafeImage
                      src={rel.image || undefined}
                      alt={rel.name}
                      fallbackTitle={rel.name}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500">{rel.categoryName}</p>
                    <p className="font-display font-bold text-base text-[#071B33] group-hover:text-[#1689D5] mt-0.5">
                      {rel.name}
                    </p>
                    {rel.capacity && (
                      <p className="font-mono text-xs text-slate-500 mt-1 tabular-nums">
                        {rel.capacity}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Fullscreen Image Lightbox */}
      {zoomOpen && product.image && (
        <div
          className="fixed inset-0 z-[80] bg-[#071B33]/90 flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} full-size photograph`}
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close image preview"
            className="absolute top-6 right-6 w-11 h-11 rounded-md bg-white/10 text-white hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="bg-white rounded-xl p-6 max-w-3xl max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={product.image}
              alt={product.name}
              className="max-h-[75vh] max-w-full object-contain"
            />
          </div>
        </div>
      )}

      <QuotationModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        productName={product.name}
        categoryName={product.categoryName}
        initialSubject={quoteSubject}
      />
    </div>
  );
}
