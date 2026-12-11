import { Phone } from "lucide-react";
import { BUSINESS } from "~/data/site";

/** Phones only: booking is by phone, so calling is always one tap away. */
export function CallBar() {
  return (
    <>
      <div className="h-[4.5rem] bg-timber md:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 bg-timber p-3 md:hidden">
        <a
          href={`tel:${BUSINESS.telephone}`}
          className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-wheat font-semibold text-timber"
        >
          <Phone size={20} aria-hidden="true" />
          Call to book {BUSINESS.telephoneDisplay}
        </a>
      </div>
    </>
  );
}
