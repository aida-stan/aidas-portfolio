import Image from "next/image";
import { cn } from "@/lib/utils";

type PacmanProps = {
  className?: string;
  chomping?: boolean;
};

const OPENED_SRC = "/images/catalina-geru/separator/pacman-mouth-opened.png";
const CLOSED_SRC = "/images/catalina-geru/separator/pacman-mouth-closed.png";

export function Pacman({ className, chomping = false }: PacmanProps) {
  return (
    <span className={cn("relative block size-8", className)}>
      <Image
        src={OPENED_SRC}
        alt=""
        width={32}
        height={32}
        priority
        draggable={false}
        className={cn("absolute inset-0 size-8 max-w-none", chomping && "invisible")}
      />
      <Image
        src={CLOSED_SRC}
        alt=""
        width={32}
        height={32}
        priority
        draggable={false}
        className={cn("absolute inset-0 size-8 max-w-none", !chomping && "invisible")}
      />
    </span>
  );
}
