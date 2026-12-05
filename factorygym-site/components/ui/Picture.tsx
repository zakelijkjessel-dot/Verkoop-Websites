import { clsx } from "@/lib/clsx";

const DEFAULT_WIDTHS = [640, 1280, 1920];
const IMG_EXT = /\.(webp|png|jpe?g|avif|gif|svg)$/i;

type PictureProps = {
  /**
   * Basispad zonder maat/extensie (bv. /images/vloer/vloer-01) voor responsieve
   * AVIF+WebP, OF een volledig pad met extensie (bv. /images/app/app-store.png)
   * voor een los bestand.
   */
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  priority?: boolean;
  widths?: number[];
  /** Consistente foto-look (contrast/koeler/vignet). Default: aan voor foto's, uit voor losse bestanden. */
  grade?: boolean;
  /** Natuurlijke hoogte behouden (voor masonry) i.p.v. de container vullen. */
  natural?: boolean;
  className?: string;
  imgClassName?: string;
};

export function Picture({
  src,
  alt,
  width,
  height,
  sizes = "100vw",
  priority = false,
  widths = DEFAULT_WIDTHS,
  grade,
  natural = false,
  className,
  imgClassName,
}: PictureProps) {
  const isPlain = IMG_EXT.test(src);
  const graded = grade ?? !isPlain;
  const loading: "eager" | "lazy" = priority ? "eager" : "lazy";

  const img = {
    width,
    height,
    alt,
    loading,
    decoding: "async" as const,
    className: clsx("block h-full w-full object-cover", imgClassName),
  };

  const inner = isPlain ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} sizes={sizes} {...img} />
  ) : (
    <picture>
      <source
        type="image/avif"
        srcSet={widths.map((w) => `${src}-${w}.avif ${w}w`).join(", ")}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={widths.map((w) => `${src}-${w}.webp ${w}w`).join(", ")}
        sizes={sizes}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${src}-1280.webp`} sizes={sizes} {...img} />
    </picture>
  );

  return (
    <span className={clsx(natural ? "pic-nat" : "pic", graded && "pic--grade", className)}>
      {inner}
    </span>
  );
}
