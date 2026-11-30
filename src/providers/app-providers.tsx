"use client";

import type { ReactNode } from "react";
import { ProgressProvider } from "@/providers/progress-provider";
import { QueryProvider } from "@/providers/query-provider";
import { SiteProvider } from "@/providers/site-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import type { SiteConfig } from "@/types/site.types";
import type { SiteSettings } from "@/types/site-settings.types";

interface AppProvidersProps {
  config: SiteConfig;
  settings: SiteSettings;
  children: ReactNode;
}

export function AppProviders({
  config,
  settings,
  children,
}: AppProvidersProps): React.JSX.Element {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <QueryProvider>
          <SiteProvider config={config} settings={settings}>
            {children}
          </SiteProvider>
        </QueryProvider>
      </ProgressProvider>
    </ThemeProvider>
  );
}
