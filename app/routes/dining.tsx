import type { MetaFunction } from "react-router";
import { BUTTON, H2, PageHero } from "~/components/theme";
import { CAFE_MENU_PDF, UBER_EATS_URL } from "~/data/site";
import { buildMeta } from "~/lib/seo";
import { breadcrumbs, cafeBusiness, withContext } from "~/lib/structured-data";

export const meta: MetaFunction = ({ location }) => [
  ...buildMeta({
    title: "Clavet Cafe — Chinese & Western Dining",
    description:
      "Chinese and Western comfort food near Saskatoon: crispy dried ribs, chow mein and bacon cheeseburgers. Dine in weekdays 11am–8pm or order on Uber Eats.",
    pathname: location.pathname,
    image: "https://www.clavethotel.com/og-image.jpg",
  }),
  { "script:ld+json": withContext(cafeBusiness()) },
  { "script:ld+json": breadcrumbs([{ name: "Dining", path: "/dining" }]) },
];

export default function Dining() {
  return (
    <>
      <PageHero
        title="Clavet Cafe"
        intro="Chinese & Western Delights"
        image="/cafe-2.webp"
        imageAlt="Dining room at Clavet Cafe"
      >
        <a
          href={CAFE_MENU_PDF}
          target="_blank"
          rel="noopener noreferrer"
          className={BUTTON.yellow}
        >
          View Menu (PDF)
        </a>
      </PageHero>

      <section className="px-4 py-12 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:items-center md:gap-12">
          <img
            src="/food-1.webp"
            alt="A spread of dishes from Clavet Cafe"
            width={1436}
            height={957}
            loading="lazy"
            className="w-full rounded border-4 border-timber"
          />
          <div>
            <h2 className={H2}>Dining at Clavet Cafe</h2>
            <p className="mt-3 text-lg leading-relaxed">
              At Clavet Cafe, we serve fresh, hearty meals that bring comfort
              food classics and bold Asian-inspired flavours to life. From
              golden, crispy dried ribs and rich bacon cheeseburgers to sizzling
              hot chow mein.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-barn px-4 py-12 text-white md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className={H2}>Hungry Now?</h2>
          <p className="mb-6 mt-3 max-w-2xl text-lg leading-relaxed">
            Get our fusion cuisine delivered straight to your door. Whether
            you&apos;re craving a quick lunch or hosting a family dinner, our
            full menu is available for delivery through Uber Eats.
          </p>
          <a
            href={UBER_EATS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={BUTTON.yellow}
          >
            Order On Uber Eats
          </a>
          <p className="mt-4">
            Delivery available 11am to 8pm Monday to Saturday
          </p>
        </div>
      </section>
    </>
  );
}
