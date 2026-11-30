"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import ImageLightbox from "./ImageLightbox";
import PhoneFrame from "@/components/ui/PhoneFrame";
import type { ProjectImage } from "@/types/project";

export default function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`Open screenshot: ${img.caption ?? img.alt}`}
              className="group block w-full text-left"
            >
              <div className="card relative overflow-hidden !rounded-[1.5rem] p-3 transition-colors group-hover:border-border-strong sm:p-4">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-70"
                  style={{
                    background:
                      "radial-gradient(90% 60% at 50% 0%, rgba(139,92,246,0.22), transparent 70%)",
                  }}
                />
                <PhoneFrame
                  image={img}
                  sizes="(min-width: 1024px) 260px, (min-width: 768px) 30vw, 45vw"
                  className="relative transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-background/80 text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 size={14} aria-hidden="true" />
                </span>
              </div>
              {img.caption && <p className="mt-3 px-1 text-sm text-muted">{img.caption}</p>}
            </button>
          </li>
        ))}
      </ul>

      <ImageLightbox
        images={images}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </>
  );
}
