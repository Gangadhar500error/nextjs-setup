"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function WhyDoWeNeed() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const items = [
    { title: "Easy-to-use", subtitle: "Admission CRM Software" },
    { title: "Centralized", subtitle: "Lead Management System" },
    { title: "Digitized", subtitle: "Enrollment & Admission Process" },
    { title: "Automated", subtitle: "Follow-ups & Communication" },
    { title: "Real-time", subtitle: "Reports & Analytics" },
  ];

  // Split title into words for word-by-word animation
  const getWords = (text: string) => text.split(" ");

  return (
    <section ref={sectionRef} id="why-do-we-need" className="w-full font-open relative overflow-hidden">
      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-transparent"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      />

      <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-5 relative z-10">
        {items.map((item, idx) => {
          const words = getWords(item.title);
          return (
            <motion.div
              key={item.title}
              className={`${idx % 2 === 0 ? "bg-[#FF5F29]" : "bg-[#D94A1B]"} relative flex min-h-[220px] items-center justify-center px-6 py-10 text-center sm:min-h-[240px] lg:min-h-[280px] overflow-hidden`}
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
                delay: idx * 0.15,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
              style={{ willChange: "transform, opacity, filter" }}
            >
              {/* Glowing corner accent */}
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl"
                initial={{ scale: 0, opacity: 0 }}
                animate={
                  isInView
                    ? {
                        scale: 1,
                        opacity: [0, 0.3, 0.2],
                      }
                    : { scale: 0, opacity: 0 }
                }
                transition={{
                  duration: 1.2,
                  delay: idx * 0.15 + 0.3,
                  ease: [0.43, 0.13, 0.23, 0.96],
                }}
              />

              <div className="relative flex flex-col items-center justify-center z-10">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
                  {words.map((word, wordIdx) => (
                    <motion.span
                      key={wordIdx}
                      className="inline-block mr-2"
                      initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                      animate={
                        isInView
                          ? {
                              opacity: 1,
                              y: 0,
                              filter: "blur(0px)",
                            }
                          : { opacity: 0, y: 20, filter: "blur(8px)" }
                      }
                      transition={{
                        duration: 0.6,
                        delay: idx * 0.15 + wordIdx * 0.1,
                        ease: [0.43, 0.13, 0.23, 0.96],
                      }}
                      style={{ willChange: "transform, opacity, filter" }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </h3>
                <motion.p
                  className="mt-3 text-sm sm:text-base font-medium text-black"
                  initial={{ opacity: 0, y: 15, filter: "blur(5px)" }}
                  animate={
                    isInView
                      ? {
                          opacity: 1,
                          y: 0,
                          filter: "blur(0px)",
                        }
                      : { opacity: 0, y: 15, filter: "blur(5px)" }
                  }
                  transition={{
                    duration: 0.8,
                    delay: idx * 0.15 + words.length * 0.1 + 0.2,
                    ease: [0.43, 0.13, 0.23, 0.96],
                  }}
                  style={{ willChange: "transform, opacity, filter" }}
                >
                  {item.subtitle}
                </motion.p>
              </div>

              {/* Subtle network pattern overlay */}
              <motion.svg
                className="absolute inset-0 w-full h-full opacity-20"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                initial={{ opacity: 0 }}
                animate={
                  isInView
                    ? {
                        opacity: [0, 0.2, 0.15],
                      }
                    : { opacity: 0 }
                }
                transition={{
                  duration: 1.5,
                  delay: idx * 0.15 + 0.5,
                  ease: [0.43, 0.13, 0.23, 0.96],
                }}
              >
                {/* Subtle grid lines */}
                <motion.line
                  x1="0"
                  y1="50"
                  x2="100"
                  y2="50"
                  stroke="white"
                  strokeWidth="0.5"
                  strokeOpacity="0.3"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                  transition={{
                    duration: 1,
                    delay: idx * 0.15 + 0.7,
                    ease: [0.43, 0.13, 0.23, 0.96],
                  }}
                />
                <motion.line
                  x1="50"
                  y1="0"
                  x2="50"
                  y2="100"
                  stroke="white"
                  strokeWidth="0.5"
                  strokeOpacity="0.3"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                  transition={{
                    duration: 1,
                    delay: idx * 0.15 + 0.8,
                    ease: [0.43, 0.13, 0.23, 0.96],
                  }}
                />
              </motion.svg>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
