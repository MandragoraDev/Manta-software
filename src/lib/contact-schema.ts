import { z } from "zod";

/** Schema compartido entre el formulario (cliente) y la Route Handler (servidor). */

export const serviceOptions = ["starter", "growth", "scale", "custom"] as const;
export const budgetOptions = ["lt1k", "b1to3", "b3to8", "gt8", "unsure"] as const;

export type ServiceOption = (typeof serviceOptions)[number];
export type BudgetOption = (typeof budgetOptions)[number];

/**
 * Los mensajes de error son claves del diccionario
 * (`contactPage.form.errors`) para poder traducirlos en la UI.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(2, { error: "nameMin" }).max(80, { error: "nameMax" }),
  email: z.email({ error: "emailInvalid" }),
  company: z.string().trim().max(100, { error: "companyMax" }).optional(),
  service: z.enum(serviceOptions, { error: "serviceRequired" }),
  budget: z.enum(budgetOptions, { error: "budgetRequired" }),
  message: z.string().trim().min(20, { error: "messageMin" }).max(2000, { error: "messageMax" }),
  /** Honeypot anti-spam: debe llegar vacío. */
  website: z.string().max(200).optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactValues = z.output<typeof contactSchema>;

export type ContactErrorKey =
  | "nameMin"
  | "nameMax"
  | "emailInvalid"
  | "companyMax"
  | "serviceRequired"
  | "budgetRequired"
  | "messageMin"
  | "messageMax";

export function isServiceOption(value: unknown): value is ServiceOption {
  return typeof value === "string" && (serviceOptions as readonly string[]).includes(value);
}
