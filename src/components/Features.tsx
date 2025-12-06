"use client";
import { useEffect, useRef, useState } from "react";

export default function Features() {
  const stepsRef = useRef<HTMLDivElement[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [stepProgress, setStepProgress] = useState(0); // 0..1 progress within current step

  const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
  const smooth = (t: number, start = 0, end = 1) => {
    const x = clamp01((t - start) / Math.max(1e-6, end - start));
    return x * x * (3 - 2 * x);
  };

  const features = [
    {
      key: "admissions",
      title: "Streamline Admissions",
      description:
        "Digitize and simplify your admission process from inquiry to enrollment — smart, fast, and efficient.",
      bullets: [
        "Online inquiry forms",
        "Document upload",
        "Admission status tracking",
        "Mobile-friendly applications",
        "Automated emails",
      ],
      image: "/assets/featuresone.png",
      cardClasses: "bg-linear-to-r from-[#3F53D8] to-[#6A7BFF] text-white",
      textClasses: {
        p: "text-white/90",
        li: "text-white",
        check: "text-green-300",
        title: "text-white",
      },
    },
    {
      key: "automation",
      title: "Application Automation",
      description:
        "Automate your application processes and manage tasks seamlessly to save time and reduce manual effort.",
      bullets: [
        "Auto task creation",
        "Reminders & alerts",
        "Counselor assignments",
        "Custom workflows",
        "Instant notifications",
      ],
      image: "/assets/featurestwo.png",
      cardClasses: "bg-linear-to-r from-[#6B21A8] to-[#9333EA] text-white",
      textClasses: {
        p: "text-white/90",
        li: "text-white",
        check: "text-green-300",
        title: "text-white",
      },
    },
    {
      key: "graduates",
      title: "Graduates Engine",
      description:
        "Track student success from application to graduation — and beyond with real-time insights.",
      bullets: [
        "Student lifecycle tracking",
        "Alumni data management",
        "Course completion stats",
        "Graduation reports",
        "Placement insights",
      ],
      image: "/assets/geneww.png",
      cardClasses: "bg-linear-to-r from-[#bf360c] to-[#e65100] text-white",
      textClasses: {
        p: "text-white/90",
        li: "text-white",
        check: "text-green-300",
        title: "text-white",
      },
    },
    {
      key: "counselor",
      title: "Counselor Management",
      description:
        "Assign and monitor counselor activity with built-in tracking and accountability tools.",
      bullets: [
        "Track counselor calls",
        "Manage notes & tasks",
        "Activity reports",
        "Counselor performance",
        "Workload distribution",
      ],
      image: "/assets/featuresthree.png",
      cardClasses: "bg-linear-to-r from-[#E4DAFC] to-[#d8c8f9] text-black",
      textClasses: {
        p: "text-gray-700",
        li: "text-gray-800",
        check: "text-purple-600",
        title: "text-gray-800",
      },
    },
    {
      key: "community",
      title: "Community",
      description:
        "Build strong student communities with built-in forums, communication tools, and events.",
      bullets: [
        "Discussion boards",
        "Event invites",
        "Student messaging",
        "News and updates",
        "Peer interaction tools",
      ],
      image: "/assets/featuresone.png",
      cardClasses: "bg-linear-to-r from-[#DAF0FE] to-[#B8E0F9] text-black",
      textClasses: {
        p: "text-gray-700",
        li: "text-gray-800",
        check: "text-sky-600",
        title: "text-gray-800",
      },
    },
  ];

  useEffect(() => {
    const topOffsetPx = 96; // matches top-24
    let ticking = false;

    const update = () => {
      ticking = false;
      const steps = stepsRef.current;
      if (!steps || steps.length === 0) return;

      // Determine the current step based on the anchor at topOffsetPx
      let current = 0;
      for (let i = 0; i < steps.length; i++) {
        const rect = steps[i].getBoundingClientRect();
        if (rect.top - topOffsetPx <= 0) current = i;
      }
      current = Math.max(0, Math.min(current, steps.length - 1));

      const rect = steps[current].getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, (topOffsetPx - rect.top) / Math.max(1, rect.height))
      );

      setActiveIndex(current);
      setStepProgress(progress);
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    const onResize = () => update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="relative bg-white py-10 px-4" id="features">
      <div className="max-w-7xl mx-auto text-center mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 leading-snug  px-4 sm:px-0">
          Explore the complete features of our
          <span className="hidden lg:inline"><br /></span>
          <span className="text-[#e14d1b]">admission management system</span>
        </h2>
      </div>
      <div className="relative max-w-7xl mx-auto">
        <div className="sticky top-24 h-[72vh] sm:h-[75vh]">
          <div className="relative h-full overflow-hidden">
            {features.map((f, i) => {
              const isCurrent = i === activeIndex;
              const isNext = i === activeIndex + 1;
              const nextSide = (activeIndex + 1) % 2 === 1 ? 1 : -1; // 1 => from right, -1 => from left
              const thisSide = i % 2 === 1 ? 1 : -1;

              // Opacity: current stays longer; next appears early with the roll
              const fadeOutP = smooth(stepProgress, 0.65, 1.0);
              const currentOpacity = 1 - fadeOutP * 0.7;
              const nextOpacity = smooth(stepProgress, 0.14, 0.3) * 0.95 + smooth(stepProgress, 0.5, 0.92) * 0.05;

              // Transforms
              const currentTranslateY = -8 * smooth(stepProgress, 0.55, 1.0); // lift later
              const nextTranslateY = 10 * (1 - smooth(stepProgress, 0.14, 0.6)); // settle by midpoint
              const currentScale = 1 - smooth(stepProgress, 0.6, 1.0) * 0.02;
              const nextScale = 0.985 + smooth(stepProgress, 0.14, 0.9) * 0.02;

              // Two-phase roll & fill: travel -> expand
              const travelP = smooth(stepProgress, 0.12, 0.5); // 0..1 travel
              const expandP = smooth(stepProgress, 0.5, 0.92); // 0..1 expand
              const sideXFrom = thisSide === 1 ? 100 : 0; // percent
              const centerX = sideXFrom + (50 - sideXFrom) * travelP; // move towards center
              const smallR = 14; // % initial
              const largeR = 142; // % to fully cover
              const radiusPercent = smallR + (largeR - smallR) * expandP;
              const nextClip = `circle(${radiusPercent}% at ${centerX}% 50%)`;
              const currentClip = `circle(140% at 50% 50%)`;
              // subtle roll rotation during phases
              const nextRollDeg = (thisSide === 1 ? 1 : -1) * (12 * (1 - expandP) * travelP);
              const currentRollDeg = (thisSide === 1 ? -1 : 1) * (6 * smooth(stepProgress, 0.35, 1.0));

              let opacity = 0;
              let translateY = 8;
              let clipPathStr: string | undefined = undefined;
              let rotateZDeg: number | null = null;
              let scale = 0.98;
              let zIndex = 10;

              if (isCurrent) {
                opacity = currentOpacity;
                translateY = currentTranslateY;
                clipPathStr = currentClip;
                rotateZDeg = currentRollDeg;
                scale = currentScale;
                zIndex = 30;
              } else if (isNext) {
                opacity = nextOpacity;
                translateY = nextTranslateY;
                clipPathStr = nextClip;
                rotateZDeg = nextRollDeg;
                scale = nextScale;
                zIndex = 40;
              }

              return (
                <div
                  key={f.key}
                  aria-hidden={!isCurrent && !isNext}
                  className="absolute inset-0"
                  style={{
                    opacity,
                    transform: `translateY(${translateY}px) rotate(${rotateZDeg ?? 0}deg) scale(${scale})`,
                    clipPath: clipPathStr,
                    transition: "opacity 90ms linear, transform 90ms linear, clip-path 90ms linear",
                    zIndex,
                    pointerEvents: isCurrent ? "auto" : "none",
                    willChange: "transform, opacity",
                  }}
                >
                  <div className={`${f.cardClasses} rounded-3xl shadow-2xl lg:p-10 p-8 h-full`}>
                    <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 h-full">
                      <div>
                        <h3 className={`lg:text-4xl text-2xl font-extrabold mb-4 leading-tight ${f.textClasses.title}`}>{f.title}</h3>
                        <p className={`mb-6 lg:text-lg text-base ${f.textClasses.p}`}>{f.description}</p>
                        <ul className="space-y-3 text-sm sm:text-base font-medium">
                          {f.bullets.map((b, bi) => (
                            <li key={bi} className={`flex items-center gap-2 ${f.textClasses.li}`}>
                              <span className={`w-5 h-5 ${f.textClasses.check}`}>✔</span>
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex justify-center">
                        <img src={f.image} alt={f.title} className="rounded-xl w-full max-w-md shadow-lg" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative">
          {features.map((_, i) => (
            <div
              key={`step-${i}`}
              ref={(el) => {
                if (el) stepsRef.current[i] = el;
              }}
              className="h-[80vh]"
            />
          ))}
        </div>
      </div>

      <div className="mt-10 max-w-5xl mx-auto bg-[#e14d1b] text-white rounded-3xl p-10 shadow-2xl">
        <div className="text-center">
          <h3 className="text-2xl sm:text-4xl font-bold mb-4">Ready to Transform Your Admissions?</h3>
          <p className="lg:text-lg text-base mb-6">Discover how our CRM can boost your efficiency, conversions, and engagement — all in one place.</p>
          <button onClick={() => window.dispatchEvent(new Event("open-contact-modal"))} className="contactFabBtn cursor-pointer inline-block px-6 py-3 bg-white text-[#e14d1b] font-semibold rounded-md hover:bg-gray-100 transition">
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  );
}


