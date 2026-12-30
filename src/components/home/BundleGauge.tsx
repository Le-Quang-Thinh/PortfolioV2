"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  beforeMb: number;
  afterMb: number;
  description: string;
}

/** A game-style gauge that drains from the old bundle size to the new one when it scrolls into view. */
export function BundleGauge({ beforeMb, afterMb, description }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [drained, setDrained] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setDrained(true);
        observer.disconnect();
      },
      { threshold: 1 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="gauge">
      <p className="gauge-label">
        <strong>{afterMb} MB</strong>
        <span>{beforeMb} MB before</span>
      </p>
      <div className="gauge-bar" ref={ref}>
        <div style={{ transform: `translateX(${drained ? (afterMb / beforeMb - 1) * 100 : 0}%)` }} />
      </div>
      <p className="lead">{description}</p>
    </div>
  );
}
