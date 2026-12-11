import type { MetaFunction } from "react-router";
import { BUTTON, H2, PageHero } from "~/components/theme";
import { BUSINESS } from "~/data/site";
import { buildMeta } from "~/lib/seo";
import { barBusiness, breadcrumbs, withContext } from "~/lib/structured-data";

export const meta: MetaFunction = ({ location }) => [
  ...buildMeta({
    title: "Clavet Bar — Events & Entertainment",
    description:
      "VLTs, a full-sized pool table and a spacious outdoor patio at Clavet Bar, minutes from Saskatoon. Book the space for private events by calling " +
      BUSINESS.telephoneDisplay +
      ".",
    pathname: location.pathname,
  }),
  { "script:ld+json": withContext(barBusiness()) },
  { "script:ld+json": breadcrumbs([{ name: "Events", path: "/events" }]) },
];

const FEATURES = [
  {
    title: "VLTs",
    image: "/vlt-1.webp",
    imageAlt: "Video lottery terminals in the Clavet Bar",
    text: "Join us for VLT gaming in our welcoming bar area. Our modern machines and friendly service ensure a comfortable gaming experience, with complimentary beverages available for players. Whether you're a regular or new to VLTs, stop by and try your luck.",
  },
  {
    title: "Pool Table",
    image: "/pool-table.webp",
    imageAlt: "Full-sized pool table in the Clavet Bar",
    text: "Test your skills at our full-sized pool table. In our spacious bar area, it's the perfect spot to enjoy a friendly game with drinks and good company. Our well-maintained table and relaxed atmosphere make for an enjoyable experience any time of day.",
  },
];

export default function Events() {
  return (
    <>
      <PageHero
        title="Clavet Bar"
        intro="Events & Entertainment"
        image="/bar-1.webp"
        imageAlt="The bar at Clavet Motor Inn"
      >
        <a href={`tel:${BUSINESS.telephone}`} className={BUTTON.yellow}>
          Call to Reserve: {BUSINESS.telephoneDisplay}
        </a>
      </PageHero>

      <section className="px-4 py-12 md:py-20">
        <div className="mx-auto max-w-6xl space-y-12 md:space-y-20">
          {FEATURES.map((feature, index) => (
            <div
              key={feature.title}
              className="grid gap-6 md:grid-cols-2 md:items-center md:gap-12"
            >
              <img
                src={feature.image}
                alt={feature.imageAlt}
                width={1280}
                height={852}
                loading="lazy"
                className={`w-full rounded border-4 border-timber ${
                  index % 2 ? "md:order-last" : ""
                }`}
              />
              <div>
                <h2 className={H2}>{feature.title}</h2>
                <p className="mt-3 text-lg leading-relaxed">{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-prairie px-4 py-12 text-white md:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className={H2}>Book an Event</h2>
            <p className="mb-6 mt-3 text-lg leading-relaxed">
              Enjoy fresh air from our spacious outdoor patio. Perfect for meals
              or drinks with friends, our comfortable outdoor space makes any
              visit special. Open during good weather, our patio offers a
              relaxing spot to unwind.
            </p>
            <a href={`tel:${BUSINESS.telephone}`} className={BUTTON.yellow}>
              Call to Reserve: {BUSINESS.telephoneDisplay}
            </a>
          </div>
          <img
            src="/bar-2.webp"
            alt="Seating in the Clavet Bar lounge"
            width={1280}
            height={851}
            loading="lazy"
            className="w-full rounded border-4 border-wheat-pale"
          />
        </div>
      </section>
    </>
  );
}
