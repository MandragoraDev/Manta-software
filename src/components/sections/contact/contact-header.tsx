"use client";

import { useI18n } from "@/i18n/provider";
import { PageHeader } from "@/components/sections/shared/page-header";

export function ContactHeader() {
  const { t } = useI18n();
  return (
    <PageHeader
      eyebrow={t.contactPage.eyebrow}
      title={t.contactPage.title}
      accent={t.contactPage.titleAccent}
      subtitle={t.contactPage.subtitle}
      className="pb-12 sm:pb-16"
    />
  );
}
