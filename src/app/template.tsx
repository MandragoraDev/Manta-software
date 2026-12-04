"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE_OUT } from "@/lib/motion";

/**
 * Transición de página: el contenido entra con un fade + desplazamiento al
 * navegar. En la primera carga no se anima (el HTML prerenderizado se muestra
 * de inmediato, sin penalizar LCP).
 */
const navigation = { started: false };

export default function Template({ children }: { children: React.ReactNode }) {
  const [shouldAnimate] = useState(() => navigation.started);

  useEffect(() => {
    navigation.started = true;
  }, []);

  return (
    <motion.div
      initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
