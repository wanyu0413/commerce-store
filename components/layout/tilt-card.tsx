"use client";

import Image from "next/image";
import { ReactNode, useRef, useState } from "react";

// Mouse position relative to card center drives a tilt (--rx/--ry) — see
// .tilt-card* in globals.css for the actual transform/transition rules this feeds.
export default function TiltCard({
  className,
  icon,
  children,
}: {
  className?: string;
  icon?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: (e.clientX - rect.left - rect.width / 2) / rect.width,
      y: (e.clientY - rect.top - rect.height / 2) / rect.height,
    });
  };

  const handleMouseEnter = () => clearTimeout(leaveTimer.current);
  const handleMouseLeave = () => {
    leaveTimer.current = setTimeout(() => setPos({ x: 0, y: 0 }), 500);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="tilt-card-wrap"
      style={
        {
          "--rx": `${pos.y * -30}deg`,
          "--ry": `${pos.x * 30}deg`,
        } as React.CSSProperties
      }
    >
      <div className={`tilt-card ${className ?? ""}`}>
        <div className="tilt-card-info">
          {icon && (
            <Image
              src={icon}
              alt=""
              aria-hidden="true"
              width={96}
              height={85}
              className="h-20 w-auto"
            />
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
