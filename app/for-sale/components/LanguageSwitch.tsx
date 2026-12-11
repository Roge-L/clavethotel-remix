import { Link } from "react-router";
import { LANGS, getContent, salePath, type Lang } from "../content";

export function LanguageSwitch({ lang, page }: { lang: Lang; page: string }) {
  return (
    <nav aria-label="Language" className="flex rounded-md bg-black/40 p-1">
      {LANGS.map((option) => {
        const t = getContent(option);
        const current = option === lang;
        return (
          <Link
            key={option}
            to={salePath(option, page)}
            lang={t.htmlLang}
            hrefLang={t.htmlLang}
            aria-current={current ? "true" : undefined}
            className={`inline-flex min-h-10 items-center rounded px-3 text-sm font-semibold ${
              current ? "bg-wheat text-timber" : "text-white hover:underline"
            }`}
          >
            {t.languageName}
          </Link>
        );
      })}
    </nav>
  );
}
