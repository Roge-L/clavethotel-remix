import type { LinksFunction, MetaFunction } from "react-router";
import { Link } from "react-router";
import { BUTTON, H2 } from "~/components/theme";
import { BUSINESS, LOWEST_RATE, ROOMS, formatRate } from "~/data/site";
import { buildMeta } from "~/lib/seo";

export const meta: MetaFunction = ({ location }) =>
  buildMeta({
    title: `Motel in Clavet, SK — 15 Minutes from Saskatoon`,
    description: `Clean, comfortable rooms from ${formatRate(
      LOWEST_RATE
    )} a night, 15 minutes from Saskatoon. On-site café, bar and liquor store. Call ${
      BUSINESS.telephoneDisplay
    } to book.`,
    pathname: location.pathname,
  });

export const links: LinksFunction = () => [
  // The hero is the LCP element on the home page.
  {
    rel: "preload",
    as: "image",
    href: "/theme/prairie-1800.webp",
    imageSrcSet:
      "/theme/prairie-900.webp 900w, /theme/prairie-1800.webp 1800w",
    imageSizes: "100vw",
    fetchPriority: "high",
  },
];

const DOORS = [
  {
    to: "/book",
    name: "Rooms",
    detail: `Clean rooms from ${formatRate(LOWEST_RATE)} a night`,
    art: "/theme/rooms.webp",
    colour: "bg-prairie text-white",
  },
  {
    to: "/events",
    name: "Bar",
    detail: "Cold drinks, pool, VLTs and a patio",
    art: "/theme/bar.webp",
    colour: "bg-barn text-white",
  },
  {
    to: "/liquor-store",
    name: "Liquor Store",
    detail: "On site, open Monday to Saturday",
    art: "/theme/liquor.webp",
    colour: "bg-wheat text-timber",
  },
];

export default function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[34rem] flex-col items-center justify-center overflow-hidden px-4 pb-32 pt-12 md:min-h-[42rem]">
        <img
          src="/theme/prairie-1800.webp"
          srcSet="/theme/prairie-900.webp 900w, /theme/prairie-1800.webp 1800w"
          sizes="100vw"
          alt=""
          width={1800}
          height={1000}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/25 to-transparent" />
        <div className="relative text-center text-white">
          <h1 className="font-display text-[2.6rem] leading-tight md:text-7xl">
            {BUSINESS.name}
          </h1>
          <p className="mt-3 text-lg md:text-xl">
            {BUSINESS.tagline}, 15 minutes from Saskatoon
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={`tel:${BUSINESS.telephone}`} className={BUTTON.yellow}>
              Call to book {BUSINESS.telephoneDisplay}
            </a>
            <Link to="/book" className={BUTTON.outline}>
              See rooms and rates
            </Link>
          </div>
        </div>
      </section>

      {/* Three doors */}
      <section className="px-4 pt-12 md:pt-16">
        <ul className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {DOORS.map((door) => (
            <li key={door.to}>
              <Link
                to={door.to}
                className={`block h-full overflow-hidden rounded-md shadow-lg transition-transform hover:-translate-y-1 ${door.colour}`}
              >
                <img
                  src={door.art}
                  alt=""
                  width={800}
                  height={560}
                  className="w-full"
                />
                <span className="block px-6 pb-6 pt-1">
                  <span className="block font-display text-2xl">
                    {door.name}
                  </span>
                  <span className="mt-1 block">{door.detail}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* About */}
      <section className="px-4 py-12 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className={H2}>
              A prairie sanctuary in Clavet, where comfort meets convenience.
            </h2>
            <p className="mt-4 text-lg leading-relaxed">
              Whether you&apos;re here for work, visiting family, or just
              passing through, we offer clean, comfortable rooms at reasonable
              rates. Join us at our café and bar to experience true
              Saskatchewan hospitality.
            </p>
            <ul className="mt-6 list-disc space-y-1 pl-5 text-lg marker:text-wheat">
              <li>Free high-speed WiFi in every room</li>
              <li>15 minutes from Saskatoon on Highway 16</li>
              <li>Chinese and Western café on site</li>
            </ul>
          </div>
          <img
            src="/cover.webp"
            alt="Clavet Motor Inn at dusk on the Saskatchewan prairie"
            width={1920}
            height={1440}
            loading="lazy"
            className="w-full rounded"
          />
        </div>
      </section>

      {/* Rooms */}
      <section className="bg-white px-4 py-12 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className={H2}>Our Rooms</h2>
          <p className="mt-2 text-lg">Rates are per night and exclude GST/PST.</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ROOMS.map((room) => (
              <li key={room.slug}>
                <Link
                  to={`/book#${room.slug}`}
                  className="block h-full overflow-hidden rounded-md bg-wheat-pale hover:ring-4 hover:ring-wheat"
                >
                  <img
                    src={room.image}
                    alt={room.imageAlt}
                    width={1600}
                    height={1066}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                  <span className="block p-4">
                    <span className="block font-display text-xl leading-tight">
                      {room.name}
                    </span>
                    <span className="mt-1 block">
                      {room.beds}. Sleeps {room.occupancy}.
                    </span>
                    <span className="mt-2 block font-semibold">
                      From {formatRate(room.price)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-timber-soft">
            Room photography by{" "}
            <a
              href="https://www.johnlyrealestate.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              John Ly Real Estate
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
