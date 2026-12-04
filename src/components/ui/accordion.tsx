"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

type AccordionItem = { question: string; answer: string };

/** Acordeón accesible (un elemento abierto a la vez). */
export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className={cn("divide-y divide-line rounded-3xl border border-line bg-surface/40", className)}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div key={index}>
            <h3 className="font-sans tracking-normal">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="group flex w-full items-center justify-between gap-6 px-6 py-6 text-left sm:px-8"
              >
                <span
                  className={cn(
                    "text-base font-semibold transition-colors duration-300 sm:text-lg",
                    isOpen ? "text-fg" : "text-fg/80 group-hover:text-fg",
                  )}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border transition-[border-color,background-color] duration-300",
                    isOpen ? "border-accent/50 bg-accent/10 text-accent" : "border-line-strong text-muted",
                  )}
                >
                  <Plus
                    className={cn("size-4 transition-transform duration-500 ease-out-expo", isOpen && "rotate-45")}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl px-6 pb-7 leading-relaxed text-muted sm:px-8">{item.answer}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
