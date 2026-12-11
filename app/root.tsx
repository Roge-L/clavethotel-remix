import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useRouteError,
} from "react-router";
import type { LinksFunction, MetaFunction } from "react-router";
import { Footer } from "~/components/layout/Footer";
import { CallBar } from "~/components/layout/CallBar";
import Navigation from "~/components/layout/Navigation";
import ErrorBoundary from "~/components/ErrorBoundary";
import { BUSINESS } from "~/data/site";
import { ForSaleBanner } from "~/for-sale/components/ForSaleBanner";
import { getContent, saleLangFromPath } from "~/for-sale/content";
import { buildMeta } from "~/lib/seo";
import { siteGraph } from "~/lib/structured-data";

import "./tailwind.css";

export { ErrorBoundary };

export const links: LinksFunction = () => [
  ...["bevan", "libre-franklin", "yellowtail"].map(
    (font) =>
      ({
        rel: "preload",
        as: "font",
        href: `/fonts/${font}.woff2`,
        type: "font/woff2",
        crossOrigin: "anonymous",
      }) as const
  ),
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "manifest", href: "/site.webmanifest" },
];

/**
 * Fallback head for any route that doesn't export its own `meta`. A leaf
 * route's `meta` REPLACES this wholesale rather than merging with it, so
 * anything that must appear on every page belongs in `Layout` below, not here.
 */
export const meta: MetaFunction = ({ location }) =>
  buildMeta({
    title: BUSINESS.name,
    description: BUSINESS.description,
    pathname: location.pathname,
  });

/** JSON-LD is inlined as a string; `<` is escaped so it can't close the tag. */
function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const error = useRouteError();
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  // The sale pages have their own header, footer and language.
  const saleLang = saleLangFromPath(location.pathname);

  return (
    <html lang={saleLang ? getContent(saleLang).htmlLang : "en-CA"}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2e1a0f" />
        <meta name="author" content={BUSINESS.name} />
        <meta name="geo.region" content="CA-SK" />
        <meta name="geo.placename" content={BUSINESS.address.locality} />
        <meta
          name="geo.position"
          content={`${BUSINESS.geo.latitude};${BUSINESS.geo.longitude}`}
        />
        <meta
          name="ICBM"
          content={`${BUSINESS.geo.latitude}, ${BUSINESS.geo.longitude}`}
        />
        <Meta />
        <Links />
        {/*
          Rendered here rather than via the root `meta` export: route-level
          `meta` replaces the root's, which would drop the business graph from
          every page that defines its own title.
        */}
        {saleLang ? null : <JsonLd data={siteGraph()} />}
      </head>
      <body>
        {error || saleLang ? (
          children
        ) : (
          <>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:m-3 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-slate-900"
            >
              Skip to main content
            </a>
            {isHomePage ? <ForSaleBanner /> : null}
            <Navigation />
            <main id="main">
              {children}
            </main>
            <Footer />
            <CallBar />
          </>
        )}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
