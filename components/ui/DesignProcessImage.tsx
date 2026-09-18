import Image from "next/image";

export type DesignProcessHotspot = {
  href: `#${string}`;
  label: string;
  left: number;
  top: number;
  width: number;
  height: number;
};

type DesignProcessImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  hotspots: readonly DesignProcessHotspot[];
};

export const designProcessStepLinkClassName =
  "rounded-2xl transition-colors duration-200 hover:bg-accent-100/70 focus-visible:bg-accent-100/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-700 motion-reduce:transition-none";

export function DesignProcessImage({
  src,
  alt,
  width,
  height,
  sizes,
  hotspots,
}: DesignProcessImageProps) {
  return (
    <div className="relative hidden w-full lg:block">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className="h-auto w-full rounded-2xl"
      />
      {hotspots.map((hotspot) => (
        <a
          key={hotspot.href}
          href={hotspot.href}
          aria-label={hotspot.label}
          className="absolute rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-700"
          style={{
            left: `${hotspot.left}%`,
            top: `${hotspot.top}%`,
            width: `${hotspot.width}%`,
            height: `${hotspot.height}%`,
          }}
        />
      ))}
    </div>
  );
}
