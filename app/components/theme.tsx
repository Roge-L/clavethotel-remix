/** The painted-sign look shared by every page. */

export const BUTTON = {
  yellow:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-wheat px-6 py-2 text-center font-bold text-timber hover:brightness-105",
  red: "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-barn px-6 py-2 text-center font-bold text-white hover:bg-barn-dark",
};

export const H2 = "font-display text-3xl leading-tight md:text-4xl md:leading-tight";

/** The inn's sign, drawn in type so it stays sharp. `size` scales all of it. */
export function InnSign({ size }: { size: string }) {
  return (
    <span
      className={`inline-block rounded-[0.5em] bg-wheat-pale p-[0.14em] leading-none ${size}`}
    >
      <span className="flex flex-col items-center rounded-[0.4em] border-[0.1em] border-wheat bg-barn px-[0.7em] pb-[0.35em] pt-[0.3em]">
        <span className="-rotate-3 font-script text-[1.25em] text-wheat">
          Clavet
        </span>{" "}
        <span className="whitespace-nowrap font-display text-wheat-pale">
          Motor Inn
        </span>
      </span>
    </span>
  );
}

/** Wood band with a heading and a framed photo, at the top of inner pages. */
export function PageHero({
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-timber bg-wood px-4 pb-12 pt-4 text-white md:pb-16 md:pt-8">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="font-display text-4xl leading-tight text-wheat md:text-6xl md:leading-tight">
            {title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed">{intro}</p>
          {children ? (
            <div className="mt-6 flex flex-wrap gap-3">{children}</div>
          ) : null}
        </div>
        <img
          src={image}
          alt={imageAlt}
          width={1280}
          height={852}
          fetchPriority="high"
          className="w-full rounded border-4 border-wheat-pale object-cover"
        />
      </div>
    </section>
  );
}
