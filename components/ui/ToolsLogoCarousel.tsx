"use client";

import Image from "next/image";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

type ToolLogo = {
  name: string;
  src: string;
};

const tools: ToolLogo[] = [
  { name: "Figma", src: "/images/tool-figma.png" },
  { name: "Notion", src: "/images/tool-notion.png" },
  { name: "Canva", src: "/images/tool-canva.png" },
  { name: "Adobe Illustrator", src: "/images/tool-illustrator.png" },
  { name: "Miro", src: "/images/tool-miro.png" },
  { name: "Framer", src: "/images/tool-framer.png" },
  { name: "Webflow", src: "/images/tool-webflow.png" },
  { name: "ChatGPT", src: "/images/tool-chatgpt.png" },
  { name: "Google Gemini", src: "/images/tool-gemini.png" },
  { name: "Tailwind CSS", src: "/images/tool-tailwind.png" },
  { name: "Trello", src: "/images/tool-trello.png" },
  { name: "Airtable", src: "/images/tool-airtable.png" },
];

const carouselTools = [...tools, ...tools];

export function ToolsLogoCarousel() {
  return (
    <Swiper
      className="tools-logo-carousel px-5 lg:px-10"
      modules={[Autoplay, FreeMode]}
      slidesPerView="auto"
      spaceBetween={40}
      loop
      speed={6000}
      allowTouchMove
      grabCursor
      freeMode={{
        enabled: true,
        momentum: true,
      }}
      autoplay={{
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
    >
      {carouselTools.map((tool, index) => (
        <SwiperSlide
          key={`${tool.name}-${index}`}
          className="w-20!"
          aria-label={tool.name}
        >
          <div className="tool-logo-box flex size-20 items-center justify-center rounded-2xl">
            <Image
              src={tool.src}
              alt={tool.name}
              width={48}
              height={48}
              className="size-12 object-contain"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
