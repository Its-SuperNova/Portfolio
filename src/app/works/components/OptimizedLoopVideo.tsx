"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "motion/react";
import {
  releaseLoopPlayback,
  requestLoopPlayback,
} from "./loopPlayback";

type OptimizedLoopVideoProps = {
  src: string;
  poster?: string;
  title: string;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
};

export default function OptimizedLoopVideo({
  src,
  poster,
  title,
  className = "",
  style,
  eager = false,
}: OptimizedLoopVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const loadedRef = useRef(eager);
  const visibleRef = useRef(false);
  const retriesRef = useRef(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const loadSource = () => {
      if (loadedRef.current) return;
      video.src = src;
      video.load();
      loadedRef.current = true;
    };

    const playIfAllowed = () => {
      if (reduceMotion || !visibleRef.current) return;
      requestLoopPlayback(video);
    };

    const restartLoop = () => {
      if (!visibleRef.current || reduceMotion) return;
      video.currentTime = 0;
      requestLoopPlayback(video);
    };

    const onError = () => {
      if (retriesRef.current >= 1 || !loadedRef.current) return;
      retriesRef.current += 1;
      video.load();
      playIfAllowed();
    };

    if (eager) loadSource();
    if (reduceMotion) video.pause();

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          loadSource();
          if (!reduceMotion && (eager || entry.intersectionRatio >= 0.2)) {
            requestLoopPlayback(video);
          }
          return;
        }
        releaseLoopPlayback(video);
      },
      {
        rootMargin: eager ? "0px" : "200px 0px",
        threshold: [0, 0.2, 0.5],
      },
    );

    observer.observe(video);
    video.addEventListener("ended", restartLoop);
    video.addEventListener("error", onError);
    video.addEventListener("stalled", playIfAllowed);
    video.addEventListener("suspend", playIfAllowed);

    return () => {
      observer.disconnect();
      video.removeEventListener("ended", restartLoop);
      video.removeEventListener("error", onError);
      video.removeEventListener("stalled", playIfAllowed);
      video.removeEventListener("suspend", playIfAllowed);
      releaseLoopPlayback(video);
    };
  }, [eager, reduceMotion, src]);

  return (
    <video
      ref={videoRef}
      src={eager ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay={eager}
      preload={eager ? "auto" : "none"}
      disablePictureInPicture
      disableRemotePlayback
      aria-label={title}
      className={className}
      style={style}
    />
  );
}
