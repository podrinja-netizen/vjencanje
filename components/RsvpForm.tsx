"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "./GlassCard";
import FloralOrnament from "./FloralOrnament";

type Status = "idle" | "loading" | "success" | "error";

async function submitRsvp(data: {
  ime: string;
  dolazi: boolean;
  brojOsoba: number;
}) {
  /*
    CORS sa Google Apps Script:
    Apps Script Web App kada je deployovan sa "Who has access: Anyone"
    odgovara sa CORS headersima koji dozvoljavaju fetch sa bilo kojeg origina.
    Međutim, Apps Script ne podržava OPTIONS preflight ispravno za sve slučajeve,
    pa koristimo 'no-cors' mode u fetch-u — to znači da ne možemo čitati odgovor,
    ali zahtjev će se izvršiti. Zbog toga uvijek postavljamo status na "success"
    ako fetch ne baci grešku.

    Ako trebate potvrdu o uspjehu, koristite Next.js API route kao proxy.
  */
  const url = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;

  if (!url) {
    throw new Error("Google Script URL nije postavljen u .env.local");
  }

  await fetch(url, {
    method: "POST",
    mode: "no-cors", // Potrebno zbog Apps Script CORS ograničenja
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ime: data.ime,
      dolazi: data.dolazi,
      brojOsoba: data.dolazi ? data.brojOsoba : 0,
      timestamp: new Date().toISOString(),
    }),
  });
  // no-cors mode: ne možemo provjeriti response status, tretiramo kao uspjeh
}

export default function RsvpForm() {
  const [ime, setIme] = useState("");
  const [dolazi, setDolazi] = useState<boolean | null>(null);
  const [brojOsoba, setBrojOsoba] = useState(1);
  const [status, setStatus] = useState<Status>("idle");
  const [greska, setGreska] = useState("");

  const handleSubmit = async () => {
    // Validacija
    if (!ime.trim()) {
      setGreska("Molimo unesite Vaše ime i prezime.");
      return;
    }
    if (dolazi === null) {
      setGreska("Molimo odaberite da li dolazite.");
      return;
    }
    if (dolazi && brojOsoba < 1) {
      setGreska("Broj osoba mora biti najmanje 1.");
      return;
    }

    setGreska("");
    setStatus("loading");

    try {
      await submitRsvp({ ime: ime.trim(), dolazi, brojOsoba });
      setStatus("success");
    } catch (e) {
      console.error(e);
      setStatus("error");
    }
  };

  const isSubmitting = status === "loading";
  const isSuccess = status === "success";

  return (
    <section id="rsvp" className="relative py-10 pb-20 px-4" style={{ zIndex: 10 }}>
      <div className="max-w-lg mx-auto">
        <GlassCard strong className="relative px-7 py-10 overflow-hidden" delay={0}>
          <FloralOrnament position="top-left" size={80} opacity={0.25} />
          <FloralOrnament position="top-right" size={80} opacity={0.25} />
          <FloralOrnament position="bottom-left" size={70} opacity={0.2} />
          <FloralOrnament position="bottom-right" size={70} opacity={0.2} />

          {/* Naslov forme */}
          <div className="text-center mb-7">
            <p
              style={{
                fontFamily: "'EB Garamond', Georgia, serif",
                fontSize: "0.8rem",
                letterSpacing: "0.25em",
                color: "rgba(201,169,106,0.8)",
                textTransform: "uppercase",
                marginBottom: "1rem",
              }}
            >
              Potvrda dolaska
            </p>
            <div className="gold-line" />
          </div>

          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* Ime i prezime */}
                <div>
                  <label
                    htmlFor="ime"
                    style={{
                      fontFamily: "'EB Garamond', Georgia, serif",
                      fontSize: "0.85rem",
                      letterSpacing: "0.15em",
                      color: "rgba(201,169,106,0.8)",
                      textTransform: "uppercase",
                      display: "block",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Ime i prezime *
                  </label>
                  <input
                    id="ime"
                    type="text"
                    value={ime}
                    onChange={(e) => setIme(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="Vaše puno ime"
                    className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                    style={{
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      color: "#ffffff",
                      fontFamily: "'EB Garamond', Georgia, serif",
                      fontSize: "1.05rem",
                    }}
                    onFocus={(e) => {
                      e.target.style.border = "1px solid rgba(201,169,106,0.5)";
                      e.target.style.background = "rgba(255,255,255,0.1)";
                    }}
                    onBlur={(e) => {
                      e.target.style.border = "1px solid rgba(255,255,255,0.15)";
                      e.target.style.background = "rgba(255,255,255,0.07)";
                    }}
                  />
                </div>

                {/* Dolazim / Ne dolazim */}
                <div>
                  <p
                    style={{
                      fontFamily: "'EB Garamond', Georgia, serif",
                      fontSize: "0.85rem",
                      letterSpacing: "0.15em",
                      color: "rgba(201,169,106,0.8)",
                      textTransform: "uppercase",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Prisustvo *
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: true, label: "Dolazim", icon: "✓" },
                      { value: false, label: "Ne dolazim", icon: "✗" },
                    ].map(({ value, label, icon }) => (
                      <motion.button
                        key={String(value)}
                        onClick={() => !isSubmitting && setDolazi(value)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all"
                        style={{
                          border:
                            dolazi === value
                              ? "1px solid #c9a96a"
                              : "1px solid rgba(255,255,255,0.15)",
                          background:
                            dolazi === value
                              ? "rgba(201,169,106,0.18)"
                              : "rgba(255,255,255,0.05)",
                          color: dolazi === value ? "#c9a96a" : "rgba(255,255,255,0.6)",
                          fontFamily: "'EB Garamond', Georgia, serif",
                          fontSize: "1rem",
                          cursor: isSubmitting ? "not-allowed" : "pointer",
                          opacity: isSubmitting ? 0.6 : 1,
                        }}
                      >
                        <span style={{ fontSize: "0.9rem" }}>{icon}</span>
                        {label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Broj osoba — prikazuje se samo kad "Dolazim" */}
                <AnimatePresence>
                  {dolazi === true && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35 }}
                      style={{ overflow: "hidden" }}
                    >
                      <p
                        style={{
                          fontFamily: "'EB Garamond', Georgia, serif",
                          fontSize: "0.85rem",
                          letterSpacing: "0.15em",
                          color: "rgba(201,169,106,0.8)",
                          textTransform: "uppercase",
                          marginBottom: "0.75rem",
                        }}
                      >
                        Broj osoba
                      </p>
                      <div className="flex items-center justify-center gap-6">
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setBrojOsoba((prev) => Math.max(1, prev - 1))}
                          disabled={isSubmitting || brojOsoba <= 1}
                          className="w-11 h-11 rounded-full flex items-center justify-center transition-all"
                          style={{
                            border: "1px solid rgba(201,169,106,0.4)",
                            color: "#c9a96a",
                            background: "rgba(201,169,106,0.08)",
                            fontSize: "1.5rem",
                            cursor: brojOsoba <= 1 || isSubmitting ? "not-allowed" : "pointer",
                            opacity: brojOsoba <= 1 ? 0.4 : 1,
                          }}
                        >
                          −
                        </motion.button>

                        <div className="text-center">
                          <span
                            style={{
                              fontFamily: "'Cormorant Garamond', Georgia, serif",
                              fontSize: "3rem",
                              fontWeight: 300,
                              color: "#c9a96a",
                              lineHeight: 1,
                              display: "block",
                            }}
                          >
                            {brojOsoba}
                          </span>
                          <span
                            style={{
                              fontFamily: "'EB Garamond', Georgia, serif",
                              fontSize: "0.8rem",
                              color: "rgba(255,255,255,0.4)",
                              letterSpacing: "0.1em",
                            }}
                          >
                            {brojOsoba === 1 ? "osoba" : "osobe/a"}
                          </span>
                        </div>

                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setBrojOsoba((prev) => Math.min(10, prev + 1))}
                          disabled={isSubmitting || brojOsoba >= 10}
                          className="w-11 h-11 rounded-full flex items-center justify-center transition-all"
                          style={{
                            border: "1px solid rgba(201,169,106,0.4)",
                            color: "#c9a96a",
                            background: "rgba(201,169,106,0.08)",
                            fontSize: "1.5rem",
                            cursor: brojOsoba >= 10 || isSubmitting ? "not-allowed" : "pointer",
                            opacity: brojOsoba >= 10 ? 0.4 : 1,
                          }}
                        >
                          +
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Greška */}
                <AnimatePresence>
                  {greska && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{
                        fontFamily: "'EB Garamond', Georgia, serif",
                        fontSize: "0.95rem",
                        color: "rgba(255,150,150,0.9)",
                        textAlign: "center",
                        padding: "0.5rem",
                      }}
                    >
                      {greska}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* API greška */}
                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                      fontFamily: "'EB Garamond', Georgia, serif",
                      fontSize: "0.95rem",
                      color: "rgba(255,150,150,0.9)",
                      textAlign: "center",
                      padding: "0.5rem",
                    }}
                  >
                    Došlo je do greške, pokušajte ponovo.
                  </motion.p>
                )}

                {/* Submit dugme */}
                <motion.button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  whileHover={!isSubmitting ? { scale: 1.02, y: -1 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                  className="w-full py-4 rounded-2xl relative overflow-hidden"
                  style={{
                    background: isSubmitting
                      ? "rgba(201,169,106,0.3)"
                      : "linear-gradient(135deg, rgba(201,169,106,0.8) 0%, rgba(160,120,64,0.9) 100%)",
                    border: "1px solid rgba(201,169,106,0.6)",
                    color: isSubmitting ? "rgba(255,255,255,0.5)" : "#1a2740",
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "1.15rem",
                    fontWeight: 500,
                    letterSpacing: "0.15em",
                    cursor: isSubmitting ? "not-allowed" : "pointer",
                    boxShadow: isSubmitting ? "none" : "0 4px 20px rgba(201,169,106,0.3)",
                  }}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-3">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 rounded-full"
                        style={{ border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "rgba(255,255,255,0.8)" }}
                      />
                      Slanje...
                    </span>
                  ) : (
                    "Potvrđujem dolazak"
                  )}
                </motion.button>
              </motion.div>
            ) : (
              // Uspjeh animacija
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                className="text-center py-6"
              >
                {/* Animirani cvjet/srce */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.3, 1] }}
                  transition={{ duration: 0.7, ease: "backOut" }}
                  className="mb-6 mx-auto"
                  style={{ width: "fit-content" }}
                >
                  <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
                    {/* Cvjet */}
                    <motion.path
                      d="M36 16 Q42 10 48 16 Q54 22 48 28 Q42 34 36 28 Q30 22 36 16"
                      fill="#c9a96a"
                      fillOpacity="0.9"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    />
                    <path d="M36 44 Q42 38 48 44 Q54 50 48 56 Q42 62 36 56 Q30 50 36 44" fill="#c9a96a" fillOpacity="0.7" />
                    <path d="M16 30 Q10 36 16 42 Q22 48 28 42 Q34 36 28 30 Q22 24 16 30" fill="#c9a96a" fillOpacity="0.8" />
                    <path d="M44 30 Q38 36 44 42 Q50 48 56 42 Q62 36 56 30 Q50 24 44 30" fill="#c9a96a" fillOpacity="0.8" />
                    <circle cx="36" cy="36" r="6" fill="#c9a96a" />
                    {/* Iskrice */}
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                      <motion.line
                        key={i}
                        x1={36 + 10 * Math.cos((angle * Math.PI) / 180)}
                        y1={36 + 10 * Math.sin((angle * Math.PI) / 180)}
                        x2={36 + 16 * Math.cos((angle * Math.PI) / 180)}
                        y2={36 + 16 * Math.sin((angle * Math.PI) / 180)}
                        stroke="#e8d5a3"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ delay: 0.5 + i * 0.05, duration: 0.8 }}
                      />
                    ))}
                  </svg>
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "1.9rem",
                    fontWeight: 400,
                    color: "#c9a96a",
                    marginBottom: "0.5rem",
                  }}
                >
                  Hvala Vam!
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  style={{
                    fontFamily: "'EB Garamond', Georgia, serif",
                    fontSize: "1.1rem",
                    fontStyle: "italic",
                    color: "rgba(255,255,255,0.75)",
                    lineHeight: 1.7,
                  }}
                >
                  Vaša potvrda je zabilježena ♥
                  <br />
                  Radujemo se Vašem dolasku.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="gold-line mt-5"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>
      </div>
    </section>
  );
}
