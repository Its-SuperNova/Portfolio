import Image from "next/image";
import {
  cloudinaryVideoPoster,
  optimizeCloudinaryVideo,
} from "@/lib/cloudinary-media";
import OptimizedLoopVideo from "./OptimizedLoopVideo";

interface IPhoneFrameProps {
  videoSrc?: string;
  imageSrc?: string;
  title?: string;
  className?: string;
  sizes?: string;
  videoWidth?: number;
  eager?: boolean;
}

const FRAME_SRC = "/images/mock/iphone-pro-transparent.png";
const FRAME_WIDTH = 893;
const FRAME_HEIGHT = 1761;
const SCREEN = { x: 70, y: 99, width: 750, height: 1584, radius: 122 };

const screenStyle = {
  left: `${(SCREEN.x / FRAME_WIDTH) * 100}%`,
  top: `${(SCREEN.y / FRAME_HEIGHT) * 100}%`,
  width: `${(SCREEN.width / FRAME_WIDTH) * 100}%`,
  height: `${(SCREEN.height / FRAME_HEIGHT) * 100}%`,
  borderRadius: `${(SCREEN.radius / SCREEN.width) * 100}% / ${(SCREEN.radius / SCREEN.height) * 100}%`,
};

export default function IPhoneFrame({
  videoSrc,
  imageSrc,
  title = "",
  className = "",
  sizes = "(max-width: 640px) 90vw, 420px",
  videoWidth = 480,
  eager = false,
}: IPhoneFrameProps) {
  const optimizedSrc = videoSrc
    ? optimizeCloudinaryVideo(videoSrc, {
        width: videoWidth,
        quality: "auto:eco",
        stripAudio: true,
      })
    : undefined;
  const poster = videoSrc
    ? cloudinaryVideoPoster(videoSrc, videoWidth)
    : undefined;

  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{ aspectRatio: `${FRAME_WIDTH} / ${FRAME_HEIGHT}` }}
    >
      {optimizedSrc ? (
        <OptimizedLoopVideo
          src={optimizedSrc}
          poster={poster}
          title={title}
          eager={eager}
          className="absolute bg-white object-contain"
          style={screenStyle}
        />
      ) : (
        <div className="absolute overflow-hidden bg-white" style={screenStyle}>
          {imageSrc && (
            <Image
              src={imageSrc}
              alt={title}
              fill
              sizes={sizes}
              className="object-cover object-top"
            />
          )}
        </div>
      )}
      <Image
        src={FRAME_SRC}
        alt=""
        fill
        sizes={sizes}
        className="pointer-events-none select-none object-contain"
      />
    </div>
  );
}
