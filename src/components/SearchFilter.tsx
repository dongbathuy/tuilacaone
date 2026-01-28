"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, SlidersHorizontal, X, Sparkles } from "lucide-react";
import type { Product } from "@/types/product";

interface SearchFilterProps {
  products: Product[];
  onFilter: (filteredProducts: Product[]) => void;
}

export function SearchFilter({ products, onFilter }: SearchFilterProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"price-asc" | "price-desc" | "sold" | "rating" | null>(null);

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set(products.map((p) => p.category).filter(Boolean));
    return Array.from(cats) as string[];
  }, [products]);

  // Filter and sort products
  useMemo(() => {
    let filtered = [...products];

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.description?.toLowerCase().includes(term)
      );
    }

    // Category filter
    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Sort
    if (sortBy) {
      switch (sortBy) {
        case "price-asc":
          filtered.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          filtered.sort((a, b) => b.price - a.price);
          break;
        case "sold":
          filtered.sort((a, b) => b.sold - a.sold);
          break;
        case "rating":
          filtered.sort((a, b) => b.rating - a.rating);
          break;
      }
    }

    onFilter(filtered);
  }, [searchTerm, selectedCategory, sortBy, products, onFilter]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory(null);
    setSortBy(null);
  };

  const hasFilters = searchTerm || selectedCategory || sortBy;

  return (
    <div className="space-y-6 mb-10">
      {/* Search Bar */}
      <div className="relative max-w-2xl mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-[#7C3AED] via-[#F43F5E] to-[#06B6D4] rounded-xl blur opacity-30" />
        <div className="relative glass-card rounded-xl p-1">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-[#A78BFA]" />
            <Input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-4 py-6 text-base bg-transparent border-0 text-white placeholder:text-[#94A3B8] focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            {searchTerm && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSearchTerm("")}
                className="absolute right-2 text-[#94A3B8] hover:text-white hover:bg-[#7C3AED]/20"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        {/* Filter Label */}
        <div className="flex items-center gap-2 text-[#94A3B8]">
          <SlidersHorizontal className="w-4 h-4 text-[#7C3AED]" />
          <span className="text-sm font-medium">FILTERS:</span>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Badge
              key={category}
              className={`
                cursor-pointer px-4 py-2 text-sm font-medium transition-all duration-300
                ${
                  selectedCategory === category
                    ? "bg-[#7C3AED] text-white neon-glow-purple"
                    : "bg-transparent border border-[#7C3AED]/50 text-[#A78BFA] hover:bg-[#7C3AED]/20 hover:border-[#7C3AED]"
                }
              `}
              onClick={() =>
                setSelectedCategory(selectedCategory === category ? null : category)
              }
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Divider */}
        <div className="hidden sm:block h-6 w-px bg-[#7C3AED]/30" />

        {/* Sort Options */}
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSortBy(sortBy === "sold" ? null : "sold")}
            className={`
              text-xs px-3 py-2 rounded-lg transition-all duration-300
              ${
                sortBy === "sold"
                  ? "bg-[#F43F5E] text-white neon-glow-pink"
                  : "text-[#94A3B8] hover:text-[#F43F5E] hover:bg-[#F43F5E]/10"
              }
            `}
          >
            <Sparkles className="w-3 h-3 mr-1" />
            Bán chạy
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSortBy(sortBy === "rating" ? null : "rating")}
            className={`
              text-xs px-3 py-2 rounded-lg transition-all duration-300
              ${
                sortBy === "rating"
                  ? "bg-[#F43F5E] text-white neon-glow-pink"
                  : "text-[#94A3B8] hover:text-[#F43F5E] hover:bg-[#F43F5E]/10"
              }
            `}
          >
            ⭐ Rating cao
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSortBy(sortBy === "price-asc" ? null : "price-asc")}
            className={`
              text-xs px-3 py-2 rounded-lg transition-all duration-300
              ${
                sortBy === "price-asc"
                  ? "bg-[#06B6D4] text-white neon-glow-cyan"
                  : "text-[#94A3B8] hover:text-[#06B6D4] hover:bg-[#06B6D4]/10"
              }
            `}
          >
            ↑ Giá thấp
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSortBy(sortBy === "price-desc" ? null : "price-desc")}
            className={`
              text-xs px-3 py-2 rounded-lg transition-all duration-300
              ${
                sortBy === "price-desc"
                  ? "bg-[#06B6D4] text-white neon-glow-cyan"
                  : "text-[#94A3B8] hover:text-[#06B6D4] hover:bg-[#06B6D4]/10"
              }
            `}
          >
            ↓ Giá cao
          </Button>
        </div>

        {/* Clear Filters */}
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-[#F43F5E] hover:text-white hover:bg-[#F43F5E]/20 px-3 py-2"
          >
            <X className="w-4 h-4 mr-1" />
            Xóa bộ lọc
          </Button>
        )}
      </div>
    </div>
  );
}
