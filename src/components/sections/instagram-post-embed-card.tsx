"use client";

import { Camera, ExternalLink } from "lucide-react";

interface InstagramPostEmbedCardProps {
  postUrl: string;
  handle: string;
  index: number;
}

function buildInstagramEmbedUrl(rawUrl: string): string {
  const clean = rawUrl.split("?")[0] ?? rawUrl;
  const normalized = clean.endsWith("/") ? clean : `${clean}/`;
  return `${normalized}embed/`;
}

export function InstagramPostEmbedCard({
  postUrl,
  handle,
  index,
}: InstagramPostEmbedCardProps): React.JSX.Element {
  const isReel = postUrl.includes("/reel/");
  const embedUrl = buildInstagramEmbedUrl(postUrl);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-card shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-primary/45 hover:shadow-md hover:shadow-primary/[0.08] hover:ring-1 hover:ring-primary/20">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
          <Camera className="size-4 text-primary" />
          <span>@{handle}</span>
        </div>
        <span className="rounded-md bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 text-[10px] font-bold tracking-wider text-slate-600 dark:text-slate-400 uppercase">
          {isReel ? "Reel" : "Post"}
        </span>
      </div>

      <iframe
        src={embedUrl}
        title={`Instagram ${isReel ? "Reel" : "Post"} ${index + 1} oleh @${handle}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[390px] w-full border-0 bg-slate-50 dark:bg-slate-900/70"
      />

      <div className="border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/70 px-4 py-2.5">
        <a
          href={postUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
        >
          <span>Buka di Instagram</span>
          <ExternalLink className="size-3.5" />
        </a>
      </div>
    </article>
  );
}
