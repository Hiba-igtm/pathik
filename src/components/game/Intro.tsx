import { motion } from "framer-motion";
import { useRef, useState } from "react";
import kidsVideo from "@/assets/video1.mp4";
import travelIcon from "@/assets/let's travel!.png";
import startBtn from "@/assets/START.png";
import bgMusic from "@/assets/background-music.mp3";
import { startBackgroundMusic } from "@/lib/backgroundMusic";

export function Intro({ onStart }: { onStart: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [videoStarted, setVideoStarted] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const handleStartVideo = async () => {
    const video = videoRef.current;

    if (!video) return;

    setVideoStarted(true);

    try {
      await video.play();
      startBackgroundMusic(bgMusic);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="relative w-full min-h-screen min-h-[100svh] overflow-hidden flex items-center justify-center">

      {/* BACKGROUND VIDEO */}

      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        src={kidsVideo}
        onTimeUpdate={(e) => {
          if (e.currentTarget.currentTime >= 5 && !showButton) {
            setShowButton(true);
          }
        }}
      />

      {/* START BUTTON */}

      {!videoStarted && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStartVideo}
          aria-label="Start the journey"
          className="relative z-20 bg-transparent border-none p-0 cursor-pointer"
          style={{
            width: "clamp(150px, 22vw, 256px)",
          }}
        >
          <img
            src={startBtn}
            alt="Start"
            className="w-full h-auto object-contain"
          />
        </motion.button>
      )}

      {/* LET'S TRAVEL BUTTON */}

      {videoStarted && showButton && (
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          aria-label="Let's Travel"
          className="absolute z-20 bg-transparent border-none p-0 cursor-pointer"
          style={{
            bottom: "clamp(20px, 9vh, 100px)",
            left: "50%",
transform: "translateX(-50%)",
            width: "clamp(170px, 25vw, 300px)",
          }}
        >
          <img
            src={travelIcon}
            alt="Let's Travel"
            className="w-full h-auto object-contain"
          />
        </motion.button>
      )}

    </div>
  );
}