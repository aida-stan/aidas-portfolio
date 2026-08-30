import Image from "next/image";

type TestimonialProps = {
  name: string;
  title: string;
  avatarSrc: string;
  quote: React.ReactNode;
};

export function Testimonial({ name, title, avatarSrc, quote }: TestimonialProps) {
  return (
    <article className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-4">
      <div className="flex items-center gap-2.5 lg:shrink-0">
        <Image
          src={avatarSrc}
          alt={`${name}, ${title}`}
          width={64}
          height={64}
          className="size-16 shrink-0 rounded-full object-cover"
        />

        <div className="flex flex-col gap-1 text-gray-200 lg:hidden">
          <p className="text-base font-light">{name}</p>
          <p className="text-xl font-bold">{title}</p>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 gap-5">
        <div aria-hidden className="w-px shrink-0 self-stretch bg-gray-300" />

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="text-lg text-gray-50">{quote}</div>

          <p className="hidden text-lg font-black text-gray-200 lg:block">
            {name} - {title}
          </p>
        </div>
      </div>
    </article>
  );
}
