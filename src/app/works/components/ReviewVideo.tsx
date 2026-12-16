"use client";

import { useEffect, useRef, useState } from "react";
import RoundButton from "@/components/buttons/roundButton";
import {
  cloudinaryVideoPoster,
  optimizeCloudinaryVideo,
} from "@/lib/cloudinary-media";

interface ReviewVideoProps {
  src: string;
  title: string;
  className?: string;
}

export default function ReviewVideo({
  src,
  title,
  className = "w-full max-w-[280px]",
}: ReviewVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const loadedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const delivery = optimizeCloudinaryVideo(src, {
    width: 480,
    quality: "auto",
    stripAudio: false,
  });
  const poster = cloudinaryVideoPoster(src, 480);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const loadSource = () => {
      if (loadedRef.current) return;
      video.src = delivery;
      video.load();
      loadedRef.current = true;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadSource();
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [delivery]);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!loadedRef.current) {
      video.src = delivery;
      video.load();
      loadedRef.current = true;
    }
    video.muted = false;
    video.play().catch(() => setIsPlaying(false));
  };

  const pause = () => videoRef.current?.pause();

  return (
    <div
      className={`relative aspect-[9/16] overflow-hidden rounded-[20px] bg-black shadow-lg ${className}`}
    >
      <video
        ref={videoRef}
        poster={poster}
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        aria-label={title}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onClick={pause}
        className={`absolute inset-0 h-full w-full object-cover ${isPlaying ? "cursor-pointer" : ""}`}
      />
      {!isPlaying && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20">
          <RoundButton
            onClick={play}
            backgroundColor="#1A2FFB"
            className="group pointer-events-auto shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
            style={{
              width: "88px",
              height: "56px",
              backgroundColor: "white",
              border: "none",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="relative z-10 ml-0.5 h-6 w-6 text-black transition-colors duration-500 group-hover:text-white group-hover:duration-300"
            >
              <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.04-6.86a1 1 0 0 0 0-1.72L9.5 4.28A1 1 0 0 0 8 5.14Z" />
            </svg>
            <span className="sr-only">Play {title}</span>
          </RoundButton>
        </div>
      )}
    </div>
  );
}
