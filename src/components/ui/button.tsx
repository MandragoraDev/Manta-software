import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./magnetic";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium tracking-[-0.005em] transition-[background-color,color,border-color,opacity] duration-300 ease-out-expo disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  /** Hueso sobre grafito: el único elemento con peso visual de la página. */
  primary: "bg-fg text-canvas hover:bg-white",
  secondary: "border border-line-strong text-fg hover:border-white/25 hover:bg-white/[0.04]",
  ghost: "text-muted hover:text-fg",
  /** Igual que secondary, con el icono de WhatsApp en su verde apagado. */
  whatsapp: "border border-line-strong text-fg hover:border-white/25 hover:bg-white/[0.04] [&>svg]:text-whatsapp",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.82rem]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.92rem]",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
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

function Content({ arrow, icon, children }: Pick<CommonProps, "arrow" | "icon" | "children">) {
  return (
    <>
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
    <Content arrow={arrow} icon={icon}>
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
      <Content arrow={arrow} icon={icon}>
        {children}
      </Content>
    </button>
  );
  return magnetic ? <Magnetic className={wrapperClassName}>{element}</Magnetic> : element;
}
