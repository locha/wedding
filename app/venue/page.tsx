"use client";

import { motion } from "framer-motion";
import { OrnamentDivider, RoseGarland, FloralVine } from "@/components/Decorations";

const venues = [
  {
    day: "February 3rd",
    name: "Venue Name - Day 1",
    address: "Address Line 1, Address Line 2, Ajmer, Rajasthan - 305001",
    events: ["Haldi Ceremony", "Sagayi"],
    mapUrl: "https://maps.google.com/?q=Ajmer,Rajasthan",
    color: "sage",
  },
  {
    day: "February 4th",
    name: "Venue Name - Day 2",
    address: "Address Line 1, Address Line 2, Ajmer, Rajasthan - 305001",
    events: ["Ghudchadhi & Baraat", "Varmala & Phere", "Sangeet"],
    mapUrl: "https://maps.google.com/?q=Ajmer,Rajasthan",
    color: "rose",
  },
];

const travelTips = [
  {
    icon: "✈️",
    title: "By Air",
    description:
      "The nearest airport is Jaipur International Airport (JAI), approximately 135 km from Ajmer. Taxis and buses are available from the airport.",
  },
  {
    icon: "🚂",
    title: "By Train",
    description:
      "Ajmer Junction is well-connected to major cities. Trains from Delhi, Mumbai, and Jaipur run frequently.",
  },
  {
    icon: "🚗",
    title: "By Road",
    description:
      "Ajmer is connected via NH-48. It's about 2 hours from Jaipur and 6 hours from Delhi by car.",
  },
];

const accommodations = [
  {
    name: "Hotel Placeholder 1",
    type: "Luxury",
    distance: "2 km from venue",
    contact: "+91 XXXXX XXXXX",
  },
  {
    name: "Hotel Placeholder 2",
    type: "Mid-range",
    distance: "1.5 km from venue",
    contact: "+91 XXXXX XXXXX",
  },
  {
    name: "Hotel Placeholder 3",
    type: "Budget-friendly",
    distance: "1 km from venue",
    contact: "+91 XXXXX XXXXX",
  },
];

export default function VenuePage() {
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
              Venue & Travel
            </h1>
            
            <p className="font-body text-lg sm:text-xl text-sage-600 max-w-2xl mx-auto">
              Join us in the historic city of Ajmer, Rajasthan — the land of 
              vibrant colors, royal heritage, and warm hospitality.
            </p>
          </motion.div>

          <OrnamentDivider className="mt-12" />
        </div>
      </section>

      {/* Venue Cards */}
      <section className="px-4 mb-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {venues.map((venue, index) => (
              <motion.div
                key={venue.day}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg border border-sage-200"
              >
                {/* Header */}
                <div
                  className={`px-6 py-4 ${
                    venue.color === "sage"
                      ? "bg-gradient-to-r from-sage-500 to-sage-600"
                      : "bg-gradient-to-r from-rose-500 to-rose-600"
                  }`}
                >
                  <h3 className="font-display text-2xl text-white font-semibold">{venue.day}</h3>
                </div>
                
                {/* Content */}
                <div className="p-6 sm:p-8">
                  <h4 className="font-display text-xl text-sage-700 font-semibold mb-2">
                    {venue.name}
                  </h4>
                  <p className="font-body text-sage-500 mb-6 text-sm">
                    {venue.address}
                  </p>
                  
                  {/* Events list */}
                  <div className="mb-6">
                    <p className="font-body text-sm text-sage-500 mb-3">Events:</p>
                    <div className="flex flex-wrap gap-2">
                      {venue.events.map((event) => (
                        <span
                          key={event}
                          className="inline-block bg-gold-100 text-gold-700 text-sm px-3 py-1.5 rounded-full font-body"
                        >
                          {event}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Map link */}
                  <a
                    href={venue.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 font-body text-white px-5 py-2.5 rounded-full transition-all hover:scale-105 ${
                      venue.color === "sage"
                        ? "bg-sage-500 hover:bg-sage-600"
                        : "bg-rose-500 hover:bg-rose-600"
                    }`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Get Directions
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="px-4 mb-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg border border-sage-200"
          >
            <div className="aspect-video bg-cream-dark flex items-center justify-center">
              <div className="text-center p-8">
                <span className="text-6xl mb-4 block">🗺️</span>
                <p className="font-display text-2xl text-rose-600 mb-2 font-semibold">Ajmer, Rajasthan</p>
                <p className="font-body text-sage-500 mb-6">
                  Interactive map will display here
                </p>
                <a
                  href="https://maps.google.com/?q=Ajmer,Rajasthan,India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-body bg-rose-500 text-white px-6 py-3 rounded-full hover:bg-rose-600 transition-all hover:scale-105"
                >
                  Open in Google Maps
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Travel Tips */}
      <section className="px-4 mb-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          <OrnamentDivider className="mb-12" />
          
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-script text-4xl text-rose-600 text-center mb-12"
          >
            How to Reach Ajmer
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6">
            {travelTips.map((tip, index) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-lg border border-sage-200 text-center"
              >
                <span className="text-4xl block mb-4">{tip.icon}</span>
                <h3 className="font-display text-xl text-sage-700 font-semibold mb-3">
                  {tip.title}
                </h3>
                <p className="font-body text-sage-600 text-sm leading-relaxed">
                  {tip.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accommodations */}
      <section className="px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <OrnamentDivider className="mb-12" />
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-script text-4xl text-rose-600 mb-4">
              Where to Stay
            </h2>
            <p className="font-body text-sage-600">
              Here are some accommodation options near the venue
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {accommodations.map((hotel, index) => (
              <motion.div
                key={hotel.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-sage-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-display text-lg text-sage-700 font-semibold">
                    {hotel.name}
                  </h3>
                  <span className="bg-gold-100 text-gold-700 text-xs px-3 py-1 rounded-full font-body">
                    {hotel.type}
                  </span>
                </div>
                <p className="font-body text-sm text-sage-500 mb-2 flex items-center gap-2">
                  <span>📍</span> {hotel.distance}
                </p>
                <p className="font-body text-sm text-sage-500 flex items-center gap-2">
                  <span>📞</span> {hotel.contact}
                </p>
              </motion.div>
            ))}
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center font-body text-sm text-sage-400 mt-8 italic"
          >
            * Please update this section with actual hotel details
          </motion.p>
        </div>
      </section>
    </div>
  );
}
