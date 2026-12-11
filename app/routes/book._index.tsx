import type { MetaFunction } from "react-router";
import { Phone } from "lucide-react";
import {
  BUSINESS,
  HIGHEST_RATE,
  LOWEST_RATE,
  ROOMS,
  formatRate,
} from "~/data/site";
import { buildMeta } from "~/lib/seo";
import { breadcrumbs } from "~/lib/structured-data";

export const meta: MetaFunction = ({ location }) => [
  ...buildMeta({
    title: "Book Your Stay",
    description: `Reserve a room at Clavet Motor Inn, 15 minutes from Saskatoon. Rates from ${formatRate(
      LOWEST_RATE
    )} to ${formatRate(HIGHEST_RATE)} per night plus tax. Call ${
      BUSINESS.telephoneDisplay
    } to book.`,
    pathname: location.pathname,
  }),
  { "script:ld+json": breadcrumbs([{ name: "Book Your Stay", path: "/book" }]) },
];

const POLICIES = [
  "Check-in time: After 3:00 PM",
  "Check-out time: Before 11:00 AM",
  "A $200 refundable damage deposit is required at check-in",
  "All prices are subject to applicable taxes (GST/PST)",
  "Strictly no smoking in rooms — violations subject to a $250 cleaning fee",
  "Valid government-issued ID and credit card required at check-in",
];

export default function Book() {
  return (
    <div className="min-h-screen bg-timber bg-wood px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-lg bg-wheat-pale p-5 md:p-10">
          <h1 className="mb-8 font-display text-4xl leading-tight">
            Book Your Stay
          </h1>

          <section className="mb-8">
            <h2 className="mb-4 font-display text-2xl">
              Our Rooms
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {ROOMS.map((room) => (
                <div
                  key={room.slug}
                  id={room.slug}
                  className="overflow-hidden rounded-md bg-white"
                >
                  <img
                    src={room.image}
                    alt={room.imageAlt}
                    width={1600}
                    height={1066}
                    loading="lazy"
                    className="w-full"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-bold">{room.name}</h3>
                    <p>
                      {room.beds}. Sleeps {room.occupancy}.
                    </p>
                    <p className="mt-1 font-bold text-barn">
                      From {formatRate(room.price)} a night + tax
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-8 border-t border-timber/20 pt-8">
            <h2 className="mb-4 font-display text-2xl">
              Important Information
            </h2>
            <ul className="space-y-3">
              {POLICIES.map((policy) => (
                <li key={policy} className="flex items-start">
                  <span aria-hidden="true" className="mr-2 text-barn">
                    •
                  </span>
                  {policy}
                </li>
              ))}
            </ul>
          </section>

          <div className="border-t border-timber/20 pt-8">
            <h2 className="mb-4 font-display text-2xl">
              Ready to Book?
            </h2>
            <p className="mb-6">
              Call us directly to make your reservation. Our friendly staff is
              ready to assist you.
            </p>
            <a
              href={`tel:${BUSINESS.telephone}`}
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-md bg-barn px-6 text-lg font-bold text-white hover:bg-barn-dark"
            >
              <Phone size={20} aria-hidden="true" />
              Call to Book: {BUSINESS.telephoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
