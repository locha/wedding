"use client";

import { motion } from "framer-motion";
import { OrnamentDivider, RoseGarland, FloralVine, Peacock } from "@/components/Decorations";

const timeline = [
  {
    year: "20XX",
    title: "First Meeting",
    description:
      "Add the story of how you first met. Was it at college, through friends, or perhaps a chance encounter? Share the magical moment that started it all.",
    icon: "👋",
  },
  {
    year: "20XX",
    title: "First Date",
    description:
      "Describe your first date. Where did you go? What made it special? Share those butterflies-in-the-stomach moments.",
    icon: "☕",
  },
  {
    year: "20XX",
    title: "Falling in Love",
    description:
      "When did you realize this was something special? Share the moments that made you fall deeply in love.",
    icon: "💕",
  },
  {
    year: "20XX",
    title: "The Proposal",
    description:
      "Tell the story of the proposal. Was it a surprise? Planned? Share the beautiful moment when you decided to spend your lives together.",
    icon: "💍",
  },
  {
    year: "2026",
    title: "Forever Begins",
    description:
      "And now, surrounded by family and friends in beautiful Ajmer, we begin our forever journey together.",
    icon: "🕉️",
  },
];

export default function StoryPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 bg-cream relative overflow-hidden">
      {/* Decorative elements */}
      <FloralVine className="absolute top-20 left-0 w-20 h-80 opacity-30 hidden lg:block" side="left" />
      <FloralVine className="absolute top-40 right-0 w-20 h-80 opacity-30 hidden lg:block" side="right" />
      
      {/* Peacocks */}
      <Peacock className="absolute bottom-20 left-8 w-24 h-32 opacity-20 hidden xl:block" facing="right" />
      <Peacock className="absolute bottom-40 right-8 w-24 h-32 opacity-20 hidden xl:block" facing="left" />
      
      {/* Background pattern */}
      <div className="absolute inset-0 bg-floral pointer-events-none" />

      {/* Header */}
      <section className="px-4 mb-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <RoseGarland className="mb-8" />
            
            <h1 className="font-script text-5xl sm:text-6xl lg:text-7xl text-rose-600 mb-6">
              Our Story
            </h1>
            
            <p className="font-body text-lg sm:text-xl text-sage-600 max-w-2xl mx-auto italic">
              Every love story is beautiful, but ours is our favorite. 
              Here&apos;s the journey that led us to forever.
            </p>
          </motion.div>

          <OrnamentDivider className="mt-12" />
        </div>
      </section>

      {/* Couple Introduction */}
      <section className="px-4 mb-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Groom */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 sm:p-10 shadow-lg border border-sage-200 text-center"
            >
              {/* Photo placeholder */}
              <div className="w-40 h-40 mx-auto mb-6 rounded-full bg-gradient-to-br from-sage-200 to-sage-400 flex items-center justify-center border-4 border-gold-400 shadow-lg overflow-hidden">
                <span className="text-6xl">🤵</span>
              </div>
              
              <h2 className="font-script text-4xl text-sage-600 mb-1">
                Ankit
              </h2>
              <p className="font-display text-lg text-rose-500 mb-4 tracking-wide">
                Khandelwal
              </p>
              
              <p className="font-body text-sage-600 leading-relaxed">
                Add a short bio about Ankit here. His hobbies, profession, 
                what makes him special, and perhaps a fun fact or two.
              </p>
            </motion.div>

            {/* Bride */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 sm:p-10 shadow-lg border border-sage-200 text-center"
            >
              {/* Photo placeholder */}
              <div className="w-40 h-40 mx-auto mb-6 rounded-full bg-gradient-to-br from-rose-200 to-rose-400 flex items-center justify-center border-4 border-gold-400 shadow-lg overflow-hidden">
                <span className="text-6xl">👰</span>
              </div>
              
              <h2 className="font-script text-4xl text-rose-500 mb-1">
                Spandita
              </h2>
              <p className="font-display text-lg text-sage-600 mb-4 tracking-wide">
                Mudgal
              </p>
              
              <p className="font-body text-sage-600 leading-relaxed">
                Add a short bio about Spandita here. Her hobbies, profession, 
                what makes her special, and perhaps a fun fact or two.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-4 mb-16 relative z-10">
        <div className="max-w-4xl mx-auto">
          <OrnamentDivider className="mb-12" />
          
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-script text-4xl text-rose-600 text-center mb-12"
          >
            Our Journey Together
          </motion.h2>

          {/* Timeline */}
          <div className="relative">
            {/* Center line */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose-200 via-sage-300 to-rose-200 sm:-translate-x-1/2" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-start gap-8 ${
                    index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 sm:left-1/2 w-10 h-10 -translate-x-1/2 bg-white rounded-full flex items-center justify-center text-xl shadow-lg z-10 border-2 border-rose-300">
                    {item.icon}
                  </div>

                  {/* Content card */}
                  <div className={`ml-16 sm:ml-0 sm:w-[calc(50%-2rem)] ${
                    index % 2 === 0 ? "sm:pr-8" : "sm:pl-8"
                  }`}>
                    <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-lg border border-sage-200">
                      <span className="inline-block bg-sage-100 text-sage-600 text-sm px-4 py-1.5 rounded-full font-body mb-3">
                        {item.year}
                      </span>
                      <h3 className="font-display text-xl text-rose-600 font-semibold mb-3">
                        {item.title}
                      </h3>
                      <p className="font-body text-sage-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <OrnamentDivider className="mb-12" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-sage-500 via-sage-600 to-sage-700 rounded-3xl p-8 sm:p-12 text-center shadow-xl relative overflow-hidden"
          >
            {/* Decorative pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-5 left-5 w-20 h-20 border border-white/40 rounded-full" />
              <div className="absolute bottom-5 right-5 w-32 h-32 border border-white/30 rounded-full" />
            </div>
            
            <div className="relative z-10">
              <span className="text-5xl text-gold-300/70">❝</span>
              <p className="font-body text-xl sm:text-2xl text-white/95 italic leading-relaxed -mt-4 mb-2">
                In all the world, there is no heart for me like yours.
                In all the world, there is no love for you like mine.
              </p>
              <span className="text-5xl text-gold-300/70">❞</span>
              
              <p className="font-body text-gold-200 mt-4">— Maya Angelou</p>
            </div>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center font-body text-sm text-sage-400 mt-8 italic"
          >
            * Please update this section with your actual story and photos
          </motion.p>
        </div>
      </section>
    </div>
  );
}
