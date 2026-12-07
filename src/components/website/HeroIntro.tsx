import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Editorial introduction that sits immediately before the scroll-driven
 * construction journey. All copy is reused from the existing site content.
 */
export function HeroIntro() {
  return (
    <section className="relative overflow-hidden bg-brand-ivory text-brand-charcoal">
      {/* Restrained architectural rule */}
      <div className="absolute inset-x-0 top-0 h-px bg-brand-gold/40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Main heading */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-mono font-semibold tracking-[0.25em] text-brand-gold uppercase">
              <span className="h-px w-8 bg-brand-gold" />
              <span>OAKS AFRICA GROUP</span>
            </div>

            <h1 className="mt-6 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-navy leading-[1.08]">
              Every great project begins with a vision.
            </h1>
          </div>

          {/* Description and calls to action */}
          <div className="lg:col-span-5 lg:pt-1">
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-brand-charcoal/80">
              Transforming ideas into opportunities through thoughtful planning and
              engineering. OAKS AFRICA GROUP is a premier engineering, architectural
              design, and general contracting enterprise delivering commercial towers,
              residential estates, and civil infrastructure.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center space-x-2 bg-brand-navy hover:bg-brand-slate text-white px-6 py-3.5 rounded-sm font-semibold text-sm tracking-wide shadow-md transition-all duration-200 group"
              >
                <span>Explore Our Projects</span>
                <ArrowRight className="w-4 h-4 text-brand-gold transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact?tab=rfq"
                className="inline-flex items-center space-x-2 border border-brand-navy/20 hover:border-brand-gold text-brand-navy px-6 py-3.5 rounded-sm font-semibold text-sm tracking-wide transition-colors"
              >
                <span>Request a Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
