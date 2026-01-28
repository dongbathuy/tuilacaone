"use client";

import { useState, useCallback } from "react";
import { Hero } from "@/components/Hero";
import { FeaturedNFT } from "@/components/FeaturedNFT";
import { SearchFilter } from "@/components/SearchFilter";
import { ProductGrid } from "@/components/ProductGrid";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Layers, Grid3X3 } from "lucide-react";
import productData from "@/data/products.json";
import type { Product, ShopInfo } from "@/types/product";

export default function Home() {
  const shop = productData.shop as ShopInfo;
  const allProducts = productData.products as Product[];
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(allProducts);

  const handleFilter = useCallback((products: Product[]) => {
    setFilteredProducts(products);
  }, []);

  return (
    <main className="min-h-screen bg-[#0F0F23] relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div 
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(124, 58, 237, 1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124, 58, 237, 1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
      />

      {/* Hero Section */}
      <Hero shop={shop} />

      {/* Featured NFT Collection */}
      <FeaturedNFT products={allProducts} />

      {/* All Products Section */}
      <section className="container mx-auto px-4 py-16 relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-[#06B6D4]/20 text-[#06B6D4] border border-[#06B6D4]/50 px-4 py-2">
            <Layers className="w-4 h-4 mr-2" />
            FULL CATALOG
          </Badge>
          <h2 
            className="text-3xl lg:text-4xl font-bold text-white mb-4 font-heading"
            style={{
              textShadow: '0 0 20px rgba(6, 182, 212, 0.5)'
            }}
          >
            ALL PRODUCTS
          </h2>
          <p className="text-[#94A3B8] max-w-2xl mx-auto">
            Khám phá bộ sưu tập đầy đủ từ {shop.name}
          </p>
        </div>

        {/* Search & Filter */}
        <SearchFilter products={allProducts} onFilter={handleFilter} />
        
        {/* Results Count */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Grid3X3 className="w-4 h-4 text-[#7C3AED]" />
          <span className="text-[#94A3B8] text-sm">
            Hiển thị <span className="text-[#A78BFA] font-semibold">{filteredProducts.length}</span> sản phẩm
          </span>
        </div>

        {/* Products Grid */}
        <ProductGrid products={filteredProducts} />
      </section>

      {/* Footer */}
      <Footer shop={shop} />

      {/* Floating Decorations */}
      <div className="fixed top-1/4 right-0 w-1 h-32 bg-gradient-to-b from-[#7C3AED] to-transparent opacity-50" />
      <div className="fixed top-1/2 left-0 w-1 h-24 bg-gradient-to-b from-[#F43F5E] to-transparent opacity-50" />
      <div className="fixed bottom-1/4 right-0 w-1 h-20 bg-gradient-to-b from-[#06B6D4] to-transparent opacity-50" />
    </main>
  );
}
