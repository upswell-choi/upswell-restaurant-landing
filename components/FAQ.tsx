"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How much does it cost to partner with Upswell?",
    a: "Getting started with Upswell is free. Upswell's revenue comes from the diner-facing side of the platform. You benefit from the foot traffic without any upfront fees or subscription costs.",
  },
  {
    q: "How long does setup take?",
    a: "Most restaurants are live within 24 hours of signing up. Our team handles creating your quiz content, setting up your profile, and onboarding you to the platform. You just approve and you're ready to welcome new guests.",
  },
  {
    q: "How do the diner rewards work — do I pay them?",
    a: "No. Upswell handles all diner rewards and Venmo payouts. Diners upload their receipt to our app after visiting your restaurant, and we verify and process the reward. You don't manage any of that.",
  },
  {
    q: "Will Upswell diners really become regulars?",
    a: "Diners who discover restaurants through Upswell are engaged and curious — they've already learned about your story and menu before arriving. That context builds a genuine connection, making repeat visits far more likely than a one-off Groupon user.",
  },
  {
    q: "Is Upswell available in my area?",
    a: "Upswell is currently available across California and actively expanding throughout the US. Reach out and we'll confirm coverage in your city — or put you on the early-access list for your market.",
  },
  {
    q: "Do I need to change my POS or any existing systems?",
    a: "No integrations required. Upswell works entirely through the diner's mobile app and a receipt upload. There's nothing to install or connect on your side.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="font-semibold text-gray-900 pr-4">{q}</span>
        <ChevronDown
          size={18}
          className={cn(
            "text-brand-purple flex-shrink-0 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      {open && (
        <div className="px-6 pb-6 text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
          {a}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" ref={ref} className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="text-brand-purple font-semibold uppercase tracking-widest text-sm mb-3">
            FAQ
          </p>
          <h2 className="text-4xl font-bold text-gray-900">Common questions.</h2>
        </motion.div>

        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
