"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Empower() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const cards = [
    { title: "Admission", img: "/assets/addmission.webp", bg: "bg-blue-50" },
    { title: "Application Automation", img: "/assets/application.webp", bg: "bg-green-50" },
    { title: "Graduates Engine", img: "/assets/ge.webp", bg: "bg-red-50" },
    { title: "Counselor Management", img: "/assets/counseler.webp", bg: "bg-yellow-50" },
    { title: "Community", img: "/assets/community.webp", bg: "bg-purple-50" },
  ];

  const firstLine = "Empower your institution with an";
  const secondLine = "end-to-end admission solution";
  const firstLineWords = firstLine.split(" ");
  const secondLineWords = secondLine.split(" ");

  return (
    <section ref={sectionRef} className="lg:py-20 py-10 px-4 bg-linear-to-b from-white to-gray-50 relative overflow-hidden" id="empower">
      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-transparent"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      />

      <div className="max-w-7xl mx-auto text-center mb-16 relative z-10">
        <motion.h2
          className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 leading-snug px-4 sm:px-0"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span>
            {firstLineWords.map((word, index) => (
              <motion.span
                key={`first-${index}`}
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
                  delay: index * 0.1,
                  ease: [0.43, 0.13, 0.23, 0.96],
                }}
                style={{ willChange: "transform, opacity, filter" }}
              >
                {word}
              </motion.span>
            ))}
          </span>
          <span className="hidden lg:inline"><br /></span>
          <span>
            {secondLineWords.map((word, index) => {
              const isHighlight = word === "end-to-end" || word === "admission" || word === "solution";
              return (
                <motion.span
                  key={`second-${index}`}
                  className={`inline-block mr-2 ${isHighlight ? "text-[#e14d1b]" : ""}`}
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
                    delay: firstLineWords.length * 0.1 + 0.2 + index * 0.1,
                    ease: [0.43, 0.13, 0.23, 0.96],
                  }}
                  style={{ willChange: "transform, opacity, filter" }}
                >
                  {word}
                </motion.span>
              );
            })}
          </span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-7xl mx-auto relative z-10">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            className="bg-white border border-gray-200 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition relative overflow-hidden"
            initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
            animate={
              isInView
                ? {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }
                : { opacity: 0, y: 50, filter: "blur(10px)" }
            }
            transition={{
              duration: 0.8,
              delay: (firstLineWords.length + secondLineWords.length) * 0.1 + 0.5 + index * 0.15,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
            style={{ willChange: "transform, opacity, filter" }}
            whileHover={{ y: -5, scale: 1.02 }}
          >
            {/* Glowing corner accent */}
            <motion.div
              className={`absolute top-0 right-0 w-24 h-24 ${card.bg.replace('bg-', 'bg-').replace('-50', '-500')} opacity-20 rounded-full blur-2xl`}
              initial={{ scale: 0, opacity: 0 }}
              animate={
                isInView
                  ? {
                      scale: 1,
                      opacity: [0, 0.2, 0.15],
                    }
                  : { scale: 0, opacity: 0 }
              }
              transition={{
                duration: 1.2,
                delay: (firstLineWords.length + secondLineWords.length) * 0.1 + 0.7 + index * 0.15,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
            />

            <motion.div
              className={`w-20 h-20 mx-auto mb-4 ${card.bg} rounded-xl flex items-center justify-center relative z-10`}
              initial={{ opacity: 0, scale: 0 }}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      scale: 1,
                    }
                  : { opacity: 0, scale: 0 }
              }
              transition={{
                duration: 0.6,
                delay: (firstLineWords.length + secondLineWords.length) * 0.1 + 0.6 + index * 0.15,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
              style={{ willChange: "transform, opacity" }}
            >
              <img src={card.img} alt={card.title} className="w-full h-full object-contain" />
            </motion.div>
            <motion.h3
              className="text-lg font-semibold text-gray-900"
              initial={{ opacity: 0, y: 15 }}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      y: 0,
                    }
                  : { opacity: 0, y: 15 }
              }
              transition={{
                duration: 0.6,
                delay: (firstLineWords.length + secondLineWords.length) * 0.1 + 0.8 + index * 0.15,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
              style={{ willChange: "transform, opacity" }}
            >
              {card.title}
            </motion.h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
