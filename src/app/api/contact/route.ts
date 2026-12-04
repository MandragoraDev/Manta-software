import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";

/**
 * POST /api/contact
 * Valida la solicitud con el mismo schema Zod del formulario y la entrega al
 * primer proveedor configurado en variables de entorno (ver .env.example):
 *   1. Resend  → RESEND_API_KEY + CONTACT_TO_EMAIL (+ CONTACT_FROM_EMAIL)
 *   2. Webhook → CONTACT_WEBHOOK_URL (n8n, Make, Zapier, Slack, tu backend…)
 * Para Nodemailer/SMTP, implementa otro `deliver*` con la misma firma.
 */

type Locale = "es" | "en";

function formatMessage(data: ContactValues, locale: Locale) {
  return [
    `Nueva solicitud desde ${siteConfig.url}`,
    "",
    `Nombre:      ${data.name}`,
    `Email:       ${data.email}`,
    `Empresa:     ${data.company || "—"}`,
    `Servicio:    ${data.service}`,
    `Presupuesto: ${data.budget}`,
    `Idioma:      ${locale.toUpperCase()}`,
    "",
    "Proyecto:",
    data.message,
  ].join("\n");
}

async function deliverWithResend(data: ContactValues, locale: Locale, apiKey: string, to: string) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? `${siteConfig.name} <onboarding@resend.dev>`,
      to: [to],
      reply_to: data.email,
      subject: `Nueva solicitud · ${data.name} · ${data.service}`,
      text: formatMessage(data, locale),
    }),
  });
  if (!response.ok) throw new Error(`Resend respondió ${response.status}`);
}

async function deliverWithWebhook(data: ContactValues, locale: Locale, url: string) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, locale, source: siteConfig.url, submittedAt: new Date().toISOString() }),
  });
  if (!response.ok) throw new Error(`Webhook respondió ${response.status}`);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "validation_error",
        issues: parsed.error.issues.map((issue) => ({ path: issue.path.join("."), code: issue.message })),
      },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Honeypot: si un bot completó el campo oculto, respondemos OK sin entregar nada.
  if (data.website) return NextResponse.json({ ok: true });

  const locale: Locale =
    typeof body === "object" && body !== null && "locale" in body && body.locale === "en" ? "en" : "es";

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_WEBHOOK_URL } = process.env;

  try {
    if (RESEND_API_KEY && CONTACT_TO_EMAIL) {
      await deliverWithResend(data, locale, RESEND_API_KEY, CONTACT_TO_EMAIL);
    } else if (CONTACT_WEBHOOK_URL) {
      await deliverWithWebhook(data, locale, CONTACT_WEBHOOK_URL);
    } else if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Sin proveedor configurado. Solicitud recibida en desarrollo:\n" + formatMessage(data, locale));
    } else {
      console.error("[contact] No hay proveedor de entrega configurado (RESEND_API_KEY o CONTACT_WEBHOOK_URL).");
      return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
    }
  } catch (error) {
    console.error("[contact] Error al entregar la solicitud:", error);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
