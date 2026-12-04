import { site } from "@/content/site";
import { clsx } from "@/lib/clsx";

// Het gele Factory Gym-logo (blijft geel — het merk).
export function Logo({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={site.logo}
      alt="Factory Gym"
      width={2560}
      height={658}
      className={clsx("w-auto", className)}
    />
  );
}
