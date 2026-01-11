"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import CountdownTimer from "@/components/CountdownTimer";
import { FloatingPetals, RoseGarland, OrnamentDivider, Peacock, FloralVine } from "@/components/Decorations";

export default function Home() {
  return (
    <>
      <FloatingPetals />
      
      {/* Hero Section with Photo */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image - using CSS background for easier fallback */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/images/hero.jpg')`,
            backgroundColor: '#2d3436',
          }}
        />
        {/* Fallback gradient if no image */}
        <div className="absolute inset-0 bg-gradient-to-br from-sage-700/90 via-sage-800/80 to-rose-900/70" 
          style={{ mixBlendMode: 'multiply' }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/60" />
        <div className="absolute inset-0 vignette" />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
          {/* Pre-title */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-body text-lg sm:text-xl text-white/90 mb-6 tracking-widest uppercase"
          >
            Together with their families
          </motion.p>
          
          {/* Names - styled like the photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="font-script text-6xl sm:text-8xl lg:text-9xl text-white text-elegant-shadow">
              Ankit
            </h1>
            <motion.span
              className="inline-block font-script text-5xl sm:text-6xl text-gold-400 my-2"
              animate={{ 
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              &
            </motion.span>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white tracking-widest uppercase text-elegant-shadow">
              Spandita
            </h1>
          </motion.div>
          
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="font-body text-lg sm:text-xl text-white/90 mb-4 italic"
          >
            seek your blessings as they unite in sacred marriage
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="font-body text-base sm:text-lg text-white/80 mb-10"
          >
            and celebrate this auspicious occasion
          </motion.p>
          
          {/* Date */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-4 sm:gap-6 bg-white/10 backdrop-blur-md rounded-2xl px-6 sm:px-10 py-4 sm:py-6 border border-white/20">
              <div className="text-center">
                <p className="font-display text-xl sm:text-2xl text-white font-semibold">Wednesday</p>
              </div>
              <div className="w-px h-12 bg-gold-400/50" />
              <div className="text-center">
                <p className="font-display text-2xl sm:text-3xl text-gold-400 font-bold">4 February</p>
              </div>
              <div className="w-px h-12 bg-gold-400/50" />
              <div className="text-center">
                <p className="font-display text-xl sm:text-2xl text-white font-semibold">2026</p>
              </div>
            </div>
          </motion.div>
          
          {/* Location */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="font-body text-lg text-white/90 tracking-wide"
          >
            Ajmer, Rajasthan
          </motion.p>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg className="w-6 h-10 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 40">
            <rect x="1" y="1" width="22" height="38" rx="11" strokeWidth="2" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
          </svg>
        </motion.div>
      </section>

      {/* Countdown Section */}
      <section className="py-20 px-4 bg-cream relative overflow-hidden">
        {/* Decorative elements */}
        <FloralVine className="absolute top-0 left-0 w-16 h-64 opacity-40 hidden lg:block" side="left" />
        <FloralVine className="absolute top-0 right-0 w-16 h-64 opacity-40 hidden lg:block" side="right" />
        
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <RoseGarland className="mb-8" />
            
            <h2 className="font-script text-4xl sm:text-5xl text-rose-600 mb-4">
              Counting Down
            </h2>
            <p className="font-body text-lg text-sage-600 mb-10">
              to the beginning of forever
            </p>
            
            <CountdownTimer />
          </motion.div>
        </div>
      </section>

      {/* Events Overview */}
      <section className="py-20 px-4 bg-gradient-to-b from-cream to-cream-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-floral" />
        
        {/* Peacocks */}
        <Peacock className="absolute bottom-0 left-4 w-20 h-28 opacity-30 hidden lg:block" facing="right" />
        <Peacock className="absolute bottom-0 right-4 w-20 h-28 opacity-30 hidden lg:block" facing="left" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <OrnamentDivider className="max-w-2xl mx-auto mb-16" />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-script text-4xl sm:text-5xl text-rose-600 mb-4">
              Wedding Celebrations
            </h2>
            <p className="font-body text-lg text-sage-600 max-w-2xl mx-auto">
              Join us for two days of traditional Rajasthani festivities, filled with joy, 
              music, and the blessings of our loved ones.
            </p>
          </motion.div>

          {/* Event cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Day 1 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-sage-200 ornate-frame"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🌅</span>
                <h3 className="font-display text-2xl text-sage-700 font-semibold">February 3rd</h3>
              </div>
              <ul className="space-y-4">
                <li className="font-body text-sage-700 flex items-center gap-3">
                  <span className="text-rose-400 text-lg">🪷</span>
                  <span>Haldi Ceremony — <span className="text-rose-600">10:00 AM</span></span>
                </li>
                <li className="font-body text-sage-700 flex items-center gap-3">
                  <span className="text-rose-400 text-lg">🪷</span>
                  <span>Sagayi — <span className="text-rose-600">4:00 PM</span></span>
                </li>
              </ul>
            </motion.div>

            {/* Day 2 */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-sage-200 ornate-frame"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🕉️</span>
                <h3 className="font-display text-2xl text-rose-700 font-semibold">February 4th</h3>
              </div>
              <ul className="space-y-4">
                <li className="font-body text-sage-700 flex items-center gap-3">
                  <span className="text-rose-400 text-lg">🪷</span>
                  <span>Ghudchadhi & Baraat — <span className="text-rose-600">9:00 AM</span></span>
                </li>
                <li className="font-body text-sage-700 flex items-center gap-3">
                  <span className="text-rose-400 text-lg">🪷</span>
                  <span>Varmala & Phere — <span className="text-rose-600">12:30 PM</span></span>
                </li>
                <li className="font-body text-sage-700 flex items-center gap-3">
                  <span className="text-rose-400 text-lg">🪷</span>
                  <span>Sangeet — <span className="text-rose-600">7:30 PM</span></span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link
              href="/events"
              className="inline-flex items-center gap-2 font-body text-lg bg-gradient-to-r from-rose-500 to-rose-600 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              View Full Schedule
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
          
          <OrnamentDivider className="max-w-2xl mx-auto mt-16" />
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-sage-500 via-sage-600 to-sage-700 relative overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border border-white/30 rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border border-white/20 rounded-full" />
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-3xl mx-auto text-center"
        >
          <span className="text-6xl text-gold-300/60">❝</span>
          <p className="font-body text-xl sm:text-2xl text-white/95 italic leading-relaxed -mt-4 mb-2">
            Two souls, one heart — bound by tradition, blessed by family, 
            united in love forever.
          </p>
          <span className="text-6xl text-gold-300/60">❞</span>
        </motion.div>
      </section>

      {/* Navigation Cards */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                href: "/events",
                icon: "🎊",
                title: "Events",
                description: "Explore our wedding ceremony schedule",
              },
              {
                href: "/venue",
                icon: "🏰",
                title: "Venue",
                description: "Find directions and accommodation info",
              },
              {
                href: "/story",
                icon: "💕",
                title: "Our Story",
                description: "Learn how our journey began",
              },
            ].map((card, index) => (
              <motion.div
                key={card.href}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={card.href}
                  className="block bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-sage-200 hover:border-rose-300 hover:shadow-xl transition-all group"
                >
                  <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform">
                    {card.icon}
                  </span>
                  <h3 className="font-display text-2xl text-sage-700 mb-2 group-hover:text-rose-600 transition-colors">
                    {card.title}
                  </h3>
                  <p className="font-body text-sage-600">
                    {card.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
