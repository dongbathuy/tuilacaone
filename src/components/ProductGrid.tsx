"use client";

import { ProductCard } from "./ProductCard";
import type { Product } from "@/types/product";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="glass-card rounded-2xl p-12 max-w-md mx-auto">
          <div 
            className="text-6xl mb-4"
            style={{ filter: 'grayscale(1) opacity(0.5)' }}
          >
            🔍
          </div>
          <p className="text-[#94A3B8] text-lg mb-2">
            Không tìm thấy sản phẩm
          </p>
          <p className="text-[#94A3B8]/60 text-sm">
            Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
