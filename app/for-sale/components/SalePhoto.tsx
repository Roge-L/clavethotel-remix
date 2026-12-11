import { SALE_PHOTOS } from "../photos";

/** See `photos.ts` for how a missing photo is handled. */
export function SalePhoto({
  name,
  alt,
}: {
  name: keyof typeof SALE_PHOTOS;
  alt: string;
}) {
  const src = SALE_PHOTOS[name];

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        width={960}
        height={540}
        loading="lazy"
        decoding="async"
        className="aspect-video w-full object-cover"
      />
    );
  }

  if (!import.meta.env.DEV) return null;

  return (
    <div className="flex aspect-video w-full flex-col items-center justify-center border-2 border-dashed border-timber-soft bg-white p-4 text-center text-sm text-timber-soft">
      <strong>New photo needed</strong>
      {alt}
    </div>
  );
}
