import { BUSINESS } from "~/data/site";

export const BUTTON = {
  yellow:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-wheat px-6 py-2 text-center font-semibold text-timber hover:brightness-105",
  outline:
    "inline-flex min-h-12 items-center justify-center rounded-md border border-white/70 px-6 py-2 text-center font-semibold text-white hover:bg-white/10",
  red: "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-barn px-6 py-2 text-center font-semibold text-white hover:bg-barn-dark",
};

export const H2 = "font-display text-3xl leading-tight md:text-4xl md:leading-tight";

/** The inn's name, as the logo in page headers. */
export function Wordmark() {
  return (
    <span className="font-display text-xl text-wheat-pale sm:text-2xl">
      {BUSINESS.name}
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
          <h1 className="font-display text-4xl leading-tight md:text-5xl md:leading-tight">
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
          className="w-full rounded object-cover"
        />
      </div>
    </section>
  );
}
