import Image from "next/image";

function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="font-bold text-accent-600">{children}</span>;
}

export function About() {
  return (
    <section id="about" className="section-noise relative bg-gray-1000 py-12 lg:py-25">
      <div className="relative z-10 mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10">
        <div className="flex flex-col gap-6 lg:gap-8">
          <h2 className="text-center text-4xl font-bold text-gray-50">About</h2>

          <div className="flex flex-col items-center gap-[30px] lg:flex-row lg:items-center lg:gap-10">
            <div className="text-lg text-gray-50">
              <p className="mb-[18px]">
                I&apos;m a <Highlight>people enthusiast</Highlight> at heart, and I genuinely love{" "}
                <Highlight>solving problems</Highlight>.
              </p>
              <p className="mb-[18px]">
                I love the challenge of understanding how people think, knitting it with systems
                thinking, and shaping ideas into experiences that support both users and business
                goals. I care about <Highlight>outcomes</Highlight>: clearer journeys, stronger
                engagement, better conversions, and products that make sense in the real world.
              </p>
              <p className="mb-[18px]">
                I&apos;m organized, calm under pressure, and comfortable turning unclear requirements
                into structured, actionable designs.
              </p>
              <p>
                Outside of design, you&apos;ll find me <Highlight>hiking</Highlight> mountain trails,
                reconnecting with <Highlight>friends &amp; family</Highlight>, or jumping around with
                my two wildly enthusiastic <Highlight>huskies</Highlight>.
              </p>
            </div>

            <Image
              src="/images/about/about-image.png"
              alt="Illustrated stickers of hobbies and interests arranged in a circle"
              width={680}
              height={644}
              className="h-auto w-full max-w-[340px] shrink-0"
              sizes="(max-width: 1023px) 340px, 340px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
