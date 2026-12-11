/**
 * Photos on the sale pages. A `null` is waiting for a new photo: it shows as a
 * marked spot under `npm run dev` and is left out of the real build, so the
 * placeholder can't reach a buyer. To fill one, put a 16:9 .webp in
 * `public/sale/` and write its path here.
 */
export const SALE_PHOTOS: Record<
  "bar" | "motel" | "liquor" | "newFloor",
  string | null
> = {
  bar: "/sale/pool-table.webp",
  motel: null,
  liquor: null,
  newFloor: null,
};
