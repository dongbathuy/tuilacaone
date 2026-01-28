"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Users, MessageCircle, ExternalLink, Zap, Shield } from "lucide-react";
import type { ShopInfo } from "@/types/product";

interface HeroProps {
  shop: ShopInfo;
}

export function Hero({ shop }: HeroProps) {
  const handleVisitShop = () => {
    window.open(shop.shopeeUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(124, 58, 237, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(124, 58, 237, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
        
        {/* Glowing Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#7C3AED]/30 rounded-full blur-[100px] float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#F43F5E]/20 rounded-full blur-[120px] float" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#06B6D4]/10 rounded-full blur-[150px]" />
        
        {/* Scanlines */}
        <div className="absolute inset-0 scanlines" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Shop Logo */}
          <div className="relative">
            {/* Outer Glow Ring */}
            <div className="absolute inset-0 w-44 h-44 lg:w-52 lg:h-52 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#F43F5E] to-[#06B6D4] animate-spin-slow opacity-50 blur-sm" style={{ animationDuration: '10s' }} />
            
            {/* Logo Container */}
            <div className="relative w-40 h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden glass-card neon-glow-purple">
              {shop.logo ? (
                <Image
                  src={shop.logo}
                  alt={shop.name}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#7C3AED] to-[#F43F5E] flex items-center justify-center">
                  <span className="text-5xl font-bold text-white font-heading">
                    {shop.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
            
            {/* Verified Badge */}
            <Badge className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#06B6D4] text-white px-4 py-1 font-bold neon-glow-cyan">
              <Shield className="w-3 h-3 mr-1" />
              VERIFIED
            </Badge>
          </div>

          {/* Shop Info */}
          <div className="flex-1 text-center lg:text-left max-w-2xl">
            {/* Shop Name */}
            <h1 
              className="text-4xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 glitch font-heading tracking-wider"
              data-text={shop.name.toUpperCase()}
              style={{
                textShadow: '0 0 20px rgba(124, 58, 237, 0.8), 0 0 40px rgba(124, 58, 237, 0.4), 0 0 60px rgba(124, 58, 237, 0.2)'
              }}
            >
              {shop.name.toUpperCase()}
            </h1>
            
            {/* Tagline */}
            <p className="text-[#94A3B8] text-lg lg:text-xl mb-8 leading-relaxed">
              {shop.description}
            </p>

            {/* Stats Cards */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              {/* Rating */}
              <div className="glass-card rounded-xl px-5 py-3 flex items-center gap-3 neon-border">
                <div className="w-10 h-10 rounded-lg bg-[#F43F5E]/20 flex items-center justify-center">
                  <Star className="w-5 h-5 text-[#F43F5E] fill-[#F43F5E]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{shop.rating}</p>
                  <p className="text-xs text-[#94A3B8]">Rating</p>
                </div>
              </div>

              {/* Followers */}
              <div className="glass-card rounded-xl px-5 py-3 flex items-center gap-3 neon-border">
                <div className="w-10 h-10 rounded-lg bg-[#7C3AED]/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#7C3AED]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{(shop.followers / 1000).toFixed(1)}K</p>
                  <p className="text-xs text-[#94A3B8]">Followers</p>
                </div>
              </div>

              {/* Response Rate */}
              <div className="glass-card rounded-xl px-5 py-3 flex items-center gap-3 neon-border">
                <div className="w-10 h-10 rounded-lg bg-[#06B6D4]/20 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-[#06B6D4]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{shop.responseRate}%</p>
                  <p className="text-xs text-[#94A3B8]">Response</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                onClick={handleVisitShop}
                size="lg"
                className="bg-gradient-to-r from-[#F43F5E] to-[#7C3AED] hover:from-[#FB7185] hover:to-[#A78BFA] text-white font-bold px-8 py-7 text-lg transition-all duration-300 pulse-neon"
              >
                <Zap className="w-5 h-5 mr-2" />
                SHOP NOW
              </Button>
              
              <Button
                onClick={handleVisitShop}
                size="lg"
                variant="outline"
                className="border-[#7C3AED] text-[#A78BFA] hover:bg-[#7C3AED]/20 hover:text-white font-bold px-8 py-7 text-lg glass-card"
              >
                <ExternalLink className="w-5 h-5 mr-2" />
                VIEW ON SHOPEE
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0F0F23] to-transparent" />
    </section>
  );
}
