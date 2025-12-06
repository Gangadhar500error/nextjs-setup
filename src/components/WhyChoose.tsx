"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function WhyChoose() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const cards = [
    {
      color: "#3F51B5",
      title: "User Management Tool",
      desc: "Manage users, roles, and permissions with advanced access control and monitoring tools.",
      svg: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A4 4 0 018 16h8a4 4 0 012.879 1.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      color: "#009688",
      title: "Leads Management",
      desc: "Organize, track, and convert leads using drag-and-drop Kanban views and automation.",
      svg: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17a1 1 0 01-1-1V7a1 1 0 112 0v9a1 1 0 01-1 1zm-4 0a1 1 0 01-1-1v-4a1 1 0 112 0v4a1 1 0 01-1 1zm8 0a1 1 0 01-1-1v-6a1 1 0 112 0v6a1 1 0 01-1 1z" />
        </svg>
      ),
    },
    {
      color: "#FF9800",
      title: "Record Lead Activity",
      desc: "Automatically track and log every interaction and follow-up for each lead.",
      svg: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      color: "#8E24AA",
      title: "Advanced Form Builder",
      desc: "Create and manage custom forms for inquiries, feedback, or registrations easily.",
      svg: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 4H7a2 2 0 01-2-2V7a2 2 0 012-2h3.586a1 1 0 01.707.293l1.414 1.414A1 1 0 0013.414 7H17a2 2 0 012 2v11a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      color: "#e14d1b",
      title: "Student Admission Portal",
      desc: "Personalized student portals with real-time application tracking and communication.",
      svg: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m0 0l3-3m-3 3l-3-3" />
        </svg>
      ),
    },
    {
      color: "#4CAF50",
      title: "Counselor Management",
      desc: "Assign tasks, schedule calls, and ensure proper engagement with student leads.",
      svg: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a4 4 0 00-5-4M9 20h6m-3-4a4 4 0 100-8 4 4 0 000 8zM3 20h5v-2a4 4 0 00-5-4" />
        </svg>
      ),
    },
  ];

  const headline = "Why choose LeadsConqr admission CRM software?";
  const headlineWords = headline.split(" ");

  return (
    <section ref={sectionRef} className="lg:py-20 py-10 px-4 bg-gray-50 relative overflow-hidden" id="why-choose">
      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-transparent"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      />

      <div className="max-w-6xl mx-auto text-center lg:mb-16 mb-5 relative z-10">
        <motion.h2
          className="text-2xl sm:text-5xl font-bold text-gray-900 leading-tight"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {headlineWords.map((word, index) => {
            const isHighlight = word === "LeadsConqr" || word === "admission" || word === "CRM" || word === "software?";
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
                  delay: index * 0.1,
                  ease: [0.43, 0.13, 0.23, 0.96],
                }}
                style={{ willChange: "transform, opacity, filter" }}
              >
                {word}
              </motion.span>
            );
          })}
        </motion.h2>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
        {cards.map((c, index) => (
          <motion.div
            key={c.title}
            className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition p-6 flex gap-4 items-start relative overflow-hidden"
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
              delay: headlineWords.length * 0.1 + 0.5 + index * 0.12,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
            style={{ willChange: "transform, opacity, filter" }}
            whileHover={{ y: -5, scale: 1.02 }}
          >
            {/* Glowing corner accent */}
            <motion.div
              className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-20"
              style={{ backgroundColor: c.color }}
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
                delay: headlineWords.length * 0.1 + 0.7 + index * 0.12,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
            />

            <motion.div
              className="p-3 rounded-xl shrink-0 relative z-10"
              style={{ backgroundColor: `${c.color}1A`, color: c.color }}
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
                delay: headlineWords.length * 0.1 + 0.6 + index * 0.12,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
            >
              {c.svg}
            </motion.div>
            <div>
              <motion.h3
                className="text-xl font-semibold text-gray-800 mb-1"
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
                  delay: headlineWords.length * 0.1 + 0.7 + index * 0.12,
                  ease: [0.43, 0.13, 0.23, 0.96],
                }}
                style={{ willChange: "transform, opacity" }}
              >
                {c.title}
              </motion.h3>
              <motion.p
                className="text-base text-gray-600 leading-relaxed"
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
                  delay: headlineWords.length * 0.1 + 0.8 + index * 0.12,
                  ease: [0.43, 0.13, 0.23, 0.96],
                }}
                style={{ willChange: "transform, opacity" }}
              >
                {c.desc}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
