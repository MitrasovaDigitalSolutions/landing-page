import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ProductGrid } from "@/features/services/components/product-grid";
import { ServiceDocumentCard } from "@/features/services/components/service-document-card";
import { ServiceSiblingsBox } from "@/features/services/components/service-siblings-box";
import type { ServiceDocumentInfo } from "@/features/services/utils/service-display";
import { cn } from "@/lib/utils";
import type { Service } from "@/types/api.types";
import type { ServicesLayout } from "@/types/site-settings.types";

interface ServiceDetailBodyProps {
  serviceName: string;
  typeLabel: string;
  servicesLayout: ServicesLayout;
  points: string[];
  features: string[];
  bodyHtml: string | null;
  serviceDocument: ServiceDocumentInfo | null;
  siblingServices: Service[];
}

export function ServiceDetailBody({
  serviceName,
  typeLabel,
  servicesLayout,
  points,
  features,
  bodyHtml,
  serviceDocument,
  siblingServices,
}: ServiceDetailBodyProps): React.JSX.Element {
  const useTwoColPoints = points.length > 3;

  let relatedBlock: React.ReactNode = null;
  if (siblingServices.length > 0) {
    relatedBlock =
      servicesLayout !== "accordion" ? (
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-xl">
              Produk {typeLabel} Lainnya
            </h2>
            <Link
              href="/produk"
              className="text-xs font-bold text-primary hover:underline"
            >
              Lihat semua →
            </Link>
          </div>
          <ProductGrid services={siblingServices.slice(0, 4)} />
        </div>
      ) : (
        <ServiceSiblingsBox typeLabel={typeLabel} services={siblingServices} />
      );
  }

  return (
    <section className="bg-white dark:bg-card py-8 md:py-12">
      <Container className="space-y-7">
        {points.length > 0 ? (
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-card p-5 shadow-xs sm:p-7">
            <span className="text-[11px] font-bold tracking-wider text-primary uppercase">
              Ketentuan & Keunggulan
            </span>
            <h2 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-slate-100 sm:text-xl">
              Spesifikasi {serviceName}
            </h2>

            <ul
              className={cn(
                "mt-4 grid gap-3 border-t border-slate-100 dark:border-slate-800/80 pt-5",
                useTwoColPoints ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
              )}
            >
              {points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {bodyHtml ? (
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-card p-5 shadow-xs sm:p-7">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 sm:text-lg">
              {features.length > 0 ? "Informasi Tambahan" : "Deskripsi Lengkap"}
            </h2>
            <div
              className="rich-content mt-3"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />
          </div>
        ) : null}

        {serviceDocument ? (
          <ServiceDocumentCard
            documentInfo={serviceDocument}
            serviceName={serviceName}
          />
        ) : null}

        {relatedBlock}
      </Container>
    </section>
  );
}
