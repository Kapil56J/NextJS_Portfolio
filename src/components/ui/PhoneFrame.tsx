import Image from "next/image";
import type { ProjectImage } from "@/types/project";

/** Thin device bezel around a real app screenshot. */
export default function PhoneFrame({
  image,
  sizes,
  priority = false,
  className = "",
  imageClassName = "",
}: {
  image: ProjectImage;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#05070f] p-1.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] ${className}`}
    >
      <div className="overflow-hidden rounded-[1.35rem]">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          priority={priority}
          className={`h-auto w-full ${imageClassName}`}
        />
      </div>
    </div>
  );
}
