"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const WIDTH = 1600;
const HEIGHT = 900;

export function StageFrame({ children, className }: { children: ReactNode; className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const measure = () => {
      const next = Math.min(element.clientWidth / WIDTH, element.clientHeight / HEIGHT);
      setScale(Number.isFinite(next) && next > 0 ? next : 0.4);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frame} className={`relative h-full w-full overflow-hidden ${className ?? ""}`}>
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          width: WIDTH,
          height: HEIGHT,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
