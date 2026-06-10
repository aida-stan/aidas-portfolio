import Image from "next/image";

export function TitleUnderline({ className }: { className?: string }) {
  return (
    <Image
      src="/images/title-underline.svg"
      alt=""
      width={399}
      height={14}
      aria-hidden
      className={className}
    />
  );
}
