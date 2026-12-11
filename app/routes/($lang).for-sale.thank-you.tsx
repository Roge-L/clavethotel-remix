import { Link } from "react-router";
import type { MetaFunction } from "react-router";
import { ShareBar } from "~/for-sale/components/ShareBar";
import {
  DEFAULT_LANG,
  getContent,
  saleLangFromPath,
  salePath,
} from "~/for-sale/content";
import { buildMeta } from "~/lib/seo";
import { useSale } from "~/for-sale/use-sale";

export const meta: MetaFunction = ({ location }) => {
  const lang = saleLangFromPath(location.pathname) ?? DEFAULT_LANG;
  const t = getContent(lang);
  return buildMeta({
    title: t.thanks.title,
    description: t.thanks.body,
    pathname: salePath(lang, "/thank-you"),
    locale: t.ogLocale,
    noIndex: true,
  });
};

export default function ThankYou() {
  const { lang, t } = useSale();
  return (
    <section className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="font-serif text-4xl font-bold leading-tight">
        {t.thanks.heading}
      </h1>
      <p className="mt-4 text-lg">{t.thanks.body}</p>
      <div className="mt-8 flex flex-col gap-x-8 gap-y-1 md:flex-row">
        <Link
          to={salePath(lang)}
          className="inline-flex min-h-11 items-center font-semibold hover:underline"
        >
          {t.thanks.back}
        </Link>
        <ShareBar lang={lang} t={t} />
      </div>
    </section>
  );
}
