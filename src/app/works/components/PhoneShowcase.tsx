"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { MaximizeIcon } from "@solar-icons/react/bold/maximize";
import { MinimizeIcon } from "@solar-icons/react/bold/minimize";
import IPhoneFrame from "./IPhoneFrame";

interface PhoneShowcaseProps {
  title: string;
  videoSrc?: string;
  background?: string;
}

const blurButton =
  "flex h-11 w-11 items-center justify-center rounded-full text-white ring-1 backdrop-blur-md transition-[background-color,opacity] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

export default function PhoneShowcase({
  title,
  videoSrc,
  background,
}: PhoneShowcaseProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const reduceMotion = useReducedMotion();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!isOpen) return;

    const openButton = openButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      openButton?.focus();
    };
  }, [isOpen, lenis]);

  return (
    <>
      <div className="group relative flex aspect-square items-center justify-center overflow-hidden bg-white">
        {background && (
          <Image
            src={background}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 480px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:!transform-none"
          />
        )}
        <IPhoneFrame
          videoSrc={videoSrc}
          title={title}
          videoWidth={540}
          className="h-[87%] transition-transform duration-700 ease-out group-hover:scale-[0.94] motion-reduce:!transform-none"
        />
        <button
          ref={openButtonRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`View ${title} full screen`}
          className={`absolute right-4 top-4 bg-black/30 ring-white/30 hover:bg-black/45 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100 ${blurButton}`}
        >
          <MaximizeIcon size={20} color="#fff" />
        </button>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setIsOpen(false)}
              >
                <motion.div
                  className="flex h-[88vh] items-center justify-center"
                  initial={reduceMotion ? false : { scale: 0.9, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { scale: 0.9, y: 20 }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <IPhoneFrame
                    videoSrc={videoSrc}
                    title={title}
                    sizes="(max-width: 640px) 90vw, 640px"
                    videoWidth={720}
                    eager
                    className="h-full max-w-[90vw]"
                  />
                </motion.div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Exit full screen"
                  className={`absolute right-6 top-6 bg-white/15 ring-white/30 hover:bg-white/25 ${blurButton}`}
                >
                  <MinimizeIcon size={20} color="#fff" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
