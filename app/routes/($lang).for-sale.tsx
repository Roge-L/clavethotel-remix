import {
  Link,
  Outlet,
  redirect,
  useLocation,
} from "react-router";
import type { LoaderFunctionArgs } from "react-router";
import { BUSINESS } from "~/data/site";
import { LanguageSwitch } from "~/for-sale/components/LanguageSwitch";
import {
  DEFAULT_LANG,
  getContent,
  isLang,
  salePath,
  saleLangFromPath,
} from "~/for-sale/content";
import type { SaleContext } from "~/for-sale/use-sale";

export function loader({ params, request }: LoaderFunctionArgs) {
  const { lang } = params;
  if (lang === DEFAULT_LANG) {
    // One address per page: /en/for-sale is /for-sale.
    const url = new URL(request.url);
    throw redirect(url.pathname.slice(lang.length + 1) + url.search, 301);
  }
  if (lang !== undefined && !isLang(lang)) {
    throw new Response("Not found", { status: 404 });
  }
  return null;
}

/** Frame of every sale page: own header, no motel menu or footer. */
export default function ForSaleLayout() {
  const { pathname } = useLocation();
  const lang = saleLangFromPath(pathname) ?? DEFAULT_LANG;
  const t = getContent(lang);
  const page = pathname
    .slice(salePath(lang).length)
    .replace(/\/$/, "");

  return (
    <div
      className="min-h-screen bg-wheat-pale text-timber print:min-h-0 print:bg-white"
      style={t.fontStack ? { fontFamily: t.fontStack } : undefined}
    >
      <header className="bg-timber bg-wood px-4 print:hidden">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 py-3">
          <Link
            to={salePath(lang)}
            className="font-serif text-lg font-bold leading-tight text-white sm:text-2xl"
          >
            {BUSINESS.name}
          </Link>
          <LanguageSwitch lang={lang} page={page} />
        </div>
      </header>
      <main id="main">
        <Outlet context={{ lang, t } satisfies SaleContext} />
      </main>
    </div>
  );
}
