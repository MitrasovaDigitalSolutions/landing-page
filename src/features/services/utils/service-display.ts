import type { Service } from "@/types/api.types";
import type { ServicesLayout } from "@/types/site-settings.types";
import { resolveMediaUrl } from "@/utils/media";
import {
  hasMeaningfulHtmlContent,
  isHtmlContent,
  sanitizeRichHtml,
} from "@/utils/sanitize-html";

const IDR_FORMATTER = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export interface ServiceDocumentInfo {
  viewUrl: string;
  downloadUrl: string;
  fileName: string;
  extension: string;
  isPdf: boolean;
}

export interface ServiceBodyDisplay {
  points: string[];
  bodyHtml: string | null;
}

export function resolveServicesLayout(raw?: string | null): ServicesLayout {
  if (raw === "carousel" || raw === "grid") {
    return raw;
  }
  return "accordion";
}

export function formatServicePrice(price?: number | null): string | null {
  if (price === null || price === undefined || !Number.isFinite(price)) {
    return null;
  }
  return IDR_FORMATTER.format(price);
}

export function hasStartingPriceLabel(priceNote?: string | null): boolean {
  return Boolean(priceNote && /mulai\s+dari|start\s+from/i.test(priceNote));
}

function extractCleanDocumentName(source: string): string {
  const withoutQuery = source.split("?")[0]?.split("#")[0] ?? "";
  const rawSegment = withoutQuery.split("/").pop()?.trim() ?? "";
  if (!rawSegment) {
    return "dokumen-layanan";
  }
  try {
    return decodeURIComponent(rawSegment) || "dokumen-layanan";
  } catch {
    return rawSegment;
  }
}

export function resolveServiceDocument(
  service: Pick<Service, "document_url" | "document_path">
): ServiceDocumentInfo | null {
  const viewUrl = resolveMediaUrl(service.document_url, service.document_path);
  if (!viewUrl) {
    return null;
  }

  const nameSource = service.document_path ?? service.document_url ?? viewUrl;
  const fileName = extractCleanDocumentName(nameSource);
  const rawExt = fileName.includes(".") ? fileName.split(".").pop() : "";
  const cleanedExt = rawExt?.trim().toUpperCase() ?? "";
  const extension =
    cleanedExt.length > 0 && cleanedExt.length <= 6 ? cleanedExt : "FILE";
  const isPdf = extension === "PDF";

  let downloadUrl = viewUrl;
  if (viewUrl.startsWith("/api/media/")) {
    const separator = viewUrl.includes("?") ? "&" : "?";
    downloadUrl = `${viewUrl}${separator}download=1`;
  }

  return {
    viewUrl,
    downloadUrl,
    fileName,
    extension,
    isPdf,
  };
}

export function resolveServiceBodyDisplay(
  body: string | null | undefined,
  features: string[]
): ServiceBodyDisplay {
  if (!body || !hasMeaningfulHtmlContent(body)) {
    return { points: features, bodyHtml: null };
  }

  if (isHtmlContent(body)) {
    const sanitized = sanitizeRichHtml(body);
    return {
      points: features,
      bodyHtml: sanitized.length > 0 ? sanitized : null,
    };
  }

  const featureSet = new Set(features.map((f) => f.trim().toLowerCase()));
  const distinctLines = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => Boolean(line) && !featureSet.has(line.toLowerCase()));

  if (features.length > 0) {
    const html =
      distinctLines.length > 0
        ? sanitizeRichHtml(distinctLines.join("\n\n"))
        : "";
    return {
      points: features,
      bodyHtml: html.length > 0 ? html : null,
    };
  }

  return {
    points: distinctLines,
    bodyHtml: null,
  };
}
