"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Star component with twinkling and shake animation
const Star = ({ delay, x, y, id }: { delay: number; x: number; y: number; id: string }) => {
  return (
    <motion.svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute z-20"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 1, 0.7, 1],
        scale: [0, 1, 0.9, 1],
        rotate: [0, 5, -5, 0],
        x: [0, 2, -2, 0],
        y: [0, -2, 2, 0],
      }}
      transition={{
        duration: 2,
        delay: delay,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      }}
    >
      <path
        d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z"
        fill={`url(#starGradient-${id})`}
        filter={`url(#glow-${id})`}
      />
      <defs>
        <linearGradient id={`starGradient-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFB84D" stopOpacity="1" />
          <stop offset="100%" stopColor="#FF5F29" stopOpacity="0.8" />
        </linearGradient>
        <filter id={`glow-${id}`}>
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </motion.svg>
  );
};

// Network pattern component
const NetworkPattern = ({ startAnimation }: { startAnimation: boolean }) => {
  const centerX = 50;
  const centerY = 50;
  const nodes = [
    { x: 50, y: 50 }, // center
    { x: 20, y: 30 },
    { x: 80, y: 30 },
    { x: 20, y: 70 },
    { x: 80, y: 70 },
    { x: 10, y: 50 },
    { x: 90, y: 50 },
    { x: 50, y: 10 },
    { x: 50, y: 90 },
  ];

  const connections = [
    [0, 1], [0, 2], [0, 3], [0, 4],
    [0, 5], [0, 6], [0, 7], [0, 8],
    [1, 2], [3, 4], [5, 6], [7, 8],
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        className="absolute"
        style={{ filter: "blur(0.5px)" }}
      >
        {/* Glowing center dot */}
        <motion.circle
          cx={centerX}
          cy={centerY}
          r="2"
          fill="#FF5F29"
          initial={{ opacity: 0, scale: 0 }}
          animate={
            startAnimation
              ? {
                  opacity: [0, 1, 1],
                  scale: [0, 3, 2],
                }
              : {}
          }
          transition={{
            duration: 0.8,
            delay: 2.5,
            ease: [0.43, 0.13, 0.23, 0.96],
          }}
        >
          <animate
            attributeName="opacity"
            values="1;0.6;1"
            dur="2s"
            repeatCount="indefinite"
            begin="3.3s"
          />
        </motion.circle>
        {/* Glow effect for center dot */}
        <motion.circle
          cx={centerX}
          cy={centerY}
          r="4"
          fill="#FF5F29"
          opacity="0.3"
          initial={{ opacity: 0, scale: 0 }}
          animate={
            startAnimation
              ? {
                  opacity: [0, 0.3, 0.3],
                  scale: [0, 1, 1],
                }
              : {}
          }
          transition={{
            duration: 0.8,
            delay: 2.5,
            ease: [0.43, 0.13, 0.23, 0.96],
          }}
        />

        {/* Network connections */}
        {connections.map(([start, end], index) => {
          const startNode = nodes[start];
          const endNode = nodes[end];
          return (
            <motion.line
              key={`line-${index}`}
              x1={startNode.x}
              y1={startNode.y}
              x2={endNode.x}
              y2={endNode.y}
              stroke="#FF5F29"
              strokeWidth="0.3"
              strokeOpacity="0.6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                startAnimation
                  ? {
                      pathLength: 1,
                      opacity: [0, 0.6, 0.4],
                    }
                  : {}
              }
              transition={{
                duration: 1.2,
                delay: 3 + index * 0.08,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
              style={{ filter: "blur(0.3px)" }}
            />
          );
        })}

        {/* Outer nodes */}
        {nodes.slice(1).map((node, index) => (
          <motion.circle
            key={`node-${index}`}
            cx={node.x}
            cy={node.y}
            r="1"
            fill="#FF5F29"
            initial={{ opacity: 0, scale: 0 }}
            animate={
              startAnimation
                ? {
                    opacity: [0, 1, 0.8],
                    scale: [0, 1, 1],
                  }
                : {}
            }
            transition={{
              duration: 0.6,
              delay: 3.5 + index * 0.1,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
          >
            <animate
              attributeName="opacity"
              values="0.8;0.4;0.8"
              dur="2s"
              repeatCount="indefinite"
              begin={`${4 + index * 0.1}s`}
            />
          </motion.circle>
        ))}
      </svg>
    </div>
  );
};

export default function Hero() {
  const [networkStarted, setNetworkStarted] = useState(false);
  const headline = "Smarter Admissions Education CRM SAAS Platform";
  const words = headline.split(" ");

  // Start network animation after headline finishes
  useEffect(() => {
    const timer = setTimeout(() => {
      setNetworkStarted(true);
    }, 2500); // After headline animation completes
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative isolate w-full bg-[#F7EFE9] overflow-hidden">
      {/* Network pattern background */}
      <div className="absolute inset-0 opacity-30">
        <NetworkPattern startAnimation={networkStarted} />
      </div>

      {/* Stars positioned around the center */}
      <Star delay={3} x={15} y={20} id="star1" />
      <Star delay={3.2} x={85} y={25} id="star2" />
      <Star delay={3.4} x={12} y={75} id="star3" />
      <Star delay={3.6} x={88} y={70} id="star4" />
      <Star delay={3.8} x={50} y={15} id="star5" />
      <Star delay={4} x={50} y={85} id="star6" />
      <Star delay={4.2} x={25} y={50} id="star7" />
      <Star delay={4.4} x={75} y={50} id="star8" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-32 lg:pt-32 relative z-10">
        <div className="grid items-center gap-10">
          <div className="text-center">
            <div className="mx-auto w-max">
              <div className="flex items-center justify-center gap-1 text-orange-500 pb-5">
                <span className="text-3xl">★★★★★</span>
                <span className="text-xl font-semibold text-zinc-700">4.7 (575+ Reviews)</span>
              </div>
            </div>

            <h1 className="relative text-5xl lg:text-7xl font-bold text-gray-900 lg:leading-[100px] tracking-tight mb-2 leading-tight sm:leading-[100px]">
              <span className="block">
                {words.slice(0, 2).map((word, index) => (
                  <motion.span
                    key={`word-${index}`}
                    className="inline-block mr-2"
                    initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                    }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.15,
                      ease: [0.43, 0.13, 0.23, 0.96],
                    }}
                    style={{ willChange: "transform, opacity, filter" }}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <span className="block">
                {words.slice(2).map((word, index) => (
                  <motion.span
                    key={`word-${index + 2}`}
                    className="inline-block mr-2"
                    initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                    }}
                    transition={{
                      duration: 0.8,
                      delay: 0.3 + index * 0.15,
                      ease: [0.43, 0.13, 0.23, 0.96],
                    }}
                    style={{ willChange: "transform, opacity, filter" }}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </h1>

            <div className="relative mx-auto max-w-6xl">
              <motion.svg
                className="absolute -top-4 left-0 w-full h-4 text-[#FF5F29]"
                viewBox="0 0 200 10"
                preserveAspectRatio="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: 1,
                  delay: 2,
                  ease: [0.43, 0.13, 0.23, 0.96],
                }}
              >
                <motion.path
                  d="M0 10 Q100 -10 200 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  style={{ filter: "blur(0.5px)" }}
                />
              </motion.svg>
              <span className="invisible">.</span>
            </div>

            <motion.p
              className="mx-auto mt-6 max-w-5xl text-xl leading-7 text-zinc-700"
              initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 1,
                delay: 4.5,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
              style={{ willChange: "transform, opacity, filter" }}
            >
              Streamline admissions, improve engagement, and boost enrollments with a
              purpose‑built CRM for educational institutions.
            </motion.p>

            <motion.form
              className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 5,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="px-5 py-3 text-base sm:text-lg w-full sm:w-[400px] rounded-full border-2 border-[#FF5F29] shadow-md focus:ring-1 focus:ring-[#FF5F29] focus:outline-none"
              />
              <Link
                href="#get-started"
                className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-600"
              >
                Get Started
              </Link>
            </motion.form>

            <motion.div
              className="mt-6 text-sm text-gray-600 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 px-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.8,
                delay: 5.2,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
            >
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#FF5F29] text-white flex items-center justify-center text-xs font-bold">
                  ✓
                </span>
                <span>Up to 15 users included</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#FF5F29] text-white flex items-center justify-center text-xs font-bold">
                  ✓
                </span>
                <span>No credit card required</span>
              </div>
            </motion.div>
          </div>
          <motion.div
            className="relative mx-auto max-w-7xl mt-10 h-[360px] w-full"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1,
              delay: 5.5,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
          >
            <Image
              src="/assets/ff.png"
              alt="Product preview"
              fill
              priority
              className="object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.15)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
