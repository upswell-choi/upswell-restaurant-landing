"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/95 backdrop-blur shadow-sm" : "bg-transparent"
      )}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-brand-purple">upswell</span>
          <span className="text-xs font-semibold bg-brand-light text-brand-purple px-2 py-0.5 rounded-full">
            for Restaurants
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-brand-purple transition-colors">
            How It Works
          </a>
          <a href="#benefits" className="text-sm font-medium text-gray-600 hover:text-brand-purple transition-colors">
            Benefits
          </a>
          <a href="#faq" className="text-sm font-medium text-gray-600 hover:text-brand-purple transition-colors">
            FAQ
          </a>
          <a
            href="#partner"
            className="bg-brand-purple text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-brand-dark transition-colors"
          >
            Become a Partner
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4">
          <a href="#how-it-works" className="text-sm font-medium text-gray-700" onClick={() => setMenuOpen(false)}>
            How It Works
          </a>
          <a href="#benefits" className="text-sm font-medium text-gray-700" onClick={() => setMenuOpen(false)}>
            Benefits
          </a>
          <a href="#faq" className="text-sm font-medium text-gray-700" onClick={() => setMenuOpen(false)}>
            FAQ
          </a>
          <a
            href="#partner"
            className="bg-brand-purple text-white text-sm font-semibold px-5 py-2.5 rounded-full text-center hover:bg-brand-dark transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Become a Partner
          </a>
        </div>
      )}
    </nav>
  );
}
