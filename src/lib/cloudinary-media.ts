const CLOUDINARY_VIDEO =
  /^https:\/\/res\.cloudinary\.com\/([^/]+)\/video\/upload\/(.+)$/i;

export type CloudinaryVideoQuality = "auto" | "auto:eco";

export type CloudinaryVideoOptions = {
  width: number;
  quality?: CloudinaryVideoQuality;
  stripAudio?: boolean;
};

const stripFragment = (url: string) => url.replace(/#.*$/, "");

const versionAndPublicId = (path: string) => {
  const match = path.match(/(v\d+\/.+)$/i);
  return match ? match[1] : path;
};

const withExtension = (path: string, extension: string) =>
  path.replace(/\.[a-z0-9]+$/i, `.${extension}`);

const cloudinaryVideoUrl = (
  url: string,
  transform: string,
  extension?: string,
) => {
  const match = stripFragment(url).match(CLOUDINARY_VIDEO);
  if (!match) return extension ? withExtension(url, extension) : url;

  const [, cloud, rest] = match;
  const id = extension
    ? withExtension(versionAndPublicId(rest), extension)
    : versionAndPublicId(rest);

  return `https://res.cloudinary.com/${cloud}/video/upload/${transform}/${id}`;
};

export const isCloudinaryVideo = (url: string) =>
  CLOUDINARY_VIDEO.test(stripFragment(url));

export const optimizeCloudinaryVideo = (
  url: string,
  { width, quality = "auto:eco", stripAudio = true }: CloudinaryVideoOptions,
) => {
  const parts = [
    "f_auto",
    `q_${quality}`,
    "c_limit",
    `w_${Math.round(width)}`,
  ];
  if (stripAudio) parts.push("ac_none");
  return cloudinaryVideoUrl(url, parts.join(","));
};

export const cloudinaryVideoPoster = (url: string, width: number) =>
  cloudinaryVideoUrl(
    url,
    `so_0,f_jpg,q_auto,c_limit,w_${Math.round(width)}`,
    "jpg",
  );
