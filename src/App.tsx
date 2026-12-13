import React, { useEffect } from "react";
import { RouterProvider, useRouter, Link } from "./lib/router";
import { CompareProvider } from "./components/CompareContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ProductsPage } from "./pages/ProductsPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ServicesPage } from "./pages/ServicesPage";
import { SustainabilityPage } from "./pages/SustainabilityPage";
import { SuppliersPage } from "./pages/SuppliersPage";
import { CareersPage } from "./pages/CareersPage";
import { ContactPage } from "./pages/ContactPage";
import { PRODUCTS } from "./data/products";

function PageShell() {
  const { pathname } = useRouter();

  const normalized = pathname.replace(/\/+$/, "") || "/";
  const productMatch = normalized.match(/^\/products\/([^/]+)$/);

  useEffect(() => {
    let title = "Varioline Intercool — Commercial & Household Refrigeration Engineering";
    if (normalized === "/about") {
      title = "About Us — Varioline Intercool";
    } else if (normalized === "/products") {
      title = "Product Catalogue (88 Models) — Varioline Intercool";
    } else if (productMatch) {
      const slug = decodeURIComponent(productMatch[1]);
      const found = PRODUCTS.find((p) => p.slug === slug);
      title = found
        ? `${found.name} (${found.categoryName}) — Varioline Intercool`
        : "Product Details — Varioline Intercool";
    } else if (normalized === "/services") {
      title = "After-Sales Services (VSERVE) — Varioline Intercool";
    } else if (normalized === "/sustainability") {
      title = "Sustainability & Environment — Varioline Intercool";
    } else if (normalized === "/suppliers") {
      title = "Suppliers & Business Ethics — Varioline Intercool";
    } else if (normalized === "/careers") {
      title = "Careers — Varioline Intercool";
    } else if (normalized === "/contact") {
      title = "Contact Us & Offices — Varioline Intercool";
    }
    document.title = title;
  }, [normalized, productMatch]);

  let content: React.ReactNode;
  if (normalized === "/") {
    content = <HomePage />;
  } else if (normalized === "/about") {
    content = <AboutPage />;
  } else if (normalized === "/products") {
    content = <ProductsPage />;
  } else if (productMatch) {
    content = <ProductDetailPage slug={decodeURIComponent(productMatch[1])} />;
  } else if (normalized === "/services") {
    content = <ServicesPage />;
  } else if (normalized === "/sustainability") {
    content = <SustainabilityPage />;
  } else if (normalized === "/suppliers") {
    content = <SuppliersPage />;
  } else if (normalized === "/careers") {
    content = <CareersPage />;
  } else if (normalized === "/contact") {
    content = <ContactPage />;
  } else {
    content = (
      <div className="pt-[140px] pb-24 max-w-xl mx-auto px-6 text-center space-y-5">
        <p className="font-mono text-xs text-[#1689D5] font-semibold">404</p>
        <h1 className="font-display font-bold text-3xl text-[#071B33]">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-600">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link
            to="/"
            className="px-6 py-2.5 text-sm font-semibold rounded-md bg-[#071B33] text-white hover:bg-[#123E66]"
          >
            Return Home
          </Link>
          <Link
            to="/products"
            className="px-6 py-2.5 text-sm font-semibold rounded-md border border-slate-300 text-[#071B33] hover:bg-[#F4F7FA]"
          >
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#202B36]">
      <Navbar />
      <main className="flex-1">{content}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <CompareProvider>
        <PageShell />
      </CompareProvider>
    </RouterProvider>
  );
}
