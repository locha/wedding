"use client";

import { motion } from "framer-motion";

interface EventCardProps {
  title: string;
  date: string;
  time: string;
  description: string;
  icon: string;
  index: number;
}

export default function EventCard({
  title,
  date,
  time,
  description,
  icon,
  index,
}: EventCardProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`flex items-center gap-4 sm:gap-8 ${
        isEven ? "flex-row" : "flex-row-reverse"
      }`}
    >
      {/* Card */}
      <div className="flex-1">
        <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-lg border border-sage-200 hover:border-rose-300 transition-colors group ornate-frame">
          {/* Icon */}
          <div className="text-4xl mb-4">{icon}</div>
          
          {/* Content */}
          <h3 className="font-display text-xl sm:text-2xl text-sage-700 font-semibold mb-3 group-hover:text-rose-600 transition-colors">
            {title}
          </h3>
          
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 text-sm font-body text-sage-600 bg-sage-100 px-4 py-1.5 rounded-full">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-body text-rose-600 bg-rose-100 px-4 py-1.5 rounded-full">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {time}
            </span>
          </div>
          
          <p className="font-body text-sage-600 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Timeline dot */}
      <div className="hidden sm:flex flex-col items-center">
        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-rose-400 to-rose-500 shadow-lg ring-4 ring-rose-100" />
      </div>

      {/* Spacer for alternating layout */}
      <div className="hidden sm:block flex-1" />
    </motion.div>
  );
}
