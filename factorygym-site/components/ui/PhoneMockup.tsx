import { clsx } from "@/lib/clsx";
import { Picture } from "./Picture";

// Telefoonmockup rond een app-schermafbeelding.
export function PhoneMockup({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={clsx(
        "relative mx-auto w-full max-w-[300px] rounded-[2.4rem] border border-steel-700 bg-steel-900 p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]",
        className
      )}
    >
      {/* speaker-notch */}
      <div className="absolute left-1/2 top-3 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-steel-700" />
      <div className="overflow-hidden rounded-[1.8rem] bg-ink">
        <Picture
          src={src}
          alt={alt}
          width={600}
          height={1300}
          sizes="300px"
          priority={priority}
        />
      </div>
    </div>
  );
}
