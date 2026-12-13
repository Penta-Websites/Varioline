import React, { useMemo, useState, useEffect } from "react";
import { Search, SlidersHorizontal, ArrowRight, Scale, Check, FileText, X } from "lucide-react";
import { PRODUCTS, Product } from "../data/products";
import { PRODUCT_CATEGORIES } from "../data/siteData";
import { Link, useRouter } from "../lib/router";
import { SafeImage } from "../components/SafeImage";
import { useCompare } from "../components/CompareContext";
import { QuotationModal } from "../components/QuotationModal";

type SortKey = "name-asc" | "name-desc" | "capacity-asc" | "capacity-desc";

export function ProductsPage() {
  const { search, navigate } = useRouter();
  const params = useMemo(() => new URLSearchParams(search), [search]);

  const initialCategory = params.get("category") || "all";
  const initialLine = (params.get("line") as "all" | "commercial" | "household") || "all";

  const [selectedLine, setSelectedLine] = useState<"all" | "commercial" | "household">(
    initialCategory !== "all"
      ? PRODUCT_CATEGORIES.find((c) => c.slug === initialCategory)?.line || "all"
      : initialLine
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [query, setQuery] = useState("");
  const [refrigerantFilter, setRefrigerantFilter] = useState("all");
  const [sortBy, setSortBy] = useState<SortKey>("name-asc");
  const [quoteProduct, setQuoteProduct] = useState<Product | null>(null);

  const { toggleCompare, isSelected } = useCompare();

  useEffect(() => {
    const cat = params.get("category") || "all";
    const ln = (params.get("line") as "all" | "commercial" | "household") || "all";
    setSelectedCategory(cat);
    if (cat !== "all") {
      const meta = PRODUCT_CATEGORIES.find((c) => c.slug === cat);
      setSelectedLine(meta ? meta.line : "all");
    } else {
      setSelectedLine(ln);
    }
  }, [params]);

  const refrigerants = useMemo(() => {
    const set = new Set<string>();
    PRODUCTS.forEach((p) => {
      if (p.refrigerant) {
        const clean = p.refrigerant.split("/")[0].trim();
        if (clean && clean.length < 24) set.add(clean);
      }
    });
    return Array.from(set).sort();
  }, []);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (selectedLine !== "all" && p.line !== selectedLine) return false;
      if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) return false;
      if (
        refrigerantFilter !== "all" &&
        !(p.refrigerant || "").toLowerCase().includes(refrigerantFilter.toLowerCase())
      ) {
        return false;
      }
      if (q) {
        const inName = p.name.toLowerCase().includes(q);
        const inCat = p.categoryName.toLowerCase().includes(q);
        const inSpecs = p.specs.some(
          (s) => s.label.toLowerCase().includes(q) || s.value.toLowerCase().includes(q)
        );
        if (!inName && !inCat && !inSpecs) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "name-desc") return b.name.localeCompare(a.name);
      if (sortBy === "capacity-asc") {
        return (a.capacityLiters ?? 999999) - (b.capacityLiters ?? 999999);
      }
      return (b.capacityLiters ?? -1) - (a.capacityLiters ?? -1);
    });
  }, [selectedLine, selectedCategory, refrigerantFilter, query, sortBy]);

  const activeCategoryMeta = PRODUCT_CATEGORIES.find((c) => c.slug === selectedCategory);
  const commercialCats = PRODUCT_CATEGORIES.filter((c) => c.line === "commercial");
  const householdCats = PRODUCT_CATEGORIES.filter((c) => c.line === "household");

  const handleCategoryChange = (slug: string, line?: "all" | "commercial" | "household") => {
    if (slug === "all") {
      setSelectedCategory("all");
      setSelectedLine(line || "all");
      navigate(line && line !== "all" ? `/products?line=${line}` : "/products");
    } else {
      const meta = PRODUCT_CATEGORIES.find((c) => c.slug === slug);
      setSelectedCategory(slug);
      setSelectedLine(meta ? meta.line : "all");
      navigate(`/products?category=${slug}`);
    }
  };

  return (
    <div className="pt-[76px] bg-white min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#071B33] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#DDF3FC]">
                <span>Varioline Intercool</span>
                <span aria-hidden="true">/</span>
                <span>Official Product Catalogue</span>
                {activeCategoryMeta && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span>{activeCategoryMeta.name}</span>
                  </>
                )}
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
                {activeCategoryMeta
                  ? activeCategoryMeta.name
                  : selectedLine === "commercial"
                  ? "Commercial Refrigeration"
                  : selectedLine === "household"
                  ? "Household Appliances"
                  : "Complete Product Catalogue"}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {activeCategoryMeta
                  ? activeCategoryMeta.description
                  : "Explore all 88 verified Varioline Intercool commercial and household refrigeration models with full technical specifications, dimensions, and downloadable engineering datasheets."}
              </p>
            </div>

            {/* Line Switcher Tabs */}
            <div className="inline-flex items-center p-1 bg-white/10 rounded-lg border border-white/15 self-start shrink-0">
              {[
                { key: "all", label: "All (88)" },
                { key: "commercial", label: "Commercial (73)" },
                { key: "household", label: "Household (15)" },
              ].map((tab) => {
                const active = selectedCategory === "all" && selectedLine === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() =>
                      handleCategoryChange("all", tab.key as "all" | "commercial" | "household")
                    }
                    className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? "bg-[#1689D5] text-white"
                        : "text-slate-200 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalogue Workspace */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Category Sidebar */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="bg-[#F4F7FA] rounded-xl border border-slate-200/80 p-5 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-sm text-[#071B33] flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#1689D5]" />
                  <span>Categories</span>
                </h2>
                {(selectedCategory !== "all" ||
                  selectedLine !== "all" ||
                  query ||
                  refrigerantFilter !== "all") && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setRefrigerantFilter("all");
                      handleCategoryChange("all", "all");
                    }}
                    className="text-xs font-medium text-[#1689D5] hover:text-[#071B33] cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Commercial List */}
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-2">
                  Commercial (73)
                </p>
                <div className="space-y-1">
                  {commercialCats.map((cat) => {
                    const active = selectedCategory === cat.slug;
                    return (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => handleCategoryChange(cat.slug)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors cursor-pointer ${
                          active
                            ? "bg-[#071B33] text-white font-semibold"
                            : "text-[#202B36] hover:bg-white hover:text-[#1689D5]"
                        }`}
                      >
                        <span className="truncate">{cat.name}</span>
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            active ? "text-[#DDF3FC]" : "text-slate-400"
                          }`}
                        >
                          {cat.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Household List */}
              <div className="pt-4 border-t border-slate-200/80">
                <p className="text-xs font-semibold text-slate-500 mb-2">
                  Household (15)
                </p>
                <div className="space-y-1">
                  {householdCats.map((cat) => {
                    const active = selectedCategory === cat.slug;
                    return (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => handleCategoryChange(cat.slug)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors cursor-pointer ${
                          active
                            ? "bg-[#071B33] text-white font-semibold"
                            : "text-[#202B36] hover:bg-white hover:text-[#1689D5]"
                        }`}
                      >
                        <span className="truncate">{cat.name}</span>
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            active ? "text-[#DDF3FC]" : "text-slate-400"
                          }`}
                        >
                          {cat.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Refrigerant Filter */}
              <div className="pt-4 border-t border-slate-200/80">
                <label className="block text-xs font-semibold text-slate-500 mb-2">
                  Refrigerant Type
                </label>
                <select
                  value={refrigerantFilter}
                  onChange={(e) => setRefrigerantFilter(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                >
                  <option value="all">All Refrigerants</option>
                  {refrigerants.map((ref) => (
                    <option key={ref} value={ref}>
                      {ref}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </aside>

          {/* Right Results Grid */}
          <div className="lg:col-span-9 space-y-6">
            {/* Search & Sort Toolbar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search model code, dimensions, capacity, refrigerant..."
                  aria-label="Search products"
                  className="w-full pl-10 pr-9 py-2.5 text-sm rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                <p className="text-xs text-slate-500 font-mono tabular-nums whitespace-nowrap">
                  Showing {filteredProducts.length} of {PRODUCTS.length} models
                </p>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  aria-label="Sort products"
                  className="px-3 py-2 text-xs font-medium bg-white rounded-md border border-slate-300 focus:border-[#1689D5] focus:outline-none"
                >
                  <option value="name-asc">Model Code: A–Z</option>
                  <option value="name-desc">Model Code: Z–A</option>
                  <option value="capacity-desc">Capacity: High to Low</option>
                  <option value="capacity-asc">Capacity: Low to High</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center bg-[#F4F7FA] rounded-xl border border-slate-200 space-y-4">
                <p className="font-display font-bold text-lg text-[#071B33]">
                  No matching refrigeration models found
                </p>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Try clearing your search keyword or switching to another category filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setRefrigerantFilter("all");
                    handleCategoryChange("all", "all");
                  }}
                  className="px-5 py-2.5 text-sm font-semibold rounded-md bg-[#071B33] text-white hover:bg-[#123E66] cursor-pointer"
                >
                  Show All 88 Models
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const compared = isSelected(product.slug);
                  return (
                    <article
                      key={product.slug}
                      className="group bg-white rounded-xl border border-slate-200/90 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1689D5]/60 hover:shadow-[0_12px_28px_rgba(7,27,51,0.07)]"
                    >
                      <div>
                        <Link
                          to={`/products/${product.slug}`}
                          className="block aspect-[4/3] bg-[#F4F7FA] p-6 flex items-center justify-center border-b border-slate-100 overflow-hidden"
                        >
                          <SafeImage
                            src={product.image || undefined}
                            alt={`${product.name} — ${product.categoryName}`}
                            fallbackTitle={product.name}
                            fallbackSubtitle="Official photograph pending"
                            loading="lazy"
                            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                        </Link>

                        <div className="p-5 space-y-3">
                          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                            <span className="truncate">{product.categoryName}</span>
                            {product.datasheetUrl && (
                              <span className="inline-flex items-center gap-1 text-[#123E66] font-medium shrink-0">
                                <FileText className="w-3 h-3 text-[#1689D5]" />
                                <span>PDF</span>
                              </span>
                            )}
                          </div>

                          <Link
                            to={`/products/${product.slug}`}
                            className="block font-display font-bold text-lg text-[#071B33] group-hover:text-[#1689D5] transition-colors"
                          >
                            {product.name}
                          </Link>

                          {/* Key Technical Specs Preview */}
                          <dl className="grid grid-cols-2 gap-x-3 gap-y-2 pt-2 border-t border-slate-100 text-xs">
                            <div>
                              <dt className="text-slate-400">Capacity</dt>
                              <dd className="font-mono text-[#071B33] tabular-nums truncate">
                                {product.capacity || "See specs"}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-slate-400">Temperature</dt>
                              <dd className="font-mono text-[#071B33] tabular-nums truncate">
                                {product.temperature || "See specs"}
                              </dd>
                            </div>
                            <div className="col-span-2">
                              <dt className="text-slate-400">Dimensions (mm)</dt>
                              <dd className="font-mono text-[#071B33] tabular-nums truncate">
                                {product.dimensions || "Refer to technical sheet"}
                              </dd>
                            </div>
                          </dl>
                        </div>
                      </div>

                      <div className="px-5 py-3.5 bg-[#F4F7FA]/60 border-t border-slate-100 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => toggleCompare(product)}
                          className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded transition-colors cursor-pointer ${
                            compared
                              ? "bg-[#071B33] text-white"
                              : "text-slate-600 hover:text-[#071B33] hover:bg-white"
                          }`}
                        >
                          {compared ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Scale className="w-3.5 h-3.5" />
                          )}
                          <span>{compared ? "Comparing" : "Compare"}</span>
                        </button>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setQuoteProduct(product)}
                            className="text-xs font-semibold text-[#123E66] hover:text-[#1689D5] cursor-pointer"
                          >
                            Quote
                          </button>
                          <Link
                            to={`/products/${product.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1689D5] hover:text-[#071B33]"
                          >
                            <span>Specs</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <QuotationModal
        open={Boolean(quoteProduct)}
        onClose={() => setQuoteProduct(null)}
        productName={quoteProduct?.name}
        categoryName={quoteProduct?.categoryName}
      />
    </div>
  );
}
