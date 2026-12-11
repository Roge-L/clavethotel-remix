import { useOutletContext } from "react-router";
import type { Lang } from "./content";
import type { SaleContent } from "./content/types";

/** Passed down by the sale pages' layout route. */
export type SaleContext = { lang: Lang; t: SaleContent };

export function useSale() {
  return useOutletContext<SaleContext>();
}
