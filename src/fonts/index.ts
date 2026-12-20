import localFont from "next/font/local";

export const dmSans = localFont({
  src: "./dm-sans-latin.woff2",
  weight: "300 700",
  display: "swap",
});

export const kaushanScript = localFont({
  src: "./kaushan-script-latin.woff2",
  weight: "400",
  display: "swap",
});

export const pixelifySans = localFont({
  src: "./pixelify-sans-latin-700.woff2",
  weight: "700",
  display: "swap",
});

export const interTight = localFont({
  src: "./inter-tight-latin-400.woff2",
  weight: "400",
  display: "swap",
});

export const caveat = localFont({
  src: "./caveat-latin-500.woff2",
  weight: "500",
  display: "swap",
});

export const corinthia = localFont({
  src: [
    { path: "./corinthia-latin-400.woff2", weight: "400" },
    { path: "./corinthia-latin-700.woff2", weight: "700" },
  ],
  display: "swap",
});
