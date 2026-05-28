"use client";

import { motion } from "framer-motion";
import { invitation } from "@/config/invitation";
import GlassCard from "./GlassCard";
import FloralOrnament from "./FloralOrnament";
import { GoldDivider } from "./FloralOrnament";

const timelineItems = invitation.raspored;

function TimelineItem({
  item,
  index,
  isLast,
}: {
  item: (typeof timelineItems)[0];
  index: number;
  isLast: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="relative flex gap-5 items-start"
    >
      {/* Linija i tačka */}
      <div className="flex flex-col items-center flex-shrink-0" style={{ width: "32px" }}>
        <div
          className="w-2 h-2 rounded-full flex-shrink-0 mt-1"
          style={{ backgroundColor: "#c9a96a", boxShadow: "0 0 8px rgba(201,169,106,0.5)" }}
        />
        {!isLast && (
          <div
            className="w-px flex-1 mt-1"
            style={{
              background: "linear-gradient(180deg, rgba(201,169,106,0.5) 0%, rgba(201,169,106,0.1) 100%)",
              minHeight: "40px",
            }}
          />
        )}
      </div>

      {/* Sadržaj */}
      <div className="pb-6 flex-1">
        <div className="flex items-baseline gap-3 flex-wrap">
          <span
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.6rem",
              fontWeight: 400,
              color: "#c9a96a",
              lineHeight: 1,
            }}
          >
            {item.vrijeme}
          </span>
          <span
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "1rem",
              color: "rgba(255,255,255,0.85)",
              fontWeight: 500,
            }}
          >
            {item.naziv}
          </span>
        </div>
        {item.lokacija && (
          <p
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "0.95rem",
              color: "rgba(255,255,255,0.55)",
              fontStyle: "italic",
              marginTop: "0.2rem",
            }}
          >
            {item.lokacija}
            {item.adresa && <span className="block" style={{ fontSize: "0.85rem" }}>{item.adresa}</span>}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function Details() {
  return (
    <section id="details" className="relative py-16 px-4" style={{ zIndex: 10 }}>
      <div className="max-w-lg mx-auto space-y-6">

        {/* Naslov sekcije */}
        <GlassCard className="px-8 py-8 text-center" delay={0}>
          <FloralOrnament position="top-left" size={70} opacity={0.3} />
          <FloralOrnament position="top-right" size={70} opacity={0.3} />

          <p
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "0.8rem",
              letterSpacing: "0.25em",
              color: "rgba(201,169,106,0.8)",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}
          >
            Datum i mjesto
          </p>

          {/* Prikaz datuma — klasičan stil */}
          <div className="flex items-center justify-center gap-6">
            <div className="text-right flex items-center">
              <p
                style={{
                  fontFamily: "'EB Garamond', Georgia, serif",
                  fontSize: "0.85rem",
                  letterSpacing: "0.15em",
                  color: "rgba(255,255,255,0.6)",
                  textTransform: "uppercase",
                }}
              >
                {invitation.datum.danUSedmici}
              </p>
            </div>

            <div
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(4.5rem, 18vw, 7rem)",
                fontWeight: 300,
                color: "#c9a96a",
                lineHeight: 1,
              }}
            >
              {invitation.datum.dan}
            </div>

            <div className="text-left flex flex-col justify-center space-y-0.5">
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "1.4rem",
                  color: "rgba(255,255,255,0.8)",
                  lineHeight: 1.2,
                }}
              >
                Srpanj
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "1.1rem",
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                2026
              </p>
            </div>
          </div>

          <GoldDivider className="mt-4" />
        </GlassCard>

        {/* Raspored */}
        <GlassCard className="px-7 py-8 relative overflow-hidden" delay={0.15}>
          <FloralOrnament position="bottom-right" size={80} opacity={0.2} />

          <p
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "0.8rem",
              letterSpacing: "0.25em",
              color: "rgba(201,169,106,0.8)",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
              textAlign: "center",
            }}
          >
            Raspored dana
          </p>

          <div>
            {timelineItems.map((item, index) => (
              <TimelineItem
                key={item.id}
                item={item}
                index={index}
                isLast={index === timelineItems.length - 1}
              />
            ))}
          </div>
        </GlassCard>

        {/* Lokacija */}
        <GlassCard className="px-8 py-8 text-center" delay={0.25}>
          <FloralOrnament position="top-left" size={60} opacity={0.25} />
          <FloralOrnament position="bottom-right" size={60} opacity={0.25} />

          <p
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "0.8rem",
              letterSpacing: "0.25em",
              color: "rgba(201,169,106,0.8)",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}
          >
            Restoran
          </p>

          <h3
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.9rem",
              fontWeight: 400,
              color: "#ffffff",
              lineHeight: 1.2,
              marginBottom: "0.4rem",
            }}
          >
            {invitation.restoran.naziv}
          </h3>

          <p
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "1rem",
              color: "rgba(255,255,255,0.6)",
              fontStyle: "italic",
              marginBottom: "1.5rem",
            }}
          >
            {invitation.restoran.adresa}
          </p>

          <div className="gold-line mb-5" />

          <motion.a
            href={invitation.restoran.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full"
            style={{
              border: "1px solid rgba(201,169,106,0.5)",
              color: "#c9a96a",
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "0.9rem",
              letterSpacing: "0.1em",
              textDecoration: "none",
              background: "rgba(201,169,106,0.08)",
              transition: "background 0.3s",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                stroke="#c9a96a"
                strokeWidth="1.5"
                fill="none"
              />
              <circle cx="12" cy="9" r="2.5" stroke="#c9a96a" strokeWidth="1.5" />
            </svg>
            Lokacija na mapi
          </motion.a>
        </GlassCard>

        {/* Poruka za RSVP */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-center"
        >
          <div className="gold-line mb-4" style={{ width: "50px" }} />
          <p
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "1.15rem",
              fontStyle: "italic",
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.7,
            }}
          >
            {invitation.zakljucak}
          </p>
          <div className="gold-line mt-4" style={{ width: "50px" }} />
        </motion.div>
      </div>
    </section>
  );
}
