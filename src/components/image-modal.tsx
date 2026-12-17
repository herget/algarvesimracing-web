"use client";

import { useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { bp } from "@/lib/utils";

interface ImageModalProps {
  images: { src: string; alt: string }[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function ImageModal({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNext,
  onPrev,
}: ImageModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const node = dialog.current;
    if (!isOpen || !node) return;
    const previous = document.body.style.overflow;
    node.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  if (!isOpen || !images[currentIndex]) return null;

  const currentImage = images[currentIndex];

  return (
    <dialog
      ref={dialog}
      aria-label="Photo viewer"
      onCancel={onClose}
      onKeyDown={event => {
        if (event.key === "ArrowRight") onNext();
        if (event.key === "ArrowLeft") onPrev();
      }}
      className="fixed inset-0 flex h-dvh w-screen max-h-none max-w-none items-center justify-center bg-black/95"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 rounded-full bg-black/80 p-2.5 text-white hover:bg-black/95 transition-colors"
        aria-label="Close"
      >
        <X size={24} />
      </button>

      {/* Navigation buttons */}
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-4 z-50 rounded-full bg-black/80 p-2.5 text-white hover:bg-black/95 transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-4 z-50 rounded-full bg-black/80 p-2.5 text-white hover:bg-black/95 transition-colors"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}

      {/* Image counter */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/80 px-4 py-2 text-sm text-white">
          {currentIndex + 1} / {images.length}
        </div>
      )}

      {/* Main image */}
      <div
        className="relative max-w-[90vw] max-h-[calc(100dvh-180px)] w-full h-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={bp(currentImage.src)}
          alt={currentImage.alt}
          width={1200}
          height={800}
          className="max-w-full max-h-full object-contain rounded-lg"
          priority
        />
      </div>

      {/* Image caption */}
      {currentImage.alt && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center w-fit max-w-[90vw] bg-black/80 rounded-lg px-3 py-1">
          <p className="text-white text-sm">{currentImage.alt}</p>
        </div>
      )}
    </dialog>
  );
}
