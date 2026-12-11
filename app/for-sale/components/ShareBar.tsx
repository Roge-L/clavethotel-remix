import { useState } from "react";
import { Share2 } from "lucide-react";
import { SITE_URL } from "~/data/site";
import { salePath, type Lang } from "../content";
import type { SaleContent } from "../content/types";

export function ShareBar({ lang, t }: { lang: Lang; t: SaleContent }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = `${SITE_URL}${salePath(lang)}`;
    if (navigator.share) {
      // Rejects when the person closes the share sheet: nothing to do.
      await navigator.share({ title: t.title, url }).catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Some in-app browsers block both; a prompt lets people copy by hand.
      window.prompt(t.share.label, url);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={share}
        className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline"
      >
        <Share2 size={18} aria-hidden="true" />
        <span aria-live="polite">
          {copied ? t.share.copied : t.share.label}
        </span>
      </button>
      <a
        href={t.shareCard}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center font-semibold hover:underline"
      >
        {t.share.picture}
      </a>
    </>
  );
}
