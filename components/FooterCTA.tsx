"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function FooterCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <>
      {/* CTA Section */}
      <section id="partner" ref={ref} className="py-24 bg-brand-purple relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-dark/40 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-accent/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Start Bringing in More Diners Today
            </h2>
            <p className="text-brand-light text-xl mb-10 opacity-90">
              Join hundreds of local restaurants already growing with Upswell.
              Free to get started. No contracts.
            </p>

            {submitted ? (
              <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 text-white rounded-full px-8 py-4 text-lg font-semibold">
                <CheckCircle size={22} className="text-green-300" />
                We&apos;ll be in touch shortly!
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  placeholder="your@restaurant.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 rounded-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-white text-brand-purple font-bold px-7 py-3.5 rounded-full hover:bg-brand-light transition-colors whitespace-nowrap"
                >
                  Get Started
                  <ArrowRight size={16} />
                </button>
              </form>
            )}

            <p className="text-white/50 text-sm mt-5">
              No spam. No contracts. Cancel anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-white text-xl font-bold">upswell</span>
            <p className="text-sm mt-1">Get paid to dine out.</p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <a href="https://www.upswell.ai" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Main Site
            </a>
            <a href="#how-it-works" className="hover:text-white transition-colors">
              How It Works
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
            <a href="#partner" className="hover:text-white transition-colors">
              Partner With Us
            </a>
          </div>
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} Upswell. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
