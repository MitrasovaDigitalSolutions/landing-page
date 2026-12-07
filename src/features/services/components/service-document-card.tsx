import { Download, ExternalLink, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ServiceDocumentInfo } from "@/features/services/utils/service-display";

interface ServiceDocumentCardProps {
  documentInfo: ServiceDocumentInfo;
  serviceName: string;
}

export function ServiceDocumentCard({
  documentInfo,
  serviceName,
}: ServiceDocumentCardProps): React.JSX.Element {
  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-card p-5 shadow-xs sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
            <FileText className="size-5" />
          </div>
          <div className="min-w-0">
            <span className="inline-flex rounded-md border border-primary/20 bg-primary/8 px-2 py-0.5 text-[10px] font-bold tracking-wider text-primary uppercase">
              Dokumen {documentInfo.extension}
            </span>
            <h2 className="mt-1 truncate text-base font-bold text-slate-900 dark:text-slate-100">
              Lampiran {serviceName}
            </h2>
            <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
              {documentInfo.fileName} • Unduh dokumen resmi untuk informasi dan panduan lengkap.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap shrink-0 items-center gap-2.5">
          {documentInfo.isPdf ? (
            <Button
              variant="outline"
              size="default"
              nativeButton={false}
              className="h-10 gap-2 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-card px-4 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-primary/40 hover:text-primary"
              render={
                <a
                  href={documentInfo.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <ExternalLink className="size-3.5" />
              <span>Lihat PDF</span>
            </Button>
          ) : null}

          <Button
            size="default"
            nativeButton={false}
            className="h-10 gap-2 rounded-xl bg-primary-solid px-5 text-xs font-bold text-white shadow-xs hover:bg-primary-solid/90"
            render={
              <a
                href={documentInfo.downloadUrl}
                download={documentInfo.fileName}
              />
            }
          >
            <Download className="size-4" />
            <span>Download Dokumen</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
