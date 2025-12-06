"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const headline = "Smarter Admissions with Education CRM";
  const headlineWords = headline.split(" ");

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="relative rounded-3xl shadow-xl overflow-hidden mx-4 h-full md:h-[420px] bg-cover bg-center"
      style={{ backgroundImage: "url(/assets/ctabb.webp)" }}
    >
      {/* Background overlay with glow effect */}
      <motion.div
        className="absolute inset-0 bg-[#e14d1b87] bg-opacity-30"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
      />
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-orange-500/20 via-transparent to-orange-500/10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.43, 0.13, 0.23, 0.96] }}
      />

      <div className="relative z-10 max-w-7xl mx-auto h-full px-6 py-10 flex flex-col lg:flex-row items-center justify-between">
        <div className="text-left lg:text-left mb-6 lg:mb-0">
          <motion.h2
            className="text-2xl md:text-5xl font-extrabold text-white leading-tight"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {headlineWords.map((word, index) => (
              <motion.span
                key={index}
                className="inline-block mr-2"
                initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                animate={
                  isInView
                    ? {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                      }
                    : { opacity: 0, y: 30, filter: "blur(10px)" }
                }
                transition={{
                  duration: 0.8,
                  delay: index * 0.12,
                  ease: [0.43, 0.13, 0.23, 0.96],
                }}
                style={{ willChange: "transform, opacity, filter" }}
              >
                {word}
                {index === 1 && <br />}
              </motion.span>
            ))}
          </motion.h2>
        </div>
        <div className="max-w-xl text-center lg:text-left">
          <motion.p
            className="text-white text-base sm:text-lg mb-5 leading-relaxed"
            initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
            animate={
              isInView
                ? {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }
                : { opacity: 0, y: 20, filter: "blur(5px)" }
            }
            transition={{
              duration: 1,
              delay: headlineWords.length * 0.12 + 0.3,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
            style={{ willChange: "transform, opacity, filter" }}
          >
            Our CRM helps you attract prospects, manage inquiries, automate communication, and convert leads into
            enrollments. Centralize your admissions process and grow smarter — not harder.
          </motion.p>
          <motion.button
            onClick={() => window.dispatchEvent(new Event("open-contact-modal"))}
            className="contactFabBtn inline-block px-6 py-3 bg-white text-[#e14d1b] font-semibold rounded-md hover:bg-gray-100 transition"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={
              isInView
                ? {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }
                : { opacity: 0, y: 20, scale: 0.95 }
            }
            transition={{
              duration: 0.8,
              delay: headlineWords.length * 0.12 + 0.6,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
            style={{ willChange: "transform, opacity" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Get A Demo
          </motion.button>
        </div>
      </div>
    </section>
  );
}
