"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { EASE_OUT, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  amount?: number;
};

/** Aparece con fade + desplazamiento al entrar en pantalla (una sola vez). */
export function Reveal({ delay = 0, y = 24, amount = 0.2, children, ...rest }: RevealProps) {
  return (
    <motion.div
      data-reveal=""
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = HTMLMotionProps<"div"> & { stagger?: number; delay?: number };

/** Contenedor que revela a sus hijos `<RevealItem>` de forma escalonada. */
export function RevealGroup({ stagger = 0.08, delay = 0, children, ...rest }: StaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer(stagger, delay)}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, ...rest }: HTMLMotionProps<"div">) {
  return (
    <motion.div data-reveal="" variants={fadeUp} {...rest}>
      {children}
    </motion.div>
  );
}
