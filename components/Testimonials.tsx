"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maria T.",
    role: "Owner, La Mesa Cocina",
    location: "Los Angeles, CA",
    quote:
      "We joined Upswell skeptically, but within the first month we had tables from people who knew our restaurant's story before they even sat down. That kind of warm foot traffic is priceless.",
    stars: 5,
  },
  {
    name: "James K.",
    role: "GM, Harbor Bites",
    location: "San Diego, CA",
    quote:
      "I was spending $800/month on Yelp ads with mediocre returns. Upswell brought in real, enthusiastic diners who uploaded receipts and came back. The ROI is completely different.",
    stars: 5,
  },
  {
    name: "Priya N.",
    role: "Co-Owner, Spice Garden",
    location: "San Francisco, CA",
    quote:
      "The setup took 20 minutes. Upswell handled everything — the quiz content, the diner rewards, the payouts. All I had to do was be ready to welcome new guests.",
    stars: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-brand-muted to-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="text-brand-purple font-semibold uppercase tracking-widest text-sm mb-3">
            Restaurant Partners
          </p>
          <h2 className="text-4xl font-bold text-gray-900">
            Owners who took the leap.
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Real restaurants. Real results.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="bg-white rounded-2xl p-8 shadow-sm border border-brand-light relative"
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.12 * (i + 1) }}
            >
              <Quote
                size={32}
                className="text-brand-light absolute top-6 right-6"
                fill="currentColor"
              />
              <div className="flex gap-1 mb-5">
                {[...Array(t.stars)].map((_, s) => (
                  <Star key={s} size={14} fill="#6B3FA0" className="text-brand-purple" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-6 italic">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <p className="font-bold text-gray-900">{t.name}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
                <p className="text-xs text-brand-purple mt-0.5">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
