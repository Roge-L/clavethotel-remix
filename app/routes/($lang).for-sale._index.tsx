import { data, Link, redirect, useActionData } from "react-router";
import type { ActionFunctionArgs, MetaFunction } from "react-router";
import { SITE_URL } from "~/data/site";
import { InquiryForm, type InquiryResult } from "~/for-sale/components/InquiryForm";
import { ShareBar } from "~/for-sale/components/ShareBar";
import { StickyCta } from "~/for-sale/components/StickyCta";
import {
  DEFAULT_LANG,
  LANGS,
  getContent,
  saleLangFromPath,
  salePath,
} from "~/for-sale/content";
import { HONEYPOT, parseInquiry } from "~/for-sale/inquiry";
import { buildMeta } from "~/lib/seo";
import { submitInquiry } from "~/models/inquiry.server";
import { useSale } from "~/for-sale/use-sale";

const FORM_ID = "inquire";

export const meta: MetaFunction = ({ location }) => {
  const lang = saleLangFromPath(location.pathname) ?? DEFAULT_LANG;
  const t = getContent(lang);
  return buildMeta({
    title: t.title,
    description: t.description,
    pathname: salePath(lang),
    image: `${SITE_URL}${t.ogImage}`,
    imageAlt: t.ogImageAlt,
    locale: t.ogLocale,
    alternates: [
      ...LANGS.map((option) => ({
        hrefLang: getContent(option).htmlLang,
        pathname: salePath(option),
      })),
      { hrefLang: "x-default", pathname: salePath(DEFAULT_LANG) },
    ],
  });
};

export async function action({ request, context }: ActionFunctionArgs) {
  const lang =
    saleLangFromPath(new URL(request.url).pathname) ?? DEFAULT_LANG;
  const form = await request.formData();
  const thankYou = redirect(salePath(lang, "/thank-you"));

  // Let a bot think it worked.
  if (form.get(HONEYPOT)) return thankYou;

  const parsed = parseInquiry(form);
  if (!parsed.ok) {
    return data(
      {
        errors: parsed.errors,
        values: parsed.values,
        sendFailed: false,
      } satisfies InquiryResult,
      { status: 400 }
    );
  }

  if (!(await submitInquiry(parsed.inquiry, lang, context))) {
    return data(
      {
        errors: {},
        values: { ...parsed.inquiry, nda: "yes" },
        sendFailed: true,
      } satisfies InquiryResult,
      { status: 502 }
    );
  }

  return thankYou;
}

const STREAM_COLOURS = {
  bar: "bg-barn text-white",
  motel: "bg-prairie text-white",
  liquor: "bg-wheat text-timber",
};

/** Painted pictures until there are new photos to show here. */
const STREAM_ART = {
  bar: "/theme/bar.webp",
  motel: "/theme/rooms.webp",
  liquor: "/theme/liquor.webp",
};

const H2 = "font-display text-3xl leading-tight md:text-4xl md:leading-tight";

export default function ForSale() {
  const { lang, t } = useSale();
  const result = useActionData<typeof action>();

  return (
    <>
      {/* Hero */}
      <section className="bg-timber bg-wood px-4 pb-10 pt-4 text-white md:pb-16 md:pt-8">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="inline-block -rotate-2 rounded bg-barn px-3 py-1 text-lg font-bold">
              {t.forSale}
            </p>
            <h1 className="mt-4 text-balance break-keep font-display text-4xl leading-tight md:text-5xl md:leading-tight">
              {t.hero.heading}
            </h1>
            <p className="mt-4 text-lg leading-relaxed">{t.hero.intro}</p>
            <p className="mt-6">
              <span className="block">{t.price.label}</span>
              <span className="block text-4xl font-bold text-wheat">
                {t.price.amount}
              </span>
              <span className="mt-1 block">{t.price.financing}</span>
            </p>
            <a
              id="hero-cta"
              href={`#${FORM_ID}`}
              className="mt-6 flex min-h-14 items-center justify-center rounded-md bg-wheat px-6 py-3 text-center text-lg font-bold text-timber hover:brightness-105 md:inline-flex"
            >
              {t.cta}
            </a>
          </div>
          <img
            src="/sale/exterior-1140.webp"
            srcSet="/sale/exterior-700.webp 700w, /sale/exterior-1140.webp 1140w"
            sizes="(min-width: 768px) 480px, 100vw"
            alt={t.hero.photoAlt}
            width={1140}
            height={641}
            fetchPriority="high"
            className="w-full rounded border-4 border-wheat-pale"
          />
        </div>
      </section>

      {/* Numbers */}
      <section className="px-4 py-12 md:py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className={H2}>{t.numbers.heading}</h2>
          <dl className="mt-6 grid gap-6 md:grid-cols-3">
            {t.numbers.items.map((item) => (
              <div
                key={item.label}
                className="flex flex-col-reverse justify-end border-t-4 border-wheat pt-3"
              >
                <dt className="text-lg">{item.label}</dt>
                <dd className="text-4xl font-bold text-prairie">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-timber-soft">
            {t.numbers.disclaimer}
          </p>
        </div>
      </section>

      {/* Revenue streams */}
      <section className="bg-white px-4 py-12 md:py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className={H2}>{t.streams.heading}</h2>
          <p className="mt-2 text-lg">{t.streams.intro}</p>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {t.streams.items.map((item) => (
              <li
                key={item.id}
                className="overflow-hidden rounded-md border border-timber/15 bg-wheat-pale"
              >
                <h3
                  className={`px-4 py-3 font-display text-2xl ${
                    STREAM_COLOURS[item.id]
                  }`}
                >
                  {item.name}
                </h3>
                <img
                  src={STREAM_ART[item.id]}
                  alt=""
                  width={800}
                  height={560}
                  loading="lazy"
                  className="w-full"
                />
                <p className="p-4 text-lg">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The deal */}
      <section className="px-4 py-12 md:py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className={H2}>{t.deal.heading}</h2>
          <p className="mt-2 text-lg">{t.deal.intro}</p>
          <dl className="mt-6 divide-y divide-timber/15 border-y border-timber/15">
            {t.deal.terms.map((term) => (
              <div
                key={term.label}
                className="gap-4 py-3 text-lg md:grid md:grid-cols-[12rem_1fr]"
              >
                <dt className="text-timber-soft">{term.label}</dt>
                <dd className="font-semibold">{term.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Upgrades and location */}
      <section className="bg-white px-4 py-12 md:py-16">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <h2 className={H2}>{t.upgrades.heading}</h2>
            <ul className="mt-6 list-disc space-y-2 pl-5 text-lg marker:text-barn">
              {t.upgrades.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={H2}>{t.location.heading}</h2>
            <p className="mb-6 mt-6 text-lg">{t.location.detail}</p>
            <img
              src="/sale/pool-table.webp"
              alt={t.barPhotoAlt}
              width={960}
              height={540}
              loading="lazy"
              className="w-full rounded border-4 border-timber"
            />
          </div>
        </div>
      </section>

      {/* Who it is for, and how to start */}
      <section className="px-4 py-12 md:py-16">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <h2 className={H2}>{t.buyers.heading}</h2>
            <div className="mt-6 space-y-5 text-lg">
              {t.buyers.items.map((item) => (
                <div key={item.name}>
                  <h3 className="font-bold">{item.name}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className={H2}>{t.steps.heading}</h2>
            <ol className="mt-6 list-decimal space-y-3 pl-6 text-lg marker:font-bold marker:text-barn">
              {t.steps.items.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Form */}
      <section
        id={FORM_ID}
        className="relative overflow-hidden bg-timber bg-wood px-4 py-12 md:py-16"
      >
        <div className="mx-auto max-w-2xl rounded-lg bg-wheat-pale p-5 md:p-10">
          <h2 className={H2}>{t.form.heading}</h2>
          <p className="mb-6 mt-2 text-lg">{t.form.intro}</p>
          <InquiryForm t={t} result={result} />
        </div>
      </section>

      <footer className="px-4 py-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-x-8 gap-y-1 md:flex-row md:flex-wrap">
          <ShareBar lang={lang} t={t} />
          <Link
            to={salePath(lang, "/teaser")}
            className="inline-flex min-h-11 items-center font-semibold hover:underline"
          >
            {t.teaser.link}
          </Link>
          <Link
            to="/book"
            className="inline-flex min-h-11 items-center hover:underline"
          >
            {t.stay}
          </Link>
        </div>
      </footer>

      <StickyCta label={t.cta} formId={FORM_ID} />
    </>
  );
}
