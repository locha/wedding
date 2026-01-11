"use client";

import { motion } from "framer-motion";
import EventCard from "@/components/EventCard";
import { OrnamentDivider, RoseGarland, FloralVine } from "@/components/Decorations";

const events = [
  {
    title: "Haldi Ceremony",
    date: "February 3rd, 2026",
    time: "10:00 AM",
    description:
      "A sacred ritual where turmeric paste is applied to the bride and groom for purification and blessings. Join us for this vibrant yellow celebration filled with songs and laughter.",
    icon: "🌼",
  },
  {
    title: "Sagayi",
    date: "February 3rd, 2026",
    time: "4:00 PM",
    description:
      "The traditional engagement ceremony where families exchange gifts and blessings. Witness the beautiful exchange of rings and the formal announcement of our union.",
    icon: "💍",
  },
  {
    title: "Ghudchadhi & Baraat",
    date: "February 4th, 2026",
    time: "9:00 AM",
    description:
      "Watch the groom arrive on a decorated horse (Ghudchadhi) leading the grand wedding procession (Baraat) with music, dancing, and celebration through the streets.",
    icon: "🐎",
  },
  {
    title: "Varmala & Phere",
    date: "February 4th, 2026",
    time: "12:30 PM",
    description:
      "The sacred wedding ceremony begins with the exchange of garlands (Varmala), followed by the seven sacred vows (Saat Phere) around the holy fire.",
    icon: "🔥",
  },
  {
    title: "Sangeet",
    date: "February 4th, 2026",
    time: "7:30 PM",
    description:
      "An evening of music, dance, and celebration! Join us for performances, traditional Rajasthani music, and a night of joyous festivities.",
    icon: "🎶",
  },
];

export default function EventsPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 bg-cream relative overflow-hidden">
      {/* Decorative vines */}
      <FloralVine className="absolute top-20 left-0 w-20 h-80 opacity-30 hidden lg:block" side="left" />
      <FloralVine className="absolute top-40 right-0 w-20 h-80 opacity-30 hidden lg:block" side="right" />
      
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
              Wedding Events
            </h1>
            
            <p className="font-body text-lg sm:text-xl text-sage-600 max-w-2xl mx-auto">
              Join us for two days of traditional Rajasthani wedding celebrations 
              in the beautiful city of Ajmer.
            </p>
          </motion.div>

          <OrnamentDivider className="mt-12" />
        </div>
      </section>

      {/* Day 1 Events */}
      <section className="px-4 mb-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-sage-400" />
            <div className="bg-gradient-to-r from-sage-500 to-sage-600 text-white px-8 py-3 rounded-full font-display text-xl shadow-lg">
              📅 February 3rd, 2026
            </div>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-sage-400" />
          </motion.div>

          {/* Timeline line */}
          <div className="relative">
            <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sage-300 via-rose-300 to-sage-300" />
            
            <div className="space-y-12">
              {events.slice(0, 2).map((event, index) => (
                <EventCard key={event.title} {...event} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Day 2 Events */}
      <section className="px-4 mb-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-rose-400" />
            <div className="bg-gradient-to-r from-rose-500 to-rose-600 text-white px-8 py-3 rounded-full font-display text-xl shadow-lg">
              🕉️ February 4th, 2026
            </div>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-rose-400" />
          </motion.div>

          {/* Timeline line */}
          <div className="relative">
            <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose-300 via-gold-300 to-rose-300" />
            
            <div className="space-y-12">
              {events.slice(2).map((event, index) => (
                <EventCard key={event.title} {...event} index={index + 2} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dress Code */}
      <section className="px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <OrnamentDivider className="mb-12" />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 sm:p-10 shadow-lg border border-sage-200 text-center ornate-frame"
          >
            <h2 className="font-display text-2xl sm:text-3xl text-sage-700 mb-4 font-semibold">
              👗 Dress Code
            </h2>
            <p className="font-body text-lg text-sage-600 mb-8">
              We encourage traditional Rajasthani attire to celebrate our heritage
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 bg-rose-50 rounded-2xl border border-rose-200">
                <h3 className="font-display text-xl text-rose-600 mb-3">For Ladies</h3>
                <p className="font-body text-sage-600">
                  Sarees, Lehengas, or traditional Rajasthani Ghagra-Choli in vibrant colors
                </p>
              </div>
              <div className="p-6 bg-sage-50 rounded-2xl border border-sage-200">
                <h3 className="font-display text-xl text-sage-600 mb-3">For Gentlemen</h3>
                <p className="font-body text-sage-600">
                  Kurta-Pajama, Sherwani, or Jodhpuri suit with traditional Safa
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
