"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";

export function TestimonialSlider() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];
  const initials = useMemo(
    () =>
      testimonial.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2),
    [testimonial.name]
  );

  function goToNext() {
    setActive((current) => (current + 1) % testimonials.length);
  }

  function goToPrevious() {
    setActive((current) => (current - 1 + testimonials.length) % testimonials.length);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
      <div className="glass rounded-lg p-6 dark:border-white/12 dark:bg-[#0e1a2b]/72 sm:p-8">
        <div className="flex items-center gap-2 text-primary">
          {Array.from({ length: testimonial.rating }).map((_, index) => (
            <Star key={index} className="h-5 w-5 fill-current" />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <Quote className="mt-8 h-9 w-9 text-primary/35" />
            <p className="mt-5 text-balance text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              &ldquo;{testimonial.quote}&rdquo;
            </p>
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-orange-gradient text-base font-bold text-white shadow-glow">
                  {initials}
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {testimonial.title}, {testimonial.company}
                  </p>
                </div>
              </div>
              <div className="rounded-lg border bg-background/70 px-4 py-3 dark:border-white/10 dark:bg-white/[0.045]">
                <p className="text-xs font-semibold uppercase text-muted-foreground">Outcome</p>
                <p className="mt-1 font-semibold text-primary">{testimonial.result}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="grid gap-4">
        <div className="glass rounded-lg p-5 dark:border-white/12 dark:bg-white/[0.055] sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-primary">Client proof</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">What product teams say after launch</h3>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="icon" onClick={goToPrevious} aria-label="Previous testimonial">
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <Button variant="secondary" size="icon" onClick={goToNext} aria-label="Next testimonial">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-3">
          {testimonials.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActive(index)}
              className={cn(
                "rounded-lg border bg-card p-4 text-left transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-soft dark:bg-white/[0.035]",
                active === index
                  ? "border-primary/50 bg-primary/10 shadow-glow dark:bg-primary/12"
                  : "border-border"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{item.company}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.result}</p>
                </div>
                <div className="flex text-primary">
                  {Array.from({ length: item.rating }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
