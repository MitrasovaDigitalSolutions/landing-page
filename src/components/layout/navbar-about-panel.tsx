"use client";

import {
  ArrowUpRight,
  Briefcase,
  Building2,
  ExternalLink,
  FileText,
  MapPin,
  Users,
} from "lucide-react";
import Link from "next/link";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import type { NavItem } from "@/config/navigation";
import { cn } from "@/lib/utils";

interface NavbarAboutPanelProps {
  items: NavItem[];
}

function renderPanelIcon(item: NavItem): React.JSX.Element {
  if (item.isExternal) {
    return <ExternalLink className="size-4" />;
  }
  if (item.href === "/profil") {
    return <Building2 className="size-4" />;
  }
  if (item.href === "/cabang") {
    return <MapPin className="size-4" />;
  }
  if (item.href === "/unit-usaha") {
    return <Briefcase className="size-4" />;
  }
  if (item.href === "/karir") {
    return <Users className="size-4" />;
  }
  return <FileText className="size-4" />;
}

export function NavbarAboutPanel({
  items,
}: NavbarAboutPanelProps): React.JSX.Element {
  const isTwoCol = items.length > 4;

  return (
    <div
      className={cn(
        "max-w-[calc(100vw-2rem)] gap-1 p-2.5",
        isTwoCol ? "grid w-[520px] grid-cols-2" : "flex w-[340px] flex-col"
      )}
    >
      {items.map((item) => (
        <NavigationMenuLink
          key={`${item.label}-${item.href}`}
          closeOnClick
          render={
            item.isExternal ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              />
            ) : (
              <Link href={item.href} />
            )
          }
          className="group flex items-start gap-3 rounded-xl p-2.5 hover:bg-slate-100/90 dark:hover:bg-slate-800"
        >
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/8 text-primary">
            {renderPanelIcon(item)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary">
              <span>{item.label}</span>
              <ArrowUpRight className="size-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
            </span>
            {item.description ? (
              <span className="mt-0.5 line-clamp-2 block text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                {item.description}
              </span>
            ) : null}
          </span>
        </NavigationMenuLink>
      ))}
    </div>
  );
}
