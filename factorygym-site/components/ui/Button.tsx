import Link from "next/link";
import { clsx } from "@/lib/clsx";

type Variant = "primary" | "secondary";

type BaseProps = {
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  onLight?: boolean;
  className?: string;
};

type AsLink = BaseProps & {
  href: string;
  external?: boolean;
  type?: never;
  onClick?: never;
};

type AsButton = BaseProps & {
  href?: undefined;
  type?: "button" | "submit";
  onClick?: () => void;
  external?: never;
};

export function Button(props: AsLink | AsButton) {
  const {
    children,
    variant = "primary",
    arrow = true,
    onLight = false,
    className,
  } = props;

  const classes = clsx(
    "btn",
    variant === "primary" ? "btn-primary" : "btn-secondary",
    onLight && "btn-on-light",
    className
  );

  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className="btn-arrow" aria-hidden="true">
          →
        </span>
      )}
    </>
  );

  if ("href" in props && props.href) {
    const isExternal =
      props.external ?? /^https?:\/\//.test(props.href);
    if (isExternal) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      className={classes}
    >
      {inner}
    </button>
  );
}
