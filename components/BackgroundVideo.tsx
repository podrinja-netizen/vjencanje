"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface BackgroundVideoProps {
  isLoaded: boolean;
}

export default function BackgroundVideo({ isLoaded }: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => setVideoReady(true);

    video.addEventListener("canplay", handleCanPlay);

    // Ako je video već u cacheu i spreman, readyState je odmah >= 3
    if (video.readyState >= 3) {
      setVideoReady(true);
    }

    // Pokušaj play() eksplicitno — potrebno na nekim mobilnim browserima
    video.play().catch(() => {
      // Ignorišemo grešku — autoplay je blokiran bez user interakcije,
      // ali muted + playsInline bi trebao raditi bez problema
    });

    return () => {
      video.removeEventListener("canplay", handleCanPlay);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden" style={{ zIndex: 0 }}>
      {/* Animated CSS gradient fallback — uvijek vidljiv ispod videa */}
      <div className="absolute inset-0 animated-gradient" />

      {/*
        Video je uvijek u DOM-u, samo mijenjamo opacity.
        Ovo sprečava problem gdje se element ukloni i video mora krenuti ispočetka.

        ZAMIJENITE FAJL: stavite vaš video kao public/video/background.mp4
        Besplatni svadbeni videi:
        - pexels.com/videos → "white flowers", "falling petals", "rose petals"
        - coverr.co → "wedding", "flowers"
        - mixkit.co/free-stock-video → sekcija "Wedding"
        Format: MP4 H.264, 1920x1080, do 20MB. Kompresija: HandBrake CRF 28-30.
      */}
      <motion.video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 1 }}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        animate={{ opacity: videoReady && isLoaded ? 1 : 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        <source src="/video/background.mp4" type="video/mp4" />
        <source src="/video/background.webm" type="video/webm" />
      </motion.video>

      {/* Overlay gradijent */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 2,
          background:
            "linear-gradient(180deg, rgba(26,39,64,0.55) 0%, rgba(26,39,64,0.35) 40%, rgba(26,39,64,0.45) 70%, rgba(26,39,64,0.70) 100%)",
        }}
      />

      {/* Vinjeting */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 3,
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(26,39,64,0.5) 100%)",
        }}
      />
    </div>
  );
}
