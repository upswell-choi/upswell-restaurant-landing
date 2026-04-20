"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  TrendingUp,
  BadgeDollarSign,
  Search,
  GraduationCap,
  UserCheck,
  Zap,
} from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "More Foot Traffic",
    body: "Reward-motivated diners actively seek out partner restaurants. Every quiz completed is a new diner primed to visit.",
  },
  {
    icon: BadgeDollarSign,
    title: "Zero Ad Spend",
    body: "No Facebook campaigns. No Yelp ads. No boosted posts. Upswell drives discovery through gamification, not paid reach.",
  },
  {
    icon: Search,
    title: "Instant Discovery",
    body: "Get in front of local food enthusiasts who are actively looking to try something new — not just scrolling past your ad.",
  },
  {
    icon: GraduationCap,
    title: "Staff Training Included",
    body: "Upswell provides training resources to help your team deliver the great experience diners expect after getting excited through the app.",
  },
  {
    icon: UserCheck,
    title: "Real Diners, Not Bots",
    body: "Receipt verification means every reward goes to a genuine visit. You get real customers, not inflated vanity metrics.",
  },
  {
    icon: Zap,
    title: "Simple Setup",
    body: "Onboarding takes minutes, not weeks. No integrations, no POS changes, no technical headaches. Just partner and get started.",
  },
];

export default function Benefits() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="benefits" ref={ref} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="text-brand-purple font-semibold uppercase tracking-widest text-sm mb-3">
            Why Upswell
          </p>
          <h2 className="text-4xl font-bold text-gray-900">
            Everything you need. Nothing you don&apos;t.
          </h2>
          <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
            Built for independent restaurants that want growth without the overhead.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              className="group p-8 rounded-2xl border border-gray-100 hover:border-brand-purple/30 hover:shadow-lg hover:shadow-brand-purple/5 transition-all duration-300"
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 * (i + 1) }}
            >
              <div className="w-11 h-11 bg-brand-light rounded-xl flex items-center justify-center mb-5 group-hover:bg-brand-purple/10 transition-colors">
                <b.icon size={20} className="text-brand-purple" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{b.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{b.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
