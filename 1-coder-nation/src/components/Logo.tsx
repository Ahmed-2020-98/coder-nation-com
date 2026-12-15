import { cn } from "@/lib/cn";

type LogoVariant = "compact" | "primary";
type LogoTone = "dark" | "light";

const LOGO_ASSETS: Record<LogoVariant, { width: number; height: number; defaultHeight: string }> = {
  compact: { width: 1060, height: 712, defaultHeight: "h-10" },
  primary: { width: 1142, height: 712, defaultHeight: "h-14" },
};

/** Official Nation Coder (ناشن كودر — برمجة وتصميم) brand logo lockup. */
export function Logo({
  variant = "compact",
  tone = "dark",
  className,
}: {
  variant?: LogoVariant;
  tone?: LogoTone;
  className?: string;
}) {
  const { width, height, defaultHeight } = LOGO_ASSETS[variant];
  const src = `/brand/logo-${variant}-${tone}-bg.png`;

  return (
    <span className={cn("inline-flex shrink-0 items-center", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="ناشن كودر — برمجة وتصميم"
        width={width}
        height={height}
        decoding="async"
        className={cn(defaultHeight, "w-auto object-contain select-none")}
      />
    </span>
  );
}
