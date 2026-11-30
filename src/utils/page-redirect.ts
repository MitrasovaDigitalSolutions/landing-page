import type { PageDetail } from "@/types/api.types";

export function isExternalHttpUrl(raw?: string | null): boolean {
  const trimmed = raw?.trim();
  if (!trimmed) {
    return false;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function resolvePageRedirectUrl(
  page?: Pick<PageDetail, "is_redirect" | "redirect_url"> | null
): string | null {
  if (!page?.is_redirect) {
    return null;
  }

  const trimmed = page.redirect_url?.trim();
  if (!trimmed || !isExternalHttpUrl(trimmed)) {
    return null;
  }

  return trimmed;
}

export function extractRedirectHostLabel(url: string): string | undefined {
  try {
    const host = new URL(url).hostname.replace(/^www\./i, "");
    return host ? `Buka ${host}` : undefined;
  } catch {
    return undefined;
  }
}
