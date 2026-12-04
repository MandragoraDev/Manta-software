import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./magnetic";

type Variant = "primary" | "secondary" | "ghost" | "dark" | "whatsapp" | "onAccent";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative isolate inline-flex select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-semibold tracking-[-0.01em] transition-[background-color,box-shadow,color,border-color] duration-300 ease-out-expo disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-canvas shadow-[0_0_0_1px_rgb(34_211_238/0.55),0_10px_40px_-12px_rgb(34_211_238/0.75),inset_0_1px_0_rgb(255_255_255/0.45)] hover:bg-accent-soft hover:shadow-[0_0_0_1px_rgb(103_232_249/0.8),0_16px_50px_-10px_rgb(34_211_238/0.9),inset_0_1px_0_rgb(255_255_255/0.5)]",
  secondary:
    "border border-line-strong bg-white/[0.04] text-fg backdrop-blur-md hover:border-white/25 hover:bg-white/[0.08]",
  ghost: "text-muted hover:text-fg",
  dark: "bg-canvas text-fg shadow-[0_10px_30px_-10px_rgb(11_15_25/0.8),inset_0_1px_0_rgb(255_255_255/0.08)] hover:bg-canvas-raised",
  onAccent:
    "border border-canvas/20 bg-white/25 text-canvas backdrop-blur-md hover:border-canvas/35 hover:bg-white/40",
  whatsapp:
    "bg-whatsapp text-[#03210f] shadow-[0_10px_36px_-12px_rgb(37_211_102/0.7),inset_0_1px_0_rgb(255_255_255/0.35)] hover:brightness-110",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.82rem]",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-[0.95rem]",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

/** Brillo interno que recorre el botón al hacer hover. */
function Shine() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/3 -translate-x-[140%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/55 to-transparent transition-transform duration-700 ease-out-expo group-hover/btn:translate-x-[360%]"
    />
  );
}

type CommonProps = {
  variant?: Variant;
  size?: Size;
  /** Muestra una flecha animada al final. */
  arrow?: boolean;
  /** Icono al inicio. */
  icon?: ReactNode;
  /** Efecto magnético (sigue al cursor). */
  magnetic?: boolean;
  /** Clases del contenedor magnético (ej. ancho completo en móvil). */
  wrapperClassName?: string;
  className?: string;
  children: ReactNode;
};

function Content({ arrow, icon, children, variant }: Pick<CommonProps, "arrow" | "icon" | "children" | "variant">) {
  return (
    <>
      {variant === "primary" || variant === "whatsapp" ? <Shine /> : null}
      {icon}
      <span>{children}</span>
      {arrow ? (
        <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5" />
      ) : null}
    </>
  );
}

type ButtonLinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children"> & {
    href: string;
    /** Abre en una nueva pestaña (enlaces externos). */
    external?: boolean;
  };

export function ButtonLink({
  href,
  external,
  variant = "primary",
  size = "md",
  arrow,
  icon,
  magnetic,
  wrapperClassName,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const classes = buttonClasses({ variant, size, className });
  const content = (
    <Content arrow={arrow} icon={icon} variant={variant}>
      {children}
    </Content>
  );

  const element =
    external || href.startsWith("http") || href.startsWith("mailto:") ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {content}
      </a>
    ) : (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );

  return magnetic ? <Magnetic className={wrapperClassName}>{element}</Magnetic> : element;
}

type ButtonProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">;

export function Button({
  variant = "primary",
  size = "md",
  arrow,
  icon,
  magnetic,
  wrapperClassName,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  const element = (
    <button type={type} className={buttonClasses({ variant, size, className })} {...rest}>
      <Content arrow={arrow} icon={icon} variant={variant}>
        {children}
      </Content>
    </button>
  );
  return magnetic ? <Magnetic className={wrapperClassName}>{element}</Magnetic> : element;
}
