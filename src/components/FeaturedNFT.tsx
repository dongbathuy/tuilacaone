"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Zap, TrendingUp, ExternalLink } from "lucide-react";
import type { Product } from "@/types/product";

interface FeaturedNFTProps {
  products: Product[];
}

export function FeaturedNFT({ products }: FeaturedNFTProps) {
  // Get top 3 products by sold count
  const featuredProducts = [...products]
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 3);

  if (featuredProducts.length === 0) return null;

  const mainProduct = featuredProducts[0];
  const sideProducts = featuredProducts.slice(1, 3);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-[#F43F5E]/15 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 left-1/2 w-80 h-80 bg-[#06B6D4]/10 rounded-full blur-[90px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-[#7C3AED]/20 text-[#A78BFA] border border-[#7C3AED]/50 px-4 py-2">
            <TrendingUp className="w-4 h-4 mr-2" />
            HOT ITEMS
          </Badge>
          <h2 
            className="text-4xl lg:text-5xl font-bold text-white mb-4 glitch font-heading"
            data-text="NFT COLLECTION"
            style={{
              textShadow: '0 0 20px rgba(124, 58, 237, 0.5), 0 0 40px rgba(124, 58, 237, 0.3)'
            }}
          >
            NFT COLLECTION
          </h2>
          <p className="text-[#94A3B8] max-w-2xl mx-auto">
            Sản phẩm bán chạy nhất. Phiên bản giới hạn. Sở hữu ngay.
          </p>
        </div>

        {/* NFT Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Main Featured Item */}
          <div 
            className="group relative rounded-2xl overflow-hidden glass-card neon-border cursor-pointer lg:row-span-2"
            onClick={() => window.open(mainProduct.shopeeUrl, "_blank")}
          >
            {/* Image */}
            <div className="relative aspect-[4/5]">
              <Image
                src={mainProduct.image}
                alt={mainProduct.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F23] via-[#0F0F23]/50 to-transparent" />
              
              {/* Animated Border */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 border-2 border-[#7C3AED] rounded-2xl animate-pulse" />
              </div>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge className="bg-[#F43F5E] text-white font-bold neon-glow-pink">
                  <Zap className="w-3 h-3 mr-1" />
                  #1 BÁN CHẠY
                </Badge>
              </div>

              {/* Stats Overlay */}
              <div className="absolute top-4 right-4 glass-card rounded-lg p-3">
                <div className="flex items-center gap-1 text-white">
                  <Star className="w-4 h-4 fill-[#F43F5E] text-[#F43F5E]" />
                  <span className="font-bold">{mainProduct.rating}</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="glass-card rounded-xl p-4 space-y-3">
                <h3 className="text-xl font-bold text-white line-clamp-2 group-hover:text-[#A78BFA] transition-colors">
                  {mainProduct.name}
                </h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#94A3B8] mb-1">Giá hiện tại</p>
                    <p 
                      className="text-2xl font-bold text-[#06B6D4]"
                      style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }}
                    >
                      {formatPrice(mainProduct.price)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#94A3B8] mb-1">Đã bán</p>
                    <p className="text-xl font-bold text-[#F43F5E]">
                      {mainProduct.sold}+
                    </p>
                  </div>
                </div>

                <Button 
                  className="w-full bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] hover:from-[#A78BFA] hover:to-[#FB7185] text-white font-bold py-6 pulse-neon"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  XEM TRÊN SHOPEE
                </Button>
              </div>
            </div>
          </div>

          {/* Side Items */}
          <div className="space-y-6">
            {sideProducts.map((product, index) => (
              <div 
                key={product.id}
                className="group relative rounded-xl overflow-hidden glass-card neon-border cursor-pointer flex"
                onClick={() => window.open(product.shopeeUrl, "_blank")}
              >
                {/* Image */}
                <div className="relative w-40 h-40 flex-shrink-0">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0F0F23]/80" />
                  
                  {/* Rank Badge */}
                  <Badge className="absolute top-2 left-2 bg-[#7C3AED]/80 text-white font-bold">
                    #{index + 2}
                  </Badge>
                </div>

                {/* Content */}
                <div className="flex-1 p-4 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-white line-clamp-2 group-hover:text-[#A78BFA] transition-colors mb-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <Star className="w-3 h-3 fill-[#F43F5E] text-[#F43F5E]" />
                      <span className="text-sm text-[#F43F5E]">{product.rating}</span>
                      <span className="text-[#94A3B8]/50">|</span>
                      <span className="text-xs text-[#94A3B8]">Đã bán {product.sold}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <p 
                      className="text-lg font-bold text-[#06B6D4]"
                      style={{ textShadow: '0 0 8px rgba(6, 182, 212, 0.4)' }}
                    >
                      {formatPrice(product.price)}
                    </p>
                    <Button 
                      size="sm"
                      className="bg-[#F43F5E] hover:bg-[#FB7185] text-white font-bold"
                    >
                      MUA
                    </Button>
                  </div>
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#7C3AED]/10 to-[#F43F5E]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
