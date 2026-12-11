import { Link } from "react-router";
import { LANGS, getContent, salePath } from "../content";

/** Strip above the home page menu. */
export function ForSaleBanner() {
  return (
    <aside
      aria-label="Business for sale"
      className="flex flex-wrap items-center justify-center gap-x-4 border-b border-white/15 bg-timber px-2 py-1 text-sm text-wheat sm:gap-x-6 sm:text-base"
    >
      <Link
        to={salePath("en")}
        className="inline-flex min-h-11 items-center hover:underline"
      >
        This business is for sale. See details
      </Link>
      {LANGS.filter((lang) => lang !== "en").map((lang) => {
        const t = getContent(lang);
        return (
          <Link
            key={lang}
            to={salePath(lang)}
            lang={t.htmlLang}
            className="inline-flex min-h-11 items-center hover:underline"
          >
            {t.forSale}
          </Link>
        );
      })}
    </aside>
  );
}
