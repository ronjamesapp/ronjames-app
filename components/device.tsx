import Image from "next/image";

export function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mx-auto aspect-[390/844] w-full max-w-[270px] overflow-hidden rounded-[2.4rem] border-[7px] border-[#1b1b1d] bg-[#1b1b1d]">
      <Image
        src={src}
        alt={alt}
        width={640}
        height={1385}
        sizes="270px"
        className="h-full w-full rounded-[1.9rem] object-cover object-top"
      />
    </div>
  );
}

export function Desktop({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink/15 bg-[#1b1b1d] p-1.5 sm:rounded-2xl sm:p-2.5">
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={1000}
        sizes="(min-width: 1280px) 1184px, 100vw"
        className="w-full rounded-lg"
      />
    </div>
  );
}
