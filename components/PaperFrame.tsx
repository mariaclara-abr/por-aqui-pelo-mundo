import Image from "next/image";
import type { ReactNode } from "react";

export default function PaperFrame({
  children,
  className = "",
  portrait = false,
  flip = false,
}: {
  children: ReactNode;
  className?: string;
  portrait?: boolean;
  /** Espelha apenas a moldura; a fotografia mantém sua orientação. */
  flip?: boolean;
}) {
  return (
    <div
      className={`relative isolate ${portrait ? "aspect-[4/5]" : "aspect-[3/2]"} ${className}`}
    >
      {/* A foto fica sob a abertura transparente, sem distorcer o papel. */}
      <div
        className={`absolute bg-branco ${
          portrait
            ? "inset-x-[18%] bottom-[16.5%] top-[17.2%]"
            : "inset-x-[10.7%] bottom-[18.7%] top-[19.3%]"
        }`}
      >
        {children}
      </div>
      <Image
        src={`/autora/moldura-papel-${portrait ? "retrato" : "horizontal"}.webp`}
        alt=""
        aria-hidden="true"
        fill
        sizes={
          portrait
            ? "(min-width: 640px) 320px, 240px"
            : "(min-width: 1152px) 1072px, 100vw"
        }
        className={`pointer-events-none select-none object-fill ${flip ? "-scale-x-100" : ""}`}
      />
    </div>
  );
}
