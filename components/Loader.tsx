"use client";

import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  isVisible: boolean;
}

const r = (n: number) => parseFloat(n.toFixed(6));

// Botanički SVG uzorak za lijevu zavjesu (desna je zrcaljena)
function CurtainFloral() {
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 240 700"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Glavna grana — ide od dna prema gore */}
      <path
        d="M180 700 Q160 580 150 480 Q140 380 155 280 Q165 180 145 80 Q135 40 130 10"
        stroke="#c9a96a"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
      {/* Sporedna grana lijevo */}
      <path d="M152 450 Q110 420 80 390" stroke="#c9a96a" strokeWidth="0.9" strokeLinecap="round" opacity="0.35" />
      <path d="M150 340 Q115 310 85 280" stroke="#c9a96a" strokeWidth="0.9" strokeLinecap="round" opacity="0.35" />
      <path d="M148 220 Q118 195 95 165" stroke="#c9a96a" strokeWidth="0.8" strokeLinecap="round" opacity="0.3" />
      <path d="M140 130 Q115 108 100 80" stroke="#c9a96a" strokeWidth="0.8" strokeLinecap="round" opacity="0.3" />
      {/* Sporedna grana desno */}
      <path d="M153 395 Q185 370 205 340" stroke="#c9a96a" strokeWidth="0.9" strokeLinecap="round" opacity="0.3" />
      <path d="M149 285 Q180 260 200 228" stroke="#c9a96a" strokeWidth="0.8" strokeLinecap="round" opacity="0.28" />

      {/* Ruža 1 — vrh (velika) */}
      <g opacity="0.7">
        <circle cx="130" cy="15" r="18" stroke="#c9a96a" strokeWidth="1" fill="none" />
        <circle cx="130" cy="15" r="11" stroke="#c9a96a" strokeWidth="0.8" fill="none" />
        <circle cx="130" cy="15" r="5" fill="#c9a96a" opacity="0.6" />
        {/* Latice */}
        <ellipse cx="130" cy="-4" rx="5" ry="8" fill="#c9a96a" opacity="0.35" transform="rotate(0 130 15)" />
        <ellipse cx="145" cy="4" rx="5" ry="8" fill="#c9a96a" opacity="0.35" transform="rotate(51 130 15) translate(15 -11)" />
        <ellipse cx="141" cy="27" rx="5" ry="8" fill="#c9a96a" opacity="0.35" transform="rotate(108 130 15) translate(11 12)" />
        <ellipse cx="119" cy="30" rx="5" ry="8" fill="#c9a96a" opacity="0.35" transform="rotate(162 130 15) translate(-11 15)" />
        <ellipse cx="114" cy="7" rx="5" ry="8" fill="#c9a96a" opacity="0.35" transform="rotate(216 130 15) translate(-16 -8)" />
        {/* Vanjski prsten latica */}
        {[0, 60, 120, 180, 240, 300].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const px = r(130 + Math.cos(rad) * 14);
          const py = r(15 + Math.sin(rad) * 14);
          return (
            <ellipse
              key={i}
              cx={px}
              cy={py}
              rx="3.5"
              ry="6"
              fill="#c9a96a"
              opacity="0.25"
              transform={`rotate(${deg + 90} ${px} ${py})`}
            />
          );
        })}
      </g>

      {/* Ruža 2 — srednja veličina na lijevoj grani */}
      <g opacity="0.55" transform="translate(75, 280)">
        <circle cx="0" cy="0" r="13" stroke="#c9a96a" strokeWidth="0.8" fill="none" />
        <circle cx="0" cy="0" r="8" stroke="#c9a96a" strokeWidth="0.7" fill="none" />
        <circle cx="0" cy="0" r="3.5" fill="#c9a96a" opacity="0.6" />
        {[0, 60, 120, 180, 240, 300].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const px = r(Math.cos(rad) * 9);
          const py = r(Math.sin(rad) * 9);
          return (
            <ellipse key={i} cx={px} cy={py} rx="3" ry="5.5" fill="#c9a96a" opacity="0.35"
              transform={`rotate(${deg + 90} ${px} ${py})`} />
          );
        })}
      </g>

      {/* Bud — mali cvijet lijeva grana gore */}
      <g opacity="0.5" transform="translate(90, 162)">
        <circle cx="0" cy="0" r="9" stroke="#c9a96a" strokeWidth="0.8" fill="none" />
        <circle cx="0" cy="0" r="3" fill="#c9a96a" opacity="0.5" />
        {[0, 72, 144, 216, 288].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const px = r(Math.cos(rad) * 6);
          const py = r(Math.sin(rad) * 6);
          return (
            <ellipse key={i} cx={px} cy={py}
              rx="2.5" ry="4.5" fill="#c9a96a" opacity="0.3"
              transform={`rotate(${deg + 90} ${px} ${py})`} />
          );
        })}
      </g>

      {/* Bud desna grana */}
      <g opacity="0.45" transform="translate(202, 338)">
        <circle cx="0" cy="0" r="10" stroke="#c9a96a" strokeWidth="0.7" fill="none" />
        <circle cx="0" cy="0" r="3.5" fill="#c9a96a" opacity="0.45" />
        {[0, 72, 144, 216, 288].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const px = r(Math.cos(rad) * 6.5);
          const py = r(Math.sin(rad) * 6.5);
          return (
            <ellipse key={i} cx={px} cy={py}
              rx="2.5" ry="4.5" fill="#c9a96a" opacity="0.28"
              transform={`rotate(${deg + 90} ${px} ${py})`} />
          );
        })}
      </g>

      {/* Listovi na glavnoj grani */}
      {[
        { x: 147, y: 510, r: -30 },
        { x: 160, y: 440, r: 25 },
        { x: 143, y: 365, r: -20 },
        { x: 157, y: 245, r: 18 },
        { x: 142, y: 175, r: -25 },
      ].map((leaf, i) => (
        <ellipse
          key={i}
          cx={leaf.x}
          cy={leaf.y}
          rx="7"
          ry="14"
          fill="#c9a96a"
          opacity="0.22"
          transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`}
        />
      ))}

      {/* Listovi na bočnim granama */}
      <ellipse cx="92" cy="395" rx="6" ry="11" fill="#c9a96a" opacity="0.2" transform="rotate(-45 92 395)" />
      <ellipse cx="98" cy="290" rx="5" ry="10" fill="#c9a96a" opacity="0.18" transform="rotate(50 98 290)" />
      <ellipse cx="195" cy="352" rx="5" ry="10" fill="#c9a96a" opacity="0.18" transform="rotate(-60 195 352)" />

      {/* Mali pupoljci/tačke */}
      {[
        [82, 388], [75, 272], [97, 157], [100, 74], [207, 225], [196, 330],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.5" fill="#c9a96a" opacity="0.35" />
      ))}

      {/* Suptilni rasijani cvjetići po pozadini zavjese */}
      {[
        [30, 120], [60, 250], [20, 400], [45, 540], [200, 150], [215, 480], [25, 620], [210, 600],
      ].map(([cx, cy], i) => (
        <g key={i} opacity="0.15">
          <circle cx={cx} cy={cy} r="6" stroke="#c9a96a" strokeWidth="0.6" fill="none" />
          {[0, 90, 180, 270].map((deg, j) => {
            const rad = (deg * Math.PI) / 180;
            const px = r(cx + Math.cos(rad) * 4);
            const py = r(cy + Math.sin(rad) * 4);
            return (
              <ellipse key={j} cx={px} cy={py}
                rx="1.8" ry="3" fill="#c9a96a" opacity="0.5"
                transform={`rotate(${deg + 90} ${px} ${py})`} />
            );
          })}
        </g>
      ))}

      {/* Suptilna mreža točkica kao tekstura */}
      {Array.from({ length: 12 }).map((_, row) =>
        Array.from({ length: 5 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={col * 50 + 15}
            cy={row * 60 + 20}
            r="0.8"
            fill="#c9a96a"
            opacity="0.12"
          />
        ))
      )}
    </svg>
  );
}

export default function Loader({ isVisible }: LoaderProps) {
  const curtainEase = [0.76, 0, 0.24, 1] as const;

  return (
    <AnimatePresence>
      {isVisible && (
        // Wrapper ostaje dok se exit animacije ne završe
        <div className="fixed inset-0 overflow-hidden" style={{ zIndex: 100 }}>

          {/* ── LIJEVA ZAVJESA ── */}
          <motion.div
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{ width: "50%", background: "#111d30" }}
            exit={{
              x: "-100%",
              transition: { duration: 1.4, ease: curtainEase, delay: 0.15 },
            }}
          >
            <CurtainFloral />

            {/* Suptilni vignette prema sredini */}
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to right, transparent 60%, rgba(0,0,0,0.25) 100%)",
              }}
            />

            {/* Zlatna ivica na desnoj strani (sredina zavjese) */}
            <div
              className="absolute top-0 right-0 bottom-0 w-px"
              style={{
                background: "linear-gradient(180deg, transparent 0%, #c9a96a 20%, #c9a96a 80%, transparent 100%)",
                opacity: 0.6,
              }}
            />
            {/* Drugi, širi sjaj */}
            <div
              className="absolute top-0 right-0 bottom-0"
              style={{
                width: "8px",
                background: "linear-gradient(to left, transparent, rgba(201,169,106,0.12))",
              }}
            />
          </motion.div>

          {/* ── DESNA ZAVJESA (zrcaljenje lijeve) ── */}
          <motion.div
            className="absolute inset-y-0 right-0 overflow-hidden"
            style={{ width: "50%", background: "#111d30" }}
            exit={{
              x: "100%",
              transition: { duration: 1.4, ease: curtainEase, delay: 0.15 },
            }}
          >
            {/* SVG je zrcaljen horizontalno */}
            <div className="absolute inset-0" style={{ transform: "scaleX(-1)" }}>
              <CurtainFloral />
            </div>

            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to left, transparent 60%, rgba(0,0,0,0.25) 100%)",
              }}
            />

            {/* Zlatna ivica na lijevoj strani */}
            <div
              className="absolute top-0 left-0 bottom-0 w-px"
              style={{
                background: "linear-gradient(180deg, transparent 0%, #c9a96a 20%, #c9a96a 80%, transparent 100%)",
                opacity: 0.6,
              }}
            />
            <div
              className="absolute top-0 left-0 bottom-0"
              style={{
                width: "8px",
                background: "linear-gradient(to right, transparent, rgba(201,169,106,0.12))",
              }}
            />
          </motion.div>

          {/* ── MONOGRAM u centru (iznad zavjesa) ── */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ zIndex: 10 }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.4, ease: "easeOut" } }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
          >
            <div className="flex flex-col items-center gap-3">
              {/* Gornja linija */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1, transition: { duration: 0.9, delay: 0.6, ease: "easeInOut" } }}
                style={{
                  height: "1px",
                  width: "90px",
                  background: "linear-gradient(90deg, transparent, #c9a96a, transparent)",
                  transformOrigin: "center",
                }}
              />

              {/* Mali ornament iznad */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.8 } }}
              >
                <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
                  <path d="M10 1 Q13 4 10 7 Q7 4 10 1" fill="#c9a96a" opacity="0.8" />
                  <path d="M10 5 Q14 7 16 11" stroke="#c9a96a" strokeWidth="0.7" opacity="0.5" strokeLinecap="round" />
                  <path d="M10 5 Q6 7 4 11" stroke="#c9a96a" strokeWidth="0.7" opacity="0.5" strokeLinecap="round" />
                  <circle cx="10" cy="7" r="1" fill="#c9a96a" opacity="0.6" />
                </svg>
              </motion.div>

              {/* Imena */}
              <motion.span
                initial={{ opacity: 0, letterSpacing: "0.05em" }}
                animate={{
                  opacity: 1,
                  letterSpacing: "0.45em",
                  transition: { duration: 1.3, delay: 0.7, ease: "easeOut" },
                }}
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "clamp(1.8rem, 6vw, 2.8rem)",
                  fontWeight: 300,
                  color: "#ffffff",
                  lineHeight: 1,
                  textShadow: "0 2px 20px rgba(0,0,0,0.5)",
                }}
              >
                A &amp; A
              </motion.span>

              {/* Donji ornament */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.6, delay: 1.0 } }}
              >
                <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
                  <path d="M10 11 Q13 8 10 5 Q7 8 10 11" fill="#c9a96a" opacity="0.8" />
                  <path d="M10 7 Q14 5 16 1" stroke="#c9a96a" strokeWidth="0.7" opacity="0.5" strokeLinecap="round" />
                  <path d="M10 7 Q6 5 4 1" stroke="#c9a96a" strokeWidth="0.7" opacity="0.5" strokeLinecap="round" />
                  <circle cx="10" cy="5" r="1" fill="#c9a96a" opacity="0.6" />
                </svg>
              </motion.div>

              {/* Donja linija */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1, transition: { duration: 0.9, delay: 0.9, ease: "easeInOut" } }}
                style={{
                  height: "1px",
                  width: "90px",
                  background: "linear-gradient(90deg, transparent, #c9a96a, transparent)",
                  transformOrigin: "center",
                }}
              />

              {/* Datum ispod */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.8, delay: 1.1 } }}
                style={{
                  fontFamily: "'EB Garamond', Georgia, serif",
                  fontSize: "0.75rem",
                  letterSpacing: "0.3em",
                  color: "rgba(201,169,106,0.65)",
                  textTransform: "uppercase",
                  marginTop: "0.25rem",
                }}
              >
                04 · 07 · 2026
              </motion.p>
            </div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
