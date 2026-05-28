"use client";

interface FloralOrnamentProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center";
  size?: number;
  opacity?: number;
  className?: string;
}

export default function FloralOrnament({
  position = "top-left",
  size = 80,
  opacity = 0.25,
  className = "",
}: FloralOrnamentProps) {
  const positionClasses: Record<string, string> = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0 rotate-90",
    "bottom-left": "bottom-0 left-0 -rotate-90",
    "bottom-right": "bottom-0 right-0 rotate-180",
    center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
  };

  return (
    <div
      className={`absolute ${positionClasses[position]} pointer-events-none ${className}`}
      style={{ opacity }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Corner flourish */}
        <path
          d="M10 10 Q30 10 30 30"
          stroke="#c9a96a"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M10 10 Q10 30 30 30"
          stroke="#c9a96a"
          strokeWidth="0.5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="2 3"
        />
        {/* Small flower */}
        <circle cx="30" cy="30" r="2" fill="#c9a96a" />
        <path d="M30 24 Q33 27 30 30 Q27 27 30 24" fill="#c9a96a" fillOpacity="0.6" />
        <path d="M36 30 Q33 33 30 30 Q33 27 36 30" fill="#c9a96a" fillOpacity="0.6" />
        <path d="M30 36 Q27 33 30 30 Q33 33 30 36" fill="#c9a96a" fillOpacity="0.6" />
        <path d="M24 30 Q27 27 30 30 Q27 33 24 30" fill="#c9a96a" fillOpacity="0.6" />
        {/* Leaf */}
        <path d="M10 30 Q20 20 30 30" stroke="#c9a96a" strokeWidth="0.8" fill="none" strokeLinecap="round" />
        <path d="M30 10 Q20 20 30 30" stroke="#c9a96a" strokeWidth="0.8" fill="none" strokeLinecap="round" />
        {/* Dots */}
        <circle cx="15" cy="15" r="1" fill="#c9a96a" fillOpacity="0.5" />
        <circle cx="20" cy="10" r="0.8" fill="#c9a96a" fillOpacity="0.4" />
        <circle cx="10" cy="20" r="0.8" fill="#c9a96a" fillOpacity="0.4" />
      </svg>
    </div>
  );
}

export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="flex-1 gold-line-full" />
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2 L11.5 8.5 L18 10 L11.5 11.5 L10 18 L8.5 11.5 L2 10 L8.5 8.5 Z" fill="#c9a96a" fillOpacity="0.8" />
      </svg>
      <div className="flex-1 gold-line-full" />
    </div>
  );
}

export function GoldMonogram({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div className="gold-line" style={{ width: "60px", animation: "drawLine 1.5s ease forwards" }} />
      <span
        className="font-serif text-2xl tracking-[0.3em] uppercase"
        style={{ color: "#c9a96a", fontWeight: 300, fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        A &amp; A
      </span>
      <div className="gold-line" style={{ width: "60px" }} />
    </div>
  );
}
