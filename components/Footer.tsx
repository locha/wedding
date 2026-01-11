"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-cream to-cream-dark border-t border-sage-200 relative overflow-hidden">
      {/* Decorative floral corners */}
      <div className="absolute top-0 left-0 w-32 h-32 opacity-20">
        <svg viewBox="0 0 100 100" className="w-full h-full text-sage-400">
          <path d="M0 0 Q50 20 40 60 Q30 80 0 100" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 opacity-20 transform scale-x-[-1]">
        <svg viewBox="0 0 100 100" className="w-full h-full text-sage-400">
          <path d="M0 0 Q50 20 40 60 Q30 80 0 100" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 relative z-10">
        {/* Decorative top element */}
        <div className="flex justify-center mb-10">
          <div className="flex items-center gap-4">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="text-gold-500 text-xl"
            >
              🪷
            </motion.div>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
          </div>
        </div>

        {/* Names */}
        <div className="text-center mb-10">
          <h2 className="font-script text-4xl sm:text-5xl text-rose-600 mb-2">
            Ankit <span className="text-gold-500">&</span> Spandita
          </h2>
          <p className="font-body text-lg text-sage-600 mt-4 tracking-wide">
            February 4, 2026 • Ajmer, Rajasthan
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap justify-center gap-8 mb-10">
          {[
            { href: "/", label: "Home" },
            { href: "/events", label: "Events" },
            { href: "/venue", label: "Venue" },
            { href: "/story", label: "Our Story" },
          ].map((link, index) => (
            <span key={link.href} className="flex items-center gap-8">
              <Link
                href={link.href}
                className="font-body text-sage-600 hover:text-rose-600 transition-colors tracking-wide"
              >
                {link.label}
              </Link>
              {index < 3 && <span className="text-gold-400 hidden sm:inline">❧</span>}
            </span>
          ))}
        </div>

        {/* Decorative elements */}
        <div className="flex justify-center gap-3 mb-10">
          {["🪷", "🪔", "🪷", "🪔", "🪷"].map((emoji, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="text-lg"
            >
              {emoji}
            </motion.div>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="font-body text-sm text-sage-500">
            Made with ❤️ for our special day
          </p>
          <p className="font-body text-xs text-sage-400 mt-2 tracking-widest">
            #AnkitWedsSpandita
          </p>
        </div>
      </div>
    </footer>
  );
}
