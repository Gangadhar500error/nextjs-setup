"use client";

import { useEffect, useRef, useState } from "react";

type Stat = {
  target: number;
  label: string;
  suffix?: string; // e.g. "+" or "%"
};

type Props = {
  stats: Stat[];
  className?: string;
};

export default function StatsCounters({ stats, className = "" }: Props) {
  return (
    <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-8 ${className}`}>
      {stats.map((s, idx) => (
        <CounterTile key={idx} target={s.target} label={s.label} suffix={s.suffix} />
      ))}
    </div>
  );
}

function CounterTile({ target, label, suffix = "" }: Stat) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    const durationMs = 2000;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - elapsed, 3); // easeOutCubic
      setValue(Math.floor(target * eased));
      if (elapsed < 1) requestAnimationFrame(animate);
    };
    const raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <div className="text-center">
      <div className="inline-flex items-start">
        <div className="text-6xl md:text-7xl lg:text-8xl font-semibold mb-4 drop-shadow-lg leading-none">
          {value}
        </div>
        {suffix && (
          <span className="ml-1 text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
            {suffix}
          </span>
        )}
      </div>
      <div className="text-xl font-semibold">{label}</div>
    </div>
  );
}


