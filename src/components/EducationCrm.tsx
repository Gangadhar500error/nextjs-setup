"use client";

import { BarChart3, Bell, Clock3, Edit3, MessageCircle, Slash, UserCheck, WifiOff, Zap } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function EducationCrm() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const headline = "Why do we need Education CRM?";
  const headlineWords = headline.split(" ");

  const traditionalItems = [
    { icon: Edit3, text: "Manual Data Entry" },
    { icon: Slash, text: "No Centralized Tracking" },
    { icon: Clock3, text: "Delayed Follow-ups" },
    { icon: WifiOff, text: "Disconnected Communication Channels" },
    { icon: BarChart3, text: "Limited Reporting & Analytics" },
  ];

  const evolvedItems = [
    { icon: Zap, text: "Automated Lead Management" },
    { icon: UserCheck, text: "Student Admission Portal" },
    { icon: BarChart3, text: "Real-time Reports & Analytics" },
    { icon: MessageCircle, text: "Integrated Communication (Email, SMS, WhatsApp)" },
    { icon: Bell, text: "Timely Reminders & Follow-ups" },
  ];

  return (
    <section ref={sectionRef} id="educatationcrm" className="py-10 lg:py-16 bg-white relative overflow-hidden">
      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-transparent"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.h2
          className="text-2xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {headlineWords.map((word, index) => {
            const isHighlight = word === "Education" || word === "CRM?";
            return (
              <motion.span
                key={index}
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
                  delay: index * 0.12,
                  ease: [0.43, 0.13, 0.23, 0.96],
                }}
                style={{ willChange: "transform, opacity, filter" }}
              >
                {word}
              </motion.span>
            );
          })}
        </motion.h2>

        <motion.p
          className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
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
          Education CRM helps institutions attract prospective students, manage inquiries, track leads, and streamline the enrollment process. With a centralized database, institutions can effectively nurture relationships and convert inquiries into enrollments.
        </motion.p>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Traditional Approach Card */}
        <motion.div
          className="bg-gray-50 shadow-xl p-10 border-t-4 border-[#6B21A8] rounded-lg relative overflow-hidden"
          initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
          animate={
            isInView
              ? {
                  opacity: 1,
                  x: 0,
                  filter: "blur(0px)",
                }
              : { opacity: 0, x: -50, filter: "blur(10px)" }
          }
          transition={{
            duration: 0.8,
            delay: headlineWords.length * 0.12 + 0.6,
            ease: [0.43, 0.13, 0.23, 0.96],
          }}
          style={{ willChange: "transform, opacity, filter" }}
        >
          {/* Glowing corner accent */}
          <motion.div
            className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"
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
              delay: headlineWords.length * 0.12 + 0.9,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
          />

          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 0.6,
              delay: headlineWords.length * 0.12 + 0.8,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
          >
            <span className="inline-block bg-[#6B21A8] text-white px-6 py-2 rounded-full text-base font-semibold tracking-wide">
              Traditional Approach
            </span>
          </motion.div>

          <ul className="space-y-5 text-left text-gray-700 text-base lg:text-lg leading-relaxed">
            {traditionalItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.li
                  key={item.text}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20, filter: "blur(5px)" }}
                  animate={
                    isInView
                      ? {
                          opacity: 1,
                          x: 0,
                          filter: "blur(0px)",
                        }
                      : { opacity: 0, x: -20, filter: "blur(5px)" }
                  }
                  transition={{
                    duration: 0.6,
                    delay: headlineWords.length * 0.12 + 1 + index * 0.1,
                    ease: [0.43, 0.13, 0.23, 0.96],
                  }}
                  style={{ willChange: "transform, opacity, filter" }}
                >
                  <Icon className="text-purple-800 h-5 w-5 mt-1 flex-shrink-0" />
                  <span>{item.text}</span>
                </motion.li>
              );
            })}
          </ul>
        </motion.div>

        {/* Evolved Approach Card */}
        <motion.div
          className="bg-white shadow-xl p-10 border-t-4 border-[#e14d1b] rounded-lg relative overflow-hidden"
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
            delay: headlineWords.length * 0.12 + 0.6,
            ease: [0.43, 0.13, 0.23, 0.96],
          }}
          style={{ willChange: "transform, opacity, filter" }}
        >
          {/* Glowing corner accent */}
          <motion.div
            className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl"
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
              delay: headlineWords.length * 0.12 + 0.9,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
          />

          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 0.6,
              delay: headlineWords.length * 0.12 + 0.8,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
          >
            <span className="inline-block bg-[#e14d1b] text-white px-6 py-2 rounded-full text-base font-semibold tracking-wide">
              Evolved Approach
            </span>
          </motion.div>

          <ul className="space-y-5 text-left text-gray-700 text-base lg:text-lg leading-relaxed">
            {evolvedItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.li
                  key={item.text}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: 20, filter: "blur(5px)" }}
                  animate={
                    isInView
                      ? {
                          opacity: 1,
                          x: 0,
                          filter: "blur(0px)",
                        }
                      : { opacity: 0, x: 20, filter: "blur(5px)" }
                  }
                  transition={{
                    duration: 0.6,
                    delay: headlineWords.length * 0.12 + 1 + index * 0.1,
                    ease: [0.43, 0.13, 0.23, 0.96],
                  }}
                  style={{ willChange: "transform, opacity, filter" }}
                >
                  <Icon className="text-[#e14d1b] h-5 w-5 mt-1 flex-shrink-0" />
                  <span>{item.text}</span>
                </motion.li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
