"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, DollarSign, RefreshCcw } from "lucide-react";

const pains = [
  {
    icon: MapPin,
    title: "Hard to Get Discovered",
    body:
      "New diners don't know you exist — and they won't unless you spend big on ads or hope for a lucky review.",
  },
  {
    icon: DollarSign,
    title: "Thin Margins, High Costs",
    body:
      "Traditional marketing eats into already-tight margins. Every dollar spent on ads is a dollar not in your pocket.",
  },
  {
    icon: RefreshCcw,
    title: "First-Timers Don't Return",
    body:
      "Getting someone in the door once is hard. Getting them back without a loyalty hook? Even harder.",
  },
];

export default function PainPoints() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="text-brand-purple font-semibold uppercase tracking-widest text-sm mb-3">
            The Challenge
          </p>
          <h2 className="text-4xl font-bold text-gray-900">
            Running a restaurant is hard enough.
          </h2>
          <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
            You shouldn&apos;t have to be a marketing expert too.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {pains.map((pain, i) => (
            <motion.div
              key={pain.title}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (i + 1) }}
            >
              <div className="w-12 h-12 bg-brand-light rounded-xl flex items-center justify-center mb-5">
                <pain.icon size={22} className="text-brand-purple" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{pain.title}</h3>
              <p className="text-gray-500 leading-relaxed">{pain.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
