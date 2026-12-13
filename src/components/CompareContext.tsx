import React, { createContext, useContext, useState } from "react";
import { X, Scale, ArrowRight } from "lucide-react";
import { Product } from "../data/products";
import { SafeImage } from "./SafeImage";
import { Link } from "../lib/router";

interface CompareContextValue {
  items: Product[];
  toggleCompare: (product: Product) => void;
  isSelected: (slug: string) => boolean;
  clearCompare: () => void;
  openModal: () => void;
}

const CompareContext = createContext<CompareContextValue>({
  items: [],
  toggleCompare: () => {},
  isSelected: () => false,
  clearCompare: () => {},
  openModal: () => {},
});

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  const toggleCompare = (product: Product) => {
    setItems((prev) => {
      if (prev.some((p) => p.slug === product.slug)) {
        return prev.filter((p) => p.slug !== product.slug);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), product];
      }
      return [...prev, product];
    });
  };

  const isSelected = (slug: string) => items.some((p) => p.slug === slug);
  const clearCompare = () => {
    setItems([]);
    setModalOpen(false);
  };

  // Collect unified spec labels across selected models
  const unifiedLabels: string[] = [];
  items.forEach((p) => {
    p.specs.forEach((s) => {
      if (!unifiedLabels.includes(s.label)) unifiedLabels.push(s.label);
    });
  });

  return (
    <CompareContext.Provider
      value={{
        items,
        toggleCompare,
        isSelected,
        clearCompare,
        openModal: () => setModalOpen(true),
      }}
    >
      {children}

      {/* Floating Compare Dock (appears only when user selects models) */}
      {items.length > 0 && !modalOpen && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl bg-[#071B33] text-white rounded-lg border border-white/15 shadow-2xl px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Scale className="w-4 h-4 text-[#DDF3FC] shrink-0" />
            <div className="flex items-center gap-2 overflow-x-auto text-xs">
              <span className="text-slate-300 whitespace-nowrap">
                Compare ({items.length}/3):
              </span>
              {items.map((item) => (
                <span
                  key={item.slug}
                  className="inline-flex items-center gap-1.5 font-mono text-white bg-white/10 px-2 py-1 rounded whitespace-nowrap"
                >
                  {item.name}
                  <button
                    type="button"
                    onClick={() => toggleCompare(item)}
                    aria-label={`Remove ${item.name} from comparison`}
                    className="text-white/70 hover:text-white cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={clearCompare}
              className="text-xs text-slate-300 hover:text-white px-2 py-1.5 cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded bg-[#1689D5] text-white hover:bg-[#123E66] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Compare Specs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Matrix Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[70] bg-[#071B33]/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Product Specification Comparison"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-xl border border-slate-200 w-full max-w-5xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#071B33] text-white">
              <div>
                <h2 className="font-display font-bold text-lg">
                  Technical Specification Comparison
                </h2>
                <p className="text-xs text-slate-300">
                  Comparing {items.length} selected Varioline Intercool models
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close comparison"
                className="w-9 h-9 rounded-md flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-auto p-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="py-3 pr-4 text-xs font-semibold text-slate-500 w-52 align-top">
                      Parameter
                    </th>
                    {items.map((item) => (
                      <th key={item.slug} className="py-3 px-4 align-top min-w-[200px]">
                        <div className="bg-[#F4F7FA] rounded-lg p-3 mb-3 h-36 flex items-center justify-center">
                          <SafeImage
                            src={item.image || undefined}
                            alt={item.name}
                            fallbackTitle={item.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs text-[#1689D5] font-medium">
                              {item.categoryName}
                            </p>
                            <Link
                              to={`/products/${item.slug}`}
                              onClick={() => setModalOpen(false)}
                              className="font-display font-bold text-base text-[#071B33] hover:text-[#1689D5]"
                            >
                              {item.name}
                            </Link>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleCompare(item)}
                            aria-label={`Remove ${item.name}`}
                            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {unifiedLabels.map((label) => (
                    <tr key={label} className="hover:bg-[#F4F7FA]/60">
                      <td className="py-3 pr-4 text-xs font-medium text-slate-600">
                        {label}
                      </td>
                      {items.map((item) => {
                        const match = item.specs.find((s) => s.label === label);
                        return (
                          <td
                            key={item.slug}
                            className="py-3 px-4 font-mono text-xs text-[#071B33] tabular-nums"
                          >
                            {match ? match.value : "—"}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  return useContext(CompareContext);
}
