"use client";

import { ExternalLink, ShoppingBag, Zap, Shield, Heart } from "lucide-react";
import type { ShopInfo } from "@/types/product";

interface FooterProps {
  shop: ShopInfo;
}

export function Footer({ shop }: FooterProps) {
  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* Top Border Glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7C3AED] to-transparent" />
      
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Shop Info */}
          <div className="space-y-4">
            <h3 
              className="text-2xl font-bold text-white font-heading tracking-wider"
              style={{ textShadow: '0 0 10px rgba(124, 58, 237, 0.5)' }}
            >
              {shop.name.toUpperCase()}
            </h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed">
              {shop.description}
            </p>
            
            {/* Trust Badges */}
            <div className="flex gap-4 pt-4">
              <div className="glass-card rounded-lg p-3">
                <Shield className="w-5 h-5 text-[#06B6D4]" />
              </div>
              <div className="glass-card rounded-lg p-3">
                <Zap className="w-5 h-5 text-[#F43F5E]" />
              </div>
              <div className="glass-card rounded-lg p-3">
                <Heart className="w-5 h-5 text-[#7C3AED]" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white font-heading tracking-wide">
              QUICK LINKS
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={shop.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#94A3B8] hover:text-[#A78BFA] transition-colors duration-200 flex items-center gap-2 text-sm group"
                >
                  <ShoppingBag className="w-4 h-4 group-hover:text-[#7C3AED]" />
                  <span>Xem Shop trên Shopee</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href={shop.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#94A3B8] hover:text-[#A78BFA] transition-colors duration-200 flex items-center gap-2 text-sm group"
                >
                  <Zap className="w-4 h-4 group-hover:text-[#F43F5E]" />
                  <span>Sản phẩm mới nhất</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white font-heading tracking-wide">
              SHOP STATS
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card rounded-xl p-4 text-center neon-border">
                <p 
                  className="text-2xl font-bold text-[#F43F5E]"
                  style={{ textShadow: '0 0 10px rgba(244, 63, 94, 0.5)' }}
                >
                  {shop.rating}
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">Rating</p>
              </div>
              <div className="glass-card rounded-xl p-4 text-center neon-border">
                <p 
                  className="text-2xl font-bold text-[#06B6D4]"
                  style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }}
                >
                  {(shop.followers / 1000).toFixed(1)}K
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">Followers</p>
              </div>
              <div className="glass-card rounded-xl p-4 text-center neon-border col-span-2">
                <p 
                  className="text-2xl font-bold text-[#7C3AED]"
                  style={{ textShadow: '0 0 10px rgba(124, 58, 237, 0.5)' }}
                >
                  {shop.responseRate}%
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">Response Rate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-[#7C3AED]/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#94A3B8] text-sm">
              © {new Date().getFullYear()}{" "}
              <span className="text-[#A78BFA]">{shop.name}</span>. 
              All rights reserved.
            </p>
            <p className="text-[#94A3B8]/60 text-xs flex items-center gap-2">
              <span>Powered by</span>
              <span className="text-[#F43F5E]">CYBERPUNK</span>
              <span>UI</span>
              <span className="text-[#94A3B8]/40">|</span>
              <span>Shop on</span>
              <a
                href={shop.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#EE4D2D] hover:underline"
              >
                Shopee
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#7C3AED]/20 rounded-full blur-[80px]" />
    </footer>
  );
}
