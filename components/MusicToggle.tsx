"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const startPlay = () => {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    };

    const onFirstInteraction = () => {
      startPlay();
      document.removeEventListener("click", onFirstInteraction);
      document.removeEventListener("touchstart", onFirstInteraction);
      document.removeEventListener("scroll", onFirstInteraction, true);
    };

    const handleCanPlay = () => {
      setIsLoaded(true);
      // Pokušaj direktan autoplay; ako browser blokira, čekaj prvu interakciju
      audio.play().then(() => setIsPlaying(true)).catch(() => {
        document.addEventListener("click", onFirstInteraction);
        document.addEventListener("touchstart", onFirstInteraction);
        document.addEventListener("scroll", onFirstInteraction, true);
      });
    };

    audio.addEventListener("canplaythrough", handleCanPlay);
    return () => {
      audio.removeEventListener("canplaythrough", handleCanPlay);
      document.removeEventListener("click", onFirstInteraction);
      document.removeEventListener("touchstart", onFirstInteraction);
      document.removeEventListener("scroll", onFirstInteraction, true);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <>
      {/*
        ZAMIJENITE AUDIO FAJL:
        Stavite svoju pjesmu u public/audio/song.mp3
        Preporučeno: instrumental/romantična muzika, MP3, ~128kbps za web
        Primjeri besplatnih: pixabay.com/music → pretraga "wedding", "romantic piano"
      */}
      <audio ref={audioRef} loop preload="auto">
        <source src="/audio/song.mp3" type="audio/mpeg" />
      </audio>

      <motion.button
        onClick={toggle}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.5, duration: 0.6 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed top-5 right-5 z-50 w-11 h-11 rounded-full flex items-center justify-center glass"
        style={{
          border: "1px solid rgba(201, 169, 106, 0.4)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
        }}
        title={isPlaying ? "Isključi muziku" : "Uključi muziku"}
      >
        {isPlaying ? (
          // Sound-on icon
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M11 5L6 9H2v6h4l5 4V5z" fill="#c9a96a" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" stroke="#c9a96a" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" stroke="#c9a96a" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        ) : (
          // Sound-off icon
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M11 5L6 9H2v6h4l5 4V5z" fill="#c9a96a" fillOpacity="0.5" />
            <path d="M23 9l-6 6M17 9l6 6" stroke="#c9a96a" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        )}

        {/* Bars animacija kad svira */}
        {isPlaying && (
          <motion.div
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-0.5 rounded-full"
                style={{ backgroundColor: "#c9a96a" }}
                animate={{ height: ["4px", "8px", "4px"] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </motion.div>
        )}
      </motion.button>
    </>
  );
}
