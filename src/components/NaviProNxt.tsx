"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function NaviProNxt() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const headline = "Launch your career with NaviProNxt";
  const headlineWords = headline.split(" ");

  return (
    <section ref={sectionRef} className="bg-[#ff5722] text-white lg:py-20 py-10 px-4 sm:px-6 relative overflow-hidden" id="navipronxt">
      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <motion.p
            className="uppercase font-semibold tracking-widest text-sm mb-2 text-white/80"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 0.6,
              delay: 0.2,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
            style={{ willChange: "transform, opacity" }}
          >
            Platform Highlight
          </motion.p>
          <motion.h2
            className="text-3xl sm:text-4xl font-extrabold leading-tight mb-4 sm:mb-6 text-white"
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
                  delay: 0.3 + index * 0.12,
                  ease: [0.43, 0.13, 0.23, 0.96],
                }}
                style={{ willChange: "transform, opacity, filter" }}
              >
                {word}
                {index === 2 && <br className="hidden sm:block" />}
              </motion.span>
            ))}
          </motion.h2>
          <motion.div
            className="h-1 w-12 bg-white mb-6"
            initial={{ width: 0, opacity: 0 }}
            animate={
              isInView
                ? {
                    width: 48,
                    opacity: 1,
                  }
                : { width: 0, opacity: 0 }
            }
            transition={{
              duration: 0.8,
              delay: headlineWords.length * 0.12 + 0.5,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
            style={{ willChange: "width, opacity" }}
          />
          <motion.p
            className="text-base text-white/90 leading-relaxed mb-4"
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
              delay: headlineWords.length * 0.12 + 0.7,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
            style={{ willChange: "transform, opacity, filter" }}
          >
            NaviProNxt is a next-generation platform that empowers students with real-world experiences. From internships to industry-recognized courses, we help learners gain the practical skills and exposure needed to thrive in today's job market.
          </motion.p>
          <motion.p
            className="text-base text-white/90 mb-6"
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
              delay: headlineWords.length * 0.12 + 0.9,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
            style={{ willChange: "transform, opacity, filter" }}
          >
            Whether you're a student looking for hands-on training or a graduate seeking job-ready skills, NaviProNxt is your gateway to meaningful opportunities.
          </motion.p>
          <motion.a
            href="https://navipronxt.com/"
            className="inline-block border border-white text-white px-6 py-3 rounded hover:bg-white hover:text-[#ff5722] transition font-medium text-sm sm:text-base"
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
              delay: headlineWords.length * 0.12 + 1.1,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
            style={{ willChange: "transform, opacity" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Opportunities
          </motion.a>
        </div>

        <div className="relative w-full flex justify-center lg:justify-end">
          <motion.div
            className="w-full sm:w-[85%] shadow-xl rounded-xl overflow-hidden relative z-0"
            initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
            animate={
              isInView
                ? {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                  }
                : { opacity: 0, x: 50, filter: "blur(10px)" }
            }
            transition={{
              duration: 0.8,
              delay: headlineWords.length * 0.12 + 0.5,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
            style={{ willChange: "transform, opacity, filter" }}
          >
            <img src="https://npdigital.com/wp-content/uploads/2024/05/basil-speaking-705x571.jpg" alt="Main" className="w-full h-auto object-cover rounded-xl" />
          </motion.div>
          <motion.div
            className="hidden sm:block absolute -left-8 -top-8 w-[45%] border-4 border-white shadow-xl rounded-xl overflow-hidden z-20"
            initial={{ opacity: 0, x: -50, y: -50, scale: 0.8 }}
            animate={
              isInView
                ? {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    scale: 1,
                  }
                : { opacity: 0, x: -50, y: -50, scale: 0.8 }
            }
            transition={{
              duration: 0.8,
              delay: headlineWords.length * 0.12 + 0.8,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
            style={{ willChange: "transform, opacity" }}
          >
            <img src="https://img.freepik.com/free-photo/medium-shot-people-working-together-office_23-2149345228.jpg" alt="Overlay" className="w-full h-auto object-cover rounded-xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
