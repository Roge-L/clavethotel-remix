import type { MetaFunction } from "react-router";
import { BUTTON, PageHero } from "~/components/theme";
import { BUSINESS } from "~/data/site";
import { buildMeta } from "~/lib/seo";
import { breadcrumbs } from "~/lib/structured-data";

export const meta: MetaFunction = ({ location }) => [
  ...buildMeta({
    title: "Liquor Store in Clavet, SK",
    description: `Liquor store at ${BUSINESS.name} in Clavet, Saskatchewan. Open Monday to Saturday, 11:00 to 23:00.`,
    pathname: location.pathname,
  }),
  {
    "script:ld+json": breadcrumbs([
      { name: "Liquor Store", path: "/liquor-store" },
    ]),
  },
];

export default function LiquorStore() {
  return (
    <PageHero
      title="Liquor Store"
      intro={`At ${BUSINESS.name}, ${BUSINESS.address.street}, ${BUSINESS.address.locality}. Open Monday to Saturday, 11:00 to 23:00.`}
      image="/sale/exterior-1140.webp"
      imageAlt="The liquor store at Clavet Motor Inn"
    >
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${BUSINESS.geo.latitude},${BUSINESS.geo.longitude}`}
        target="_blank"
        rel="noopener noreferrer"
        className={BUTTON.yellow}
      >
        Get directions
      </a>
    </PageHero>
  );
}
