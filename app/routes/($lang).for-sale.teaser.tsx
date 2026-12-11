import { Link } from "react-router";
import type { LinksFunction, MetaFunction } from "react-router";
import { BUSINESS, SITE_URL } from "~/data/site";
import {
  DEFAULT_LANG,
  LANGS,
  getContent,
  saleLangFromPath,
  salePath,
} from "~/for-sale/content";
import teaserCss from "~/for-sale/teaser.css?url";
import { buildMeta } from "~/lib/seo";
import { useSale } from "~/for-sale/use-sale";

// Only loaded here, so its print page size doesn't affect other pages.
export const links: LinksFunction = () => [
  { rel: "stylesheet", href: teaserCss },
];

export const meta: MetaFunction = ({ location }) => {
  const lang = saleLangFromPath(location.pathname) ?? DEFAULT_LANG;
  const t = getContent(lang);
  return buildMeta({
    title: t.teaser.title,
    description: t.description,
    pathname: salePath(lang, "/teaser"),
    image: `${SITE_URL}${t.ogImage}`,
    imageAlt: t.ogImageAlt,
    locale: t.ogLocale,
    alternates: LANGS.map((option) => ({
      hrefLang: getContent(option).htmlLang,
      pathname: salePath(option, "/teaser"),
    })),
  });
};

const H2 = "font-serif text-xl font-bold";

export default function Teaser() {
  const { lang, t } = useSale();
  const url = `${SITE_URL}${salePath(lang)}`;

  return (
    <>
      <div className="mx-auto flex max-w-[8.5in] flex-wrap items-center justify-between gap-x-6 gap-y-2 p-4 print:hidden">
        <Link
          to={salePath(lang)}
          className="inline-flex min-h-11 items-center font-semibold hover:underline"
        >
          {t.teaser.back}
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="min-h-11 rounded-md bg-barn px-5 font-bold text-white hover:bg-barn-dark"
        >
          {t.teaser.print}
        </button>
      </div>

      <article className="teaser-sheet mx-auto flex max-w-[8.5in] flex-col bg-white shadow-lg">
        <header className="teaser-wood flex flex-col gap-4 bg-timber bg-wood p-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="inline-block rounded bg-barn px-2 py-0.5 font-bold">
              {t.forSale}
            </p>
            <h1 className="mt-2 text-balance font-serif text-3xl font-bold leading-tight">
              {t.hero.heading}
            </h1>
            <p className="mt-1">{t.location.detail}</p>
          </div>
          <p className="shrink-0 sm:text-right">
            {t.price.label}
            <span className="block text-3xl font-bold text-wheat">
              {t.price.amount}
            </span>
          </p>
        </header>

        <div className="flex flex-1 flex-col justify-between gap-5 p-6">
          <div>
            <dl className="grid gap-4 sm:grid-cols-3">
              {t.numbers.items.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col-reverse justify-end border-t-4 border-wheat pt-2"
                >
                  <dt className="text-sm">{item.label}</dt>
                  <dd className="text-2xl font-bold text-prairie">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {["exterior-1140", "pool-table", "vlts"].map((photo) => (
              <img
                key={photo}
                src={`/sale/${photo}.webp`}
                alt=""
                className="aspect-video w-full rounded object-cover"
              />
            ))}
          </div>

          <section>
            <h2 className={H2}>{t.streams.heading}</h2>
            <dl className="mt-2 grid gap-4 sm:grid-cols-3">
              {t.streams.items.map((item) => (
                <div key={item.id}>
                  <dt className="font-bold text-barn">{item.name}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="grid gap-6 sm:grid-cols-2">
            <section>
              <h2 className={H2}>{t.upgrades.heading}</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-barn">
                {t.upgrades.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className={H2}>{t.deal.heading}</h2>
              <p className="mt-2">{t.deal.intro}</p>
              <dl className="mt-1 space-y-1">
                {t.deal.terms.slice(1).map((term) => (
                  <div key={term.label} className="flex gap-2">
                    <dt className="w-20 shrink-0 text-timber-soft">
                      {term.label}
                    </dt>
                    <dd className="font-semibold">{term.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <div className="flex items-center gap-4 border-t border-timber/20 pt-4">
            <img
              src={t.qrCode}
              alt=""
              width={96}
              height={96}
              className="h-24 w-24 shrink-0"
            />
            <div>
              <p className="text-lg font-bold">{t.teaser.scan}</p>
              <p className="break-all text-sm font-semibold sm:text-base text-prairie">
                {url.replace("https://", "")}
              </p>
              <p>{BUSINESS.name}</p>
              <p className="mt-1 text-xs text-timber-soft">
                {t.numbers.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </article>
      <div className="h-8 print:hidden" />
    </>
  );
}
