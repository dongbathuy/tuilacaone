"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ShoppingCart, Zap } from "lucide-react";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export function ProductCard({ product, featured = false }: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(product.price);

  const formattedOriginalPrice = product.originalPrice
    ? new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(product.originalPrice)
    : null;

  const handleBuyClick = () => {
    window.open(product.shopeeUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div 
      className={`
        group relative cursor-pointer overflow-hidden rounded-xl
        glass-card nft-card neon-border
        ${featured ? 'col-span-2 row-span-2' : ''}
      `}
    >
      {/* Image Container */}
      <div className={`relative overflow-hidden ${featured ? 'aspect-[4/3]' : 'aspect-square'}`}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F23] via-transparent to-transparent opacity-80" />
        
        {/* Scanlines Effect */}
        <div className="absolute inset-0 scanlines opacity-20" />
        
        {/* Discount Badge */}
        {product.discount && (
          <Badge className="absolute top-3 left-3 bg-[#F43F5E] text-white font-bold px-3 py-1 neon-glow-pink">
            <Zap className="w-3 h-3 mr-1" />
            -{product.discount}%
          </Badge>
        )}

        {/* Category Badge */}
        <Badge className="absolute top-3 right-3 bg-[#7C3AED]/80 text-white backdrop-blur-sm border border-[#A78BFA]/30">
          {product.category}
        </Badge>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#7C3AED]/30 to-[#06B6D4]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3 relative z-10">
        {/* Product Name */}
        <h3 
          className={`
            font-semibold text-white line-clamp-2 min-h-[2.5rem] leading-tight
            group-hover:text-[#A78BFA] transition-colors duration-300
            ${featured ? 'text-lg' : 'text-sm'}
          `}
        >
          {product.name}
        </h3>

        {/* Rating & Sold */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-[#F43F5E] text-[#F43F5E]" />
            <span className="text-sm font-medium text-[#F43F5E]">{product.rating}</span>
          </div>
          {product.sold > 0 && (
            <>
              <span className="text-[#94A3B8]/50">|</span>
              <span className="text-[#94A3B8] text-xs">
                Đã bán {product.sold.toLocaleString("vi-VN")}
              </span>
            </>
          )}
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span 
            className={`
              font-bold text-[#06B6D4] 
              ${featured ? 'text-2xl' : 'text-lg'}
            `}
            style={{
              textShadow: '0 0 10px rgba(6, 182, 212, 0.5)'
            }}
          >
            {formattedPrice}
          </span>
          {formattedOriginalPrice && (
            <span className="text-sm text-[#94A3B8] line-through">
              {formattedOriginalPrice}
            </span>
          )}
        </div>

        {/* CTA Button */}
        <Button
          onClick={handleBuyClick}
          className={`
            w-full bg-gradient-to-r from-[#F43F5E] to-[#7C3AED] 
            hover:from-[#FB7185] hover:to-[#A78BFA]
            text-white font-bold border-0
            transition-all duration-300
            pulse-neon
            ${featured ? 'py-6 text-base' : 'py-5 text-sm'}
          `}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          MUA NGAY
        </Button>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-[#7C3AED] rounded-tl-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-[#06B6D4] rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-[#06B6D4] rounded-bl-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-[#F43F5E] rounded-br-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}
