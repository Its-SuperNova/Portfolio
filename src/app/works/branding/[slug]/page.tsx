"use client";
import React from "react";
import { brandingProjects } from "../../data/branding";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { Inter_Tight } from "next/font/google";
import { IoArrowBack } from "react-icons/io5";
import { useRouter } from "next/navigation";
import Image from "next/image";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400"],
});

interface BrandingPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const BrandingPage = ({ params }: BrandingPageProps) => {
  const router = useRouter();
  const resolvedParams = React.use(params);
  const project = brandingProjects.find((p) => p.url === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <div className="mx-auto pt-16 md:pt-28">
        {/* Back Button */}
        <div className="max-w-[1200px] md:mx-auto mx-[20px]">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors mb-8"
          >
            <IoArrowBack />
            Back to Works
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center flex flex-col gap-[32px] max-w-[1200px] md:mx-auto mx-[20px]">
            <h1
              className={`text-4xl md:text-6xl leading-[1.2] font-bold text-black text-left max-w-[800px] ${interTight.className}`}
            >
              {project.title}
            </h1>
            <div className="flex flex-wrap justify-start gap-2">
              {project.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-block px-4 py-2 text-sm font-medium bg-gray-100 text-gray-800 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Brand slides, full width and in order */}
          <div className="mt-16 flex flex-col">
            {project.slideImages.map((slideImage, index) => (
              <Image
                key={slideImage}
                src={slideImage}
                alt={`${project.title} - Slide ${index + 1}`}
                width={1920}
                height={1080}
                sizes="100vw"
                className="block w-full h-auto"
                priority={index < 2}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BrandingPage;
