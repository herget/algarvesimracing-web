"use client";

import { useState } from "react";
import Image from "next/image";
import { Grid2X2 } from "lucide-react";
import { bp } from "@/lib/utils";
import { ImageModal } from "./image-modal";

const photos = [
  { src: "/assets/12-1024x768-1.jpg", alt: "Driver practising in the blue triple-screen simulator" },
  { src: "/assets/13-1024x714-1.jpg", alt: "View of the track from the steering wheel" },
  { src: "/assets/11-1536x1152-1.jpg", alt: "Simulator 1 with three wraparound screens" },
  { src: "/assets/17-768x512-1.jpg", alt: "Green cockpit and racing seat" },
  { src: "/assets/15.jpg", alt: "Simulator in the green room" },
  { src: "/assets/008-900x900-1.jpg", alt: "Driver at the wheel" },
];

export function StudioPhotos() {
  const [index, setIndex] = useState(-1);
  return (
    <>
      <div className="studio">
        {photos.slice(0, 3).map((photo, i) => (
          <button key={photo.src} onClick={() => setIndex(i)} aria-label={photo.alt}>
            <Image src={bp(photo.src)} alt={photo.alt} fill priority={i === 0} />
          </button>
        ))}
        <button className="all-photos" onClick={() => setIndex(0)}>
          <Grid2X2 size={16}/> All {photos.length} photos
        </button>
      </div>
      <ImageModal images={photos} currentIndex={index} isOpen={index >= 0}
        onClose={() => setIndex(-1)}
        onNext={() => setIndex((index + 1) % photos.length)}
        onPrev={() => setIndex((index + photos.length - 1) % photos.length)} />
    </>
  );
}
