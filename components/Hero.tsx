"use client";

import { motion } from "framer-motion";
import { invitation } from "@/config/invitation";
import GlassCard from "./GlassCard";
import FloralOrnament from "./FloralOrnament";

interface HeroProps {
  isVisible: boolean;
}

const stagger = {
  container: {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.9, ease: "easeOut" as const },
    },
  },
};

export default function Hero({ isVisible }: HeroProps) {
  const scrollToDetails = () => {
    document.getElementById("details")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-4 py-20"
      style={{ zIndex: 10 }}
    >
      <motion.div
        variants={stagger.container}
        initial="hidden"
        animate={isVisible ? "show" : "hidden"}
        className="w-full max-w-lg mx-auto"
      >
        <GlassCard strong animate={false} className="relative px-8 py-12 sm:px-12 sm:py-16 text-center overflow-hidden">
          <FloralOrnament position="top-left" size={90} opacity={0.35} />
          <FloralOrnament position="top-right" size={90} opacity={0.35} />
          <FloralOrnament position="bottom-left" size={90} opacity={0.35} />
          <FloralOrnament position="bottom-right" size={90} opacity={0.35} />

          {/* Gornja linija */}
          <motion.div variants={stagger.item} className="gold-line mb-6" style={{ width: "80px" }} />

          {/* Uvodni tekst */}
          <motion.p
            variants={stagger.item}
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "0.95rem",
              letterSpacing: "0.15em",
              color: "rgba(255,255,255,0.7)",
              textTransform: "uppercase",
            }}
          >
            Vjenčanje
          </motion.p>

          {/* Ime — ONA */}
          <motion.h1
            variants={stagger.item}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(3rem, 10vw, 5rem)",
              fontWeight: 300,
              color: "#ffffff",
              lineHeight: 1.1,
              marginTop: "0.5rem",
              marginBottom: "0",
            }}
          >
            {invitation.mladenci.ona}
          </motion.h1>

          {/* & separator */}
          <motion.div variants={stagger.item} className="flex items-center gap-4 my-2">
            <div className="flex-1 gold-line-full" />
            <span
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "1.8rem",
                fontWeight: 300,
                color: "#c9a96a",
                fontStyle: "italic",
              }}
            >
              &amp;
            </span>
            <div className="flex-1 gold-line-full" />
          </motion.div>

          {/* Ime — ON */}
          <motion.h1
            variants={stagger.item}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(3rem, 10vw, 5rem)",
              fontWeight: 300,
              color: "#ffffff",
              lineHeight: 1.1,
              marginTop: 0,
              marginBottom: "1.5rem",
            }}
          >
            {invitation.mladenci.on}
          </motion.h1>

          {/* Datum */}
          <motion.div variants={stagger.item} className="mb-6">
            <div className="gold-line mb-4" style={{ width: "60px" }} />
            <div className="flex items-center justify-center gap-4">
              {/* Dan u sedmici */}
              <div className="text-right">
                <p
                  style={{
                    fontFamily: "'EB Garamond', Georgia, serif",
                    fontSize: "0.8rem",
                    letterSpacing: "0.2em",
                    color: "rgba(201,169,106,0.8)",
                    textTransform: "uppercase",
                    marginBottom: "0.1rem",
                  }}
                >
                  {invitation.datum.danUSedmici}
                </p>
              </div>

              {/* Veliki broj */}
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "clamp(4rem, 15vw, 6rem)",
                  fontWeight: 300,
                  color: "#c9a96a",
                  lineHeight: 1,
                }}
              >
                {invitation.datum.dan}
              </div>

              {/* Mjesec / godina */}
              <div className="text-left">
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "1.1rem",
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.85)",
                    lineHeight: 1.3,
                  }}
                >
                  07
                  <br />
                  2026
                </p>
              </div>
            </div>
            <div className="gold-line mt-4" style={{ width: "60px" }} />
          </motion.div>

          {/* Uvodni tekst pozivnice */}
          <motion.p
            variants={stagger.item}
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "1.05rem",
              fontStyle: "italic",
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.7,
              marginBottom: "0",
            }}
          >
            {invitation.uvod}
          </motion.p>
        </GlassCard>

        {/* Scroll indikator */}
        <motion.div
          variants={stagger.item}
          className="flex flex-col items-center gap-2 mt-10 cursor-pointer"
          onClick={scrollToDetails}
        >
          <p
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "0.8rem",
              letterSpacing: "0.25em",
              color: "rgba(201,169,106,0.7)",
              textTransform: "uppercase",
            }}
          >
            Skrolajte
          </p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5v14M5 12l7 7 7-7"
                stroke="#c9a96a"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.7"
              />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
