"use client";

import { useState, useEffect } from "react";
import BackgroundVideo from "@/components/BackgroundVideo";
import Loader from "@/components/Loader";
import MusicToggle from "@/components/MusicToggle";
import Hero from "@/components/Hero";
import Details from "@/components/Details";
import RsvpForm from "@/components/RsvpForm";

export default function HomePage() {
  const [showLoader, setShowLoader] = useState(true);
  const [contentVisible, setContentVisible] = useState(false);

  useEffect(() => {
    // Loader traje ~2s, zatim se zavjese razmiču (~1.6s animacija)
    const loaderTimer = setTimeout(() => {
      setShowLoader(false);
    }, 2000);

    // Sadržaj se otkriva nakon što se zavjese potpuno razmaknu
    const contentTimer = setTimeout(() => {
      setContentVisible(true);
    }, 3700);

    return () => {
      clearTimeout(loaderTimer);
      clearTimeout(contentTimer);
    };
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Loader overlay */}
      <Loader isVisible={showLoader} />

      {/* Video pozadina — fiksirana za cijelu stranicu */}
      <BackgroundVideo isLoaded={contentVisible} />

      {/* Dugme za muziku */}
      <MusicToggle />

      {/* Sadržaj stranice */}
      <div className="relative" style={{ zIndex: 10 }}>
        {/* HERO sekcija */}
        <Hero isVisible={contentVisible} />

        {/* Tanki zlatni separator između sekcija */}
        <div className="px-8 py-4" style={{ zIndex: 10, position: "relative" }}>
          <div className="gold-line-full max-w-lg mx-auto" style={{ opacity: 0.4 }} />
        </div>

        {/* DETAILS sekcija */}
        <Details />

        {/* RSVP forma */}
        <RsvpForm />

        {/* Footer */}
        <footer className="relative text-center py-10 px-4" style={{ zIndex: 10 }}>
          <div className="gold-line mb-5 mx-auto" style={{ width: "50px" }} />
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.1rem",
              fontStyle: "italic",
              fontWeight: 300,
              color: "rgba(255,255,255,0.4)",
            }}
          >
            Amajla &amp; Armin · 04.07.2026.
          </p>
        </footer>
      </div>
    </main>
  );
}
