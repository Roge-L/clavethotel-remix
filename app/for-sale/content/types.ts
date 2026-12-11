import type { ErrorCode, FieldName, Funds, Timeline } from "../inquiry";

/**
 * Everything a reader sees on the sale pages, in one language. A new language
 * is one new file of this type plus one entry in `./index.ts`.
 */
export type SaleContent = {
  /** Language name as its own speakers write it, for the language switch. */
  languageName: string;
  htmlLang: string;
  ogLocale: string;
  /** System fonts for scripts our web fonts don't cover. */
  fontStack?: string;
  ogImage: string;
  ogImageAlt: string;
  /** 3:4 picture for WeChat and Xiaohongshu posts. */
  shareCard: string;
  qrCode: string;

  title: string;
  description: string;
  forSale: string;
  cta: string;

  hero: { heading: string; intro: string; photoAlt: string };
  price: { label: string; amount: string; financing: string };

  numbers: {
    heading: string;
    items: { value: string; label: string }[];
    disclaimer: string;
  };
  streams: {
    heading: string;
    intro: string;
    items: { id: "bar" | "motel" | "liquor"; name: string; detail: string }[];
    photoAlts: Record<"bar" | "motel" | "liquor", string>;
  };
  deal: {
    heading: string;
    intro: string;
    terms: { label: string; value: string }[];
  };
  upgrades: { heading: string; items: string[]; photoAlt: string };
  location: { heading: string; detail: string };
  buyers: { heading: string; items: { name: string; detail: string }[] };
  steps: { heading: string; items: string[] };

  form: {
    heading: string;
    intro: string;
    labels: Record<FieldName, string>;
    locationHint: string;
    hospitalityNote: string;
    yes: string;
    no: string;
    choose: string;
    optional: string;
    funds: Record<Funds, string>;
    timeline: Record<Timeline, string>;
    nda: string;
    privacy: string;
    submit: string;
    sending: string;
    fixErrors: string;
    sendFailed: string;
    errors: Record<ErrorCode, string>;
  };
  thanks: { title: string; heading: string; body: string; back: string };
  share: { label: string; copied: string; picture: string };
  teaser: {
    link: string;
    title: string;
    print: string;
    back: string;
    scan: string;
  };
  stay: string;
};
