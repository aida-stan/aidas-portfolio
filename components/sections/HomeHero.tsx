import Image from "next/image";
import { HeroPortraitSketch } from "@/components/sections/HeroPortraitSketch";
import { Button } from "@/components/ui/Button";
import { WiggleEmoji } from "@/components/ui/WiggleEmoji";
import { ArrowDown } from "@/components/ui/icons/ArrowDown";
import { ArrowRight } from "@/components/ui/icons/ArrowRight";
import { TitleUnderline } from "@/components/ui/icons/TitleUnderline";

export function HomeHero() {
  return (
    <section id="top" className="bg-gray-50 pb-12 lg:py-16">
      <div className="relative h-70 w-full lg:hidden">
        <Image
          src="/images/aida-profile.jpg"
          alt="Aida smiling outdoors"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="mx-auto mt-8 w-full max-w-xl px-5 lg:mt-0 lg:max-w-6xl lg:px-10">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-10">
          <div className="relative hidden aspect-square w-full max-w-md shrink-0 overflow-visible lg:block lg:flex-2">
            <div className="absolute inset-0 overflow-hidden rounded-full">
              <Image
                src="/images/aida-profile.jpg"
                alt="Aida smiling outdoors"
                fill
                priority
                sizes="453px"
                draggable={false}
                className="object-cover"
              />
            </div>
            <HeroPortraitSketch />
          </div>

          <div className="flex w-full flex-1 flex-col gap-4 lg:max-w-xl lg:gap-9">
            <div>
              <h1 className="text-3xl font-bold text-gray-1000 lg:text-4xl">
                Outcome Driven Design
              </h1>
              <TitleUnderline
                delay
                className="mt-1 hidden h-2.5 w-full max-w-sm lg:block"
              />
            </div>

            <div className="flex flex-col gap-2 text-lg text-gray-800 lg:text-xl">
              <p>
                Hey, I&apos;m Aida - a Product Designer with engineering roots{" "}
                <WiggleEmoji>🌱</WiggleEmoji>
              </p>
              <p>
                I combine research, logic, and visual craft to design digital
                experiences that are clear for users, aligned across teams, and
                valuable for the business.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 lg:flex-row lg:gap-4">
              <Button
                variant="secondary"
                href="#about"
                icon={<ArrowRight className="size-4" />}
                className="order-1 lg:order-2"
              >
                About me
              </Button>
              <Button
                variant="primary"
                href="#work"
                icon={<ArrowDown className="size-4" />}
                className="order-2 lg:order-1"
              >
                See my work
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
