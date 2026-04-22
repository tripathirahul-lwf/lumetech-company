"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import { Activity, Briefcase, Factory, HeartPulse, Landmark, ShoppingCart, Tractor, Users, Wallet } from "lucide-react";
import { featuredCollaborations } from "@/lib/data";
import { cn } from "@/lib/utils";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

const iconMap: Record<string, any> = {
  Activity, Briefcase, Factory, HeartPulse, Landmark, ShoppingCart, Tractor, Users, Wallet
};

export function FeaturedCollaborations() {
  return (
    <section className="py-20 overflow-hidden relative bg-white dark:bg-background">
      <div className="container text-center mb-12">
        <h2 className="text-3xl font-semibold sm:text-4xl text-foreground">
          Featured <span className="text-primary">Collaborations</span>
        </h2>
      </div>

      <div className="w-full max-w-6xl mx-auto px-4 relative">
        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          initialSlide={2}
          coverflowEffect={{
            rotate: 0,
            stretch: 60,
            depth: 150,
            modifier: 1,
            slideShadows: false,
          }}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          modules={[EffectCoverflow, Pagination, Autoplay]}
          className="w-full !pb-16"
        >
          {featuredCollaborations.map((collab) => {
            const Icon = iconMap[collab.icon] || Briefcase;

            return (
              <SwiperSlide key={collab.title} className="!w-[280px] sm:!w-[340px] transition-all duration-300">
                {({ isActive }) => (
                  <div
                    className={cn(
                      "flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-[#fcfaf8] to-[#f4ebe1] dark:from-[#1e293b] dark:to-[#0f172a] transition-all duration-500 min-h-[320px]",
                      isActive
                        ? "shadow-[0_15px_40px_-10px_rgba(249,115,22,0.25)] border border-primary/20 opacity-100 scale-100"
                        : "shadow-none border border-transparent opacity-40 scale-90"
                    )}
                  >
                    <div className="h-20 w-20 rounded-[1.25rem] bg-[#f0dcb5]/60 dark:bg-orange-950/40 flex items-center justify-center mb-6">
                      <Icon className="h-8 w-8 text-foreground" strokeWidth={1.5} />
                    </div>

                    <h3 className="text-xl font-bold mb-2 text-center text-foreground">{collab.title}</h3>
                    <p className="text-sm text-muted-foreground text-center mb-6 line-clamp-2 min-h-[40px]">
                      {collab.description}
                    </p>

                    <div className="mt-auto px-5 py-1.5 rounded-full bg-primary/10 dark:bg-primary/20 text-primary text-[13px] font-semibold">
                      {collab.category}
                    </div>
                  </div>
                )}
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Global Styles for Swiper Pagination */}
        <style dangerouslySetInnerHTML={{__html: `
          .swiper-pagination-bullet {
            background-color: #f97316 !important;
            opacity: 0.25;
            width: 8px;
            height: 8px;
            transition: all 0.3s ease;
          }
          .swiper-pagination-bullet-active {
            opacity: 1 !important;
            width: 24px !important;
            border-radius: 4px !important;
          }
        `}} />
      </div>
    </section>
  );
}
