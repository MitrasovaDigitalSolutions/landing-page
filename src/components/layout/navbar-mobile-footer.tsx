"use client";

import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { SiteContactSettings } from "@/types/site-settings.types";
import { isExternalHttpUrl } from "@/utils/page-redirect";

interface NavbarMobileFooterProps {
  contact?: SiteContactSettings;
  contactHref?: string | null;
  onNavigate: () => void;
}

export function NavbarMobileFooter({
  contact,
  contactHref,
  onNavigate,
}: NavbarMobileFooterProps): React.JSX.Element {
  const waDigits = contact?.whatsapp?.replaceAll(/\D/g, "");

  return (
    <div className="space-y-3 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/70 p-5">
      {contact?.phone || contact?.email ? (
        <div className="space-y-1.5 pb-1 text-xs text-slate-500 dark:text-slate-400">
          {contact.phone ? (
            <div className="flex items-center gap-2">
              <Phone className="size-3.5 text-primary" />
              <span>{contact.phone}</span>
            </div>
          ) : null}
          {contact.email ? (
            <div className="flex items-center gap-2">
              <Mail className="size-3.5 text-primary" />
              <span className="truncate">{contact.email}</span>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-col gap-2">
        {waDigits ? (
          <Button
            variant="outline"
            nativeButton={false}
            onClick={onNavigate}
            className="h-10 w-full rounded-xl border-slate-200 dark:border-slate-800 bg-white dark:bg-card font-semibold text-slate-700 dark:text-slate-300"
            render={
              <a
                href={`https://wa.me/${waDigits}`}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <MessageCircle className="size-4 text-primary" />
            <span>Chat WhatsApp</span>
          </Button>
        ) : null}

        {contactHref ? (
          <Button
            className="h-10 w-full rounded-xl font-bold"
            nativeButton={false}
            onClick={onNavigate}
            render={
              isExternalHttpUrl(contactHref) ? (
                <a
                  href={contactHref}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              ) : (
                <Link href={contactHref} />
              )
            }
          >
            <span>Hubungi Kami</span>
            <ArrowRight className="size-4" />
          </Button>
        ) : null}
      </div>
    </div>
  );
}
