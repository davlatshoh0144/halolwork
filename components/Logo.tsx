import Image from "next/image";

type LogoProps = {
  variant: "icon" | "full";
  className?: string;
  priority?: boolean;
};

const config = {
  icon: {
    src: "/logo/logo-icon.jpg",
    alt: "HalolWork logo icon",
    width: 64,
    height: 64,
    className:
      "h-9 w-9 rounded-full border border-cyan-300/25 object-cover sm:h-10 sm:w-10",
  },
  full: {
    src: "/logo/logo-full.jpg",
    alt: "HalolWork full logo",
    width: 280,
    height: 120,
    className:
      "h-auto w-[180px] rounded-xl border border-cyan-300/20 bg-white p-1 sm:w-[220px] lg:w-[260px]",
  },
} as const;

export default function Logo({ variant, className = "", priority = false }: LogoProps) {
  const selected = config[variant];

  return (
    <Image
      src={selected.src}
      alt={selected.alt}
      width={selected.width}
      height={selected.height}
      priority={priority}
      className={`${selected.className} ${className}`.trim()}
    />
  );
}
