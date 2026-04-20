"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, TrendingUp } from "lucide-react";

function FadeUp({ delay = 0, children }: { delay?: number; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-muted via-white to-brand-light pt-16">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-purple/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-brand-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <FadeUp delay={0}>
          <div className="inline-flex items-center gap-2 bg-white border border-brand-light shadow-sm rounded-full px-4 py-2 mb-8">
            <TrendingUp size={14} className="text-brand-purple" />
            <span className="text-sm font-medium text-brand-purple">
              Trusted by restaurants across California
            </span>
          </div>
        </FadeUp>

        {/* Headline */}
        <FadeUp delay={0.1}>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight tracking-tight mb-6">
            Bring More Diners{" "}
            <span className="text-brand-purple">Through Your Door</span>
          </h1>
        </FadeUp>

        {/* Sub-headline */}
        <FadeUp delay={0.2}>
          <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto mb-10 leading-relaxed">
            Upswell Play gamifies dining out — rewarding locals for discovering{" "}
            <em>your</em> restaurant. Zero ad spend. Real foot traffic. Loyal regulars.
          </p>
        </FadeUp>

        {/* CTAs */}
        <FadeUp delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#partner"
              className="inline-flex items-center gap-2 bg-brand-purple text-white font-semibold px-8 py-4 rounded-full text-lg hover:bg-brand-dark transition-colors shadow-lg shadow-brand-purple/20"
            >
              Partner with Upswell
              <ArrowRight size={18} />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 bg-white text-brand-purple font-semibold px-8 py-4 rounded-full text-lg border-2 border-brand-light hover:border-brand-purple transition-colors"
            >
              See How It Works
            </a>
          </div>
        </FadeUp>

        {/* Social proof strip */}
        <FadeUp delay={0.4}>
          <div className="mt-16 flex flex-wrap justify-center items-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="#6B3FA0" className="text-brand-purple" />
              ))}
              <span className="ml-2 font-medium text-gray-600">Loved by local restaurants</span>
            </div>
            <span className="hidden sm:block">•</span>
            <span>Venmo payouts handled by us</span>
            <span className="hidden sm:block">•</span>
            <span>Free to get started</span>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
