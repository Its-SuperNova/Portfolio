import Image from "next/image";
import {
  cloudinaryVideoPoster,
  optimizeCloudinaryVideo,
} from "@/lib/cloudinary-media";
import OptimizedLoopVideo from "./OptimizedLoopVideo";

interface VideoBannerProps {
  src: string;
  title: string;
  logo?: string;
  logoSizes: string;
  videoClassName?: string;
  eager?: boolean;
}

export default function VideoBanner({
  src,
  title,
  logo,
  logoSizes,
  videoClassName = "",
  eager = false,
}: VideoBannerProps) {
  const delivery = optimizeCloudinaryVideo(src, {
    width: eager ? 1280 : 720,
    quality: eager ? "auto" : "auto:eco",
    stripAudio: true,
  });
  const poster = cloudinaryVideoPoster(src, eager ? 1280 : 720);

  return (
    <>
      <OptimizedLoopVideo
        src={delivery}
        poster={poster}
        title={title}
        eager={eager}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${videoClassName}`}
      />
      {logo && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35">
          <Image
            src={logo}
            alt={`${title} logo`}
            width={1200}
            height={400}
            sizes={logoSizes}
            className="h-auto max-h-[60%] w-[60%] object-contain"
          />
        </div>
      )}
    </>
  );
}
