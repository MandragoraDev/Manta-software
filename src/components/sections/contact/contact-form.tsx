"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check, Loader2, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useId, useLayoutEffect, useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { getProject } from "@/data/projects";
import { format, useI18n } from "@/i18n/provider";
import {
  budgetOptions,
  contactSchema,
  isServiceOption,
  serviceOptions,
  type ContactErrorKey,
  type ContactInput,
  type ContactValues,
  type ServiceOption,
} from "@/lib/contact-schema";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";
import { Button, ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const MESSAGE_MAX = 2000;

const inputClass = (invalid: boolean) =>
  cn(
    "w-full rounded-xl border bg-canvas/60 px-4 text-[0.95rem] text-fg placeholder:text-subtle transition-[border-color,box-shadow] duration-300 focus-visible:outline-none",
    invalid
      ? "border-danger/60 focus:border-danger focus:shadow-[0_0_0_4px_rgb(251_113_133/0.12)]"
      : "border-line-strong hover:border-white/20 focus:border-accent/70 focus:shadow-[0_0_0_4px_rgb(34_211_238/0.12)]",
  );

/** Lee `?plan=` y `?ref=` de la URL para preseleccionar el formulario. */
function QueryPrefill({ onApply }: { onApply: (plan: ServiceOption | null, ref: string | null) => void }) {
  const params = useSearchParams();
  const plan = params.get("plan");
  const ref = params.get("ref");
  useEffect(() => {
    onApply(isServiceOption(plan) ? plan : null, ref);
  }, [plan, ref, onApply]);
  return null;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message ? (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25 }}
          className="absolute left-0 top-full mt-1 flex items-center gap-1.5 text-[0.8rem] leading-tight text-danger"
        >
          <AlertCircle className="size-3.5 shrink-0" />
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}

function Label({ htmlFor, children, optional }: { htmlFor?: string; children: ReactNode; optional?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-baseline gap-2 text-sm font-medium text-fg/90">
      {children}
      {optional ? <span className="font-mono text-[0.66rem] text-subtle">({optional})</span> : null}
    </label>
  );
}

function SuccessCheck() {
  return (
    <svg viewBox="0 0 80 80" className="size-20" aria-hidden>
      <motion.circle
        cx="40"
        cy="40"
        r="36"
        fill="rgb(34 211 238 / 0.1)"
        stroke="#22D3EE"
        strokeWidth="2.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
      />
      <motion.path
        d="M25 41 L36 52 L56 30"
        fill="none"
        stroke="#22D3EE"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.6 }}
      />
    </svg>
  );
}

export function ContactForm() {
  const { t, locale } = useI18n();
  const f = t.contactPage.form;
  const baseId = useId();
  const id = (name: string) => `${baseId}-${name}`;

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitted, setSubmitted] = useState<ContactValues | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", company: "", message: "", website: "" },
  });

  const message = useWatch({ control, name: "message" }) ?? "";

  // Al ocultar la página (Activity), descarta mensajes de éxito/error obsoletos.
  useLayoutEffect(() => {
    return () => {
      setStatus("idle");
    };
  }, []);

  const applyQuery = useCallback(
    (plan: ServiceOption | null, ref: string | null) => {
      if (plan) setValue("service", plan, { shouldDirty: true });
      const project = ref ? getProject(ref) : undefined;
      if (project && !getValues("message")) {
        setValue("message", format(f.similarPrefill, { project: project.name }), { shouldDirty: true });
      }
    },
    [setValue, getValues, f.similarPrefill],
  );

  const errorText = (key?: string) => (key ? (f.errors[key as ContactErrorKey] ?? key) : undefined);

  const summary = (values: Partial<ContactInput>) =>
    [
      f.summary.intro,
      "",
      `• ${f.summary.name}: ${values.name ?? ""}`,
      `• ${f.summary.email}: ${values.email ?? ""}`,
      values.company ? `• ${f.summary.company}: ${values.company}` : null,
      values.service ? `• ${f.summary.service}: ${f.services[values.service].title}` : null,
      values.budget ? `• ${f.summary.budget}: ${f.budgets[values.budget]}` : null,
      "",
      `${f.summary.message}: ${values.message ?? ""}`,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

  const onSubmit = async (values: ContactValues) => {
    setStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setSubmitted(values);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <Suspense fallback={null}>
        <QueryPrefill onApply={applyQuery} />
      </Suspense>

      <SpotlightCard intensity={0.07} innerClassName="p-6 sm:p-10">
        <AnimatePresence mode="wait" initial={false}>
          {status === "success" && submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="flex min-h-[36rem] flex-col items-center justify-center py-10 text-center"
              role="status"
            >
              <SuccessCheck />
              <h2 className="text-gradient mt-8 text-3xl font-semibold sm:text-4xl">{f.successTitle}</h2>
              <p className="mt-4 max-w-sm leading-relaxed text-muted">
                {format(f.successBody, { name: submitted.name.split(" ")[0] ?? submitted.name })}
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href={whatsappLink(summary(submitted))}
                  external
                  variant="whatsapp"
                  icon={<WhatsAppIcon className="size-4" />}
                >
                  {f.successWhatsapp}
                </ButtonLink>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setStatus("idle");
                    setSubmitted(null);
                  }}
                >
                  {f.successReset}
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="flex flex-col gap-6"
            >
              <div>
                <h2 className="text-gradient text-3xl font-semibold">{f.title}</h2>
                <p className="mt-2 text-muted">{f.subtitle}</p>
              </div>

              {/* Honeypot anti-spam (invisible para personas) */}
              <div aria-hidden className="absolute -left-[9999px] size-0 overflow-hidden">
                <label>
                  Website
                  <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
                </label>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="relative">
                  <Label htmlFor={id("name")}>{f.name}</Label>
                  <input
                    id={id("name")}
                    type="text"
                    autoComplete="name"
                    placeholder={f.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? id("name-error") : undefined}
                    className={cn(inputClass(Boolean(errors.name)), "h-12")}
                    {...register("name")}
                  />
                  <FieldError id={id("name-error")} message={errorText(errors.name?.message)} />
                </div>
                <div className="relative">
                  <Label htmlFor={id("email")}>{f.email}</Label>
                  <input
                    id={id("email")}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder={f.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? id("email-error") : undefined}
                    className={cn(inputClass(Boolean(errors.email)), "h-12")}
                    {...register("email")}
                  />
                  <FieldError id={id("email-error")} message={errorText(errors.email?.message)} />
                </div>
              </div>

              <div className="relative">
                <Label htmlFor={id("company")} optional={f.optional}>
                  {f.company}
                </Label>
                <input
                  id={id("company")}
                  type="text"
                  autoComplete="organization"
                  placeholder={f.companyPlaceholder}
                  aria-invalid={Boolean(errors.company)}
                  className={cn(inputClass(Boolean(errors.company)), "h-12")}
                  {...register("company")}
                />
                <FieldError id={id("company-error")} message={errorText(errors.company?.message)} />
              </div>

              <fieldset className="relative" aria-describedby={errors.service ? id("service-error") : undefined}>
                <legend className="mb-2 text-sm font-medium text-fg/90">{f.service}</legend>
                <div className="grid grid-cols-2 gap-2.5">
                  {serviceOptions.map((option) => (
                    <label key={option} className="relative cursor-pointer">
                      <input type="radio" value={option} className="peer sr-only" {...register("service")} />
                      <span className="flex h-full flex-col gap-0.5 rounded-xl border border-line-strong bg-canvas/40 p-3.5 pr-9 transition-[border-color,background-color,box-shadow] duration-300 hover:border-white/20 peer-checked:border-accent/60 peer-checked:bg-accent/10 peer-checked:shadow-[0_0_24px_-8px_rgb(34_211_238/0.6)] peer-focus-visible:ring-2 peer-focus-visible:ring-accent">
                        <span className="text-sm font-semibold text-fg">{f.services[option].title}</span>
                        <span className="text-xs text-muted">{f.services[option].description}</span>
                      </span>
                      <span className="absolute right-3 top-3 flex size-5 scale-50 items-center justify-center rounded-full bg-accent text-canvas opacity-0 transition-[opacity,transform] duration-300 ease-out-expo peer-checked:scale-100 peer-checked:opacity-100">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                    </label>
                  ))}
                </div>
                <FieldError id={id("service-error")} message={errorText(errors.service?.message)} />
              </fieldset>

              <fieldset className="relative" aria-describedby={errors.budget ? id("budget-error") : undefined}>
                <legend className="mb-2 text-sm font-medium text-fg/90">{f.budget}</legend>
                <div className="flex flex-wrap gap-2">
                  {budgetOptions.map((option) => (
                    <label key={option} className="cursor-pointer">
                      <input type="radio" value={option} className="peer sr-only" {...register("budget")} />
                      <span className="inline-flex h-10 items-center rounded-full border border-line-strong bg-canvas/40 px-4 font-mono text-xs text-muted transition-[border-color,background-color,color] duration-300 hover:border-white/20 hover:text-fg peer-checked:border-accent peer-checked:bg-accent peer-checked:font-semibold peer-checked:text-canvas peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface">
                        {f.budgets[option]}
                      </span>
                    </label>
                  ))}
                </div>
                <FieldError id={id("budget-error")} message={errorText(errors.budget?.message)} />
              </fieldset>

              <div className="relative">
                <Label htmlFor={id("message")}>{f.message}</Label>
                <div className="relative">
                  <textarea
                    id={id("message")}
                    rows={5}
                    placeholder={f.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? id("message-error") : undefined}
                    className={cn(inputClass(Boolean(errors.message)), "min-h-36 resize-y py-3.5 pb-8")}
                    data-lenis-prevent
                    {...register("message")}
                  />
                  <span
                    className={cn(
                      "pointer-events-none absolute bottom-3 right-4 font-mono text-[0.66rem] tabular-nums",
                      message.length > MESSAGE_MAX ? "text-danger" : "text-subtle",
                    )}
                  >
                    {message.length}/{MESSAGE_MAX}
                  </span>
                </div>
                <FieldError id={id("message-error")} message={errorText(errors.message?.message)} />
              </div>

              <AnimatePresence initial={false}>
                {status === "error" ? (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="flex flex-col gap-3 rounded-2xl border border-danger/30 bg-danger/10 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex gap-3">
                      <AlertCircle className="mt-0.5 size-5 shrink-0 text-danger" />
                      <div>
                        <p className="font-semibold text-fg">{f.errorTitle}</p>
                        <p className="text-sm text-muted">{f.errorBody}</p>
                      </div>
                    </div>
                    <ButtonLink
                      href={whatsappLink(summary(getValues()))}
                      external
                      size="sm"
                      variant="whatsapp"
                      icon={<WhatsAppIcon className="size-4" />}
                    >
                      {f.whatsappFallback}
                    </ButtonLink>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <div className="flex flex-col-reverse items-stretch gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-subtle">{f.privacy}</p>
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  icon={isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
                >
                  {isSubmitting ? f.sending : f.submit}
                </Button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </SpotlightCard>
    </>
  );
}
