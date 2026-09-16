import Image from "next/image";
import { CheckCircle } from "@/components/ui/icons/CheckCircle";

export function ContactSuccess() {
  return (
    <div
      className="overflow-hidden rounded-2xl bg-white shadow-case-study-card"
      role="status"
    >
      <div className="relative aspect-9/5 w-full lg:aspect-auto lg:h-100">
        <Image
          src="/images/contact/success-illustration.png"
          alt=""
          fill
          sizes="(max-width: 1023px) 100vw, 768px"
          quality={100}
          className="object-cover"
          priority
        />
      </div>

      <div className="flex flex-col gap-5 px-5 pt-6 pb-8 lg:px-12 lg:pt-8 lg:pb-14">
        <div className="flex items-center gap-3">
          <CheckCircle className="size-10 shrink-0" />
          <h2 className="text-[28px] font-bold text-gray-1000 lg:text-4xl">Woo hoo!</h2>
        </div>
        <p className="text-lg font-medium text-gray-600 lg:text-2xl">
          Thank you for your message! I&apos;ll get in touch asap.
        </p>
      </div>
    </div>
  );
}
