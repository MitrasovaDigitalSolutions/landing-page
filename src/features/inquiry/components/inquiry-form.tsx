"use client";

import { FormProvider } from "react-hook-form";
import { Card } from "@/components/ui/card";
import { InquiryFormFields } from "@/features/inquiry/components/inquiry-form-fields";
import { InquiryFormInfoPanel } from "@/features/inquiry/components/inquiry-form-info-panel";
import { useInquiryForm } from "@/features/inquiry/hooks/use-inquiry-form";
import type { Branch } from "@/types/api.types";

export interface InquiryFormProps {
  defaultSubject?: string;
  compact?: boolean;
  orientation?: "vertical" | "horizontal";
  title?: string;
  description?: string;
  whatsappUrl?: string | null;
  whatsappLabel?: string;
  branches?: Branch[];
  fallbackWhatsapp?: string | null;
  siteName?: string;
  siteUrl?: string;
}

export function InquiryForm({
  defaultSubject,
  compact = false,
  orientation = "vertical",
  title = "Formulir Pengajuan & Konsultasi",
  description = "Lengkapi data di bawah ini. Tim konsultan kami akan segera menghubungi Anda.",
  whatsappUrl,
  whatsappLabel = "Chat via WhatsApp",
  branches = [],
  fallbackWhatsapp,
  siteName,
  siteUrl,
}: InquiryFormProps): React.JSX.Element {
  const {
    methods,
    isSubmitting,
    onSubmit,
    lastWhatsappUrl,
    hasWhatsappTarget,
  } = useInquiryForm({
    defaultSubject,
    branches,
    fallbackWhatsapp,
    siteName,
    siteUrl,
  });

  if (orientation === "horizontal") {
    return (
      <Card className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-card p-0 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <InquiryFormInfoPanel
            title={title}
            description={description}
            whatsappUrl={whatsappUrl}
            whatsappLabel={whatsappLabel}
          />
          <div className="p-6 sm:p-7 lg:col-span-8">
            <FormProvider {...methods}>
              <form onSubmit={onSubmit}>
                <InquiryFormFields
                  compact={compact}
                  isSubmitting={isSubmitting}
                  alignSubmitEnd
                  branches={branches}
                  fallbackWhatsapp={fallbackWhatsapp}
                  hasWhatsappTarget={hasWhatsappTarget}
                  lastWhatsappUrl={lastWhatsappUrl}
                />
              </form>
            </FormProvider>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card
      className={
        compact
          ? "rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-card p-5 shadow-xs sm:p-6"
          : "rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-card p-6 shadow-sm sm:p-7"
      }
    >
      <div
        className={
          compact
            ? "mb-4 border-b border-slate-100 dark:border-slate-800/80 pb-3"
            : "mb-5 border-b border-slate-100 dark:border-slate-800/80 pb-4"
        }
      >
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{title}</h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{description}</p>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <InquiryFormFields
            compact={compact}
            isSubmitting={isSubmitting}
            branches={branches}
            fallbackWhatsapp={fallbackWhatsapp}
            hasWhatsappTarget={hasWhatsappTarget}
            lastWhatsappUrl={lastWhatsappUrl}
          />
        </form>
      </FormProvider>
    </Card>
  );
}
