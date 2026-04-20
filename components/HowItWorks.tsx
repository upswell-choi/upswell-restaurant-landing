"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, UtensilsCrossed, Users } from "lucide-react";

const steps = [
  {
    icon: Brain,
    step: "01",
    title: "Diners Discover You",
    body:
      "Upswell users answer fun quiz questions about your restaurant — your story, your menu, your vibe. This builds genuine curiosity before they ever walk in.",
  },
  {
    icon: UtensilsCrossed,
    step: "02",
    title: "They Visit & Dine",
    body:
      "Motivated by vouchers and rewards, diners choose your restaurant over a chain. They upload their receipt through the Upswell app to claim their reward.",
  },
  {
    icon: Users,
    step: "03",
    title: "You Gain Loyal Regulars",
    body:
      "First-timers who discover you through Upswell are primed to return. Gamification builds habits — and habits build your regulars list.",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" ref={ref} className="py-24 bg-brand-muted">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="text-brand-purple font-semibold uppercase tracking-widest text-sm mb-3">
            How It Works
          </p>
          <h2 className="text-4xl font-bold text-gray-900">
            Simple for you. Exciting for diners.
          </h2>
          <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
            You focus on great food. Upswell handles the discovery.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-0.5 bg-brand-light" />

          <div className="grid md:grid-cols-3 gap-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                className="relative flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 * (i + 1) }}
              >
                <div className="relative z-10 w-16 h-16 bg-brand-purple rounded-2xl flex items-center justify-center shadow-lg shadow-brand-purple/20 mb-6">
                  <step.icon size={26} className="text-white" />
                </div>
                <span className="text-xs font-bold text-brand-accent tracking-widest mb-2">
                  STEP {step.step}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
