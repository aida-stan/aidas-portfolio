"use client";

import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import PhotoSwipeLightbox from "photoswipe/lightbox";
import type PhotoSwipe from "photoswipe";
import type { PhotoSwipeOptions } from "photoswipe";
import "photoswipe/style.css";

export type LightboxImage = {
  fullSrc: string;
  fullWidth: number;
  fullHeight: number;
  alt: string;
};

const LightboxContext = createContext<((index: number) => void) | null>(null);

export function useLightbox() {
  const open = useContext(LightboxContext);
  if (!open) {
    throw new Error("useLightbox must be used within ImageLightboxGallery");
  }
  return open;
}

type ImageLightboxGalleryProps =
  | {
      galleryId: string;
      items?: never;
      children: ReactNode;
    }
  | {
      galleryId?: never;
      items: LightboxImage[];
      children: ReactNode;
    };

function closeOnBackdropTap(this: PhotoSwipe, _point: unknown, event: PointerEvent) {
  if (event.target instanceof Element && event.target.classList.contains("pswp__img")) {
    this.element?.classList.toggle("pswp--ui-visible");
    return;
  }
  this.close();
}

const sharedLightboxOptions: PhotoSwipeOptions = {
  pswpModule: () => import("photoswipe"),
  bgClickAction: "close",
  tapAction: closeOnBackdropTap,
};

export function ImageLightboxGallery(props: ImageLightboxGalleryProps) {
  const openRef = useRef<(index: number) => void>(() => {});

  useEffect(() => {
    if ("galleryId" in props) {
      const lightbox = new PhotoSwipeLightbox({
        ...sharedLightboxOptions,
        gallery: `#${props.galleryId}`,
        children: "a[data-pswp-width]",
      });

      lightbox.init();

      return () => {
        lightbox.destroy();
      };
    }

    const { items } = props;
    const lightbox = new PhotoSwipeLightbox({
      ...sharedLightboxOptions,
      dataSource: items.map((item) => ({
        src: item.fullSrc,
        width: item.fullWidth,
        height: item.fullHeight,
        alt: item.alt,
      })),
    });

    lightbox.init();
    openRef.current = (index: number) => {
      lightbox.loadAndOpen(index);
    };

    return () => {
      lightbox.destroy();
    };
  }, [props]);

  if ("galleryId" in props) {
    return <div id={props.galleryId}>{props.children}</div>;
  }

  return (
    <LightboxContext.Provider value={(index) => openRef.current(index)}>
      {props.children}
    </LightboxContext.Provider>
  );
}
