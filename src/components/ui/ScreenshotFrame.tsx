import Image from "next/image";
import { PhoneDevice } from "@/components/ui/PhoneDevice";

type ScreenshotFrameProps = {
  src: string;
  alt: string;
  caption?: string;
  /** Phone portrait vs wider dashboard-style frame */
  aspect?: "phone" | "wide";
  priority?: boolean;
  className?: string;
};

export function ScreenshotFrame({
  src,
  alt,
  caption,
  aspect = "phone",
  priority = false,
  className = "",
}: ScreenshotFrameProps) {
  return (
    <figure className={className}>
      {aspect === "wide" ? (
        <div className="overflow-hidden rounded-[1.5rem] border border-border bg-surface p-2 shadow-soft sm:rounded-[1.75rem] sm:p-2.5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem] bg-background sm:rounded-[1.35rem]">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(min-width: 1024px) 480px, 90vw"
              className="object-contain object-top"
              priority={priority}
            />
          </div>
        </div>
      ) : (
        <PhoneDevice src={src} alt={alt} priority={priority} />
      )}
      {caption && (
        <figcaption className="mt-3 text-center text-sm font-medium text-muted sm:text-left">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
