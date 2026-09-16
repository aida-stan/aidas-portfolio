"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { useLightbox } from "@/components/ui/ImageLightboxGallery";

export type BentoTileProps = {
  lightboxIndex?: number;
  src: string;
  fullSrc?: string;
  alt: string;
  width: number;
  height: number;
  fullWidth?: number;
  fullHeight?: number;
  className?: string;
  sizes?: string;
  imageClassName?: string;
};

function ProgrammaticBentoTile({
  lightboxIndex,
  src,
  alt,
  width,
  height,
  className,
  sizes,
  imageClassName,
}: Required<Pick<BentoTileProps, "lightboxIndex" | "src" | "alt" | "width" | "height">> &
  Pick<BentoTileProps, "className" | "sizes" | "imageClassName">) {
  const openLightbox = useLightbox();

  return (
    <button
      type="button"
      onClick={() => openLightbox(lightboxIndex)}
      className={cn(
        "block w-full cursor-zoom-in overflow-hidden rounded-2xl transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-1000",
        className,
      )}
      aria-label={`View ${alt}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes ?? "(max-width: 1023px) 100vw, 33vw"}
        className={cn("h-auto w-full", imageClassName)}
      />
    </button>
  );
}

export function BentoTile({
  lightboxIndex,
  src,
  fullSrc,
  alt,
  width,
  height,
  fullWidth,
  fullHeight,
  className,
  sizes = "(max-width: 1023px) 100vw, 33vw",
  imageClassName,
}: BentoTileProps) {
  if (lightboxIndex !== undefined) {
    return (
      <ProgrammaticBentoTile
        lightboxIndex={lightboxIndex}
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        sizes={sizes}
        imageClassName={imageClassName}
      />
    );
  }

  return (
    <a
      href={fullSrc}
      data-pswp-width={fullWidth}
      data-pswp-height={fullHeight}
      className={cn(
        "block w-full cursor-zoom-in overflow-hidden rounded-2xl transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-1000",
        className,
      )}
      aria-label={`View ${alt}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className={cn("h-auto w-full", imageClassName)}
      />
    </a>
  );
}
