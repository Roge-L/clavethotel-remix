import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, Phone, X } from "lucide-react";
import { BUTTON, InnSign } from "~/components/theme";
import { BUSINESS } from "~/data/site";

const NAV_LINKS = [
  { path: "/book", label: "Rooms" },
  { path: "/events", label: "Bar & Events" },
  { path: "/liquor-store", label: "Liquor Store" },
  { path: "/dining", label: "Café" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const links = (className: string) =>
    NAV_LINKS.map((link) => (
      <NavLink
        key={link.path}
        to={link.path}
        onClick={() => setIsOpen(false)}
        className={({ isActive }) =>
          `${className} font-bold hover:text-wheat ${
            isActive ? "text-wheat" : "text-white"
          }`
        }
      >
        {link.label}
      </NavLink>
    ));

  return (
    <header className="bg-timber bg-wood px-4">
      <nav aria-label="Main" className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-6 py-3">
          <Link to="/" onClick={() => setIsOpen(false)}>
            <InnSign size="text-lg md:text-xl" />
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            {links("inline-flex min-h-11 items-center")}
            <a href={`tel:${BUSINESS.telephone}`} className={BUTTON.yellow}>
              <Phone size={18} aria-hidden="true" />
              {BUSINESS.telephoneDisplay}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="flex h-12 w-12 items-center justify-center text-white md:hidden"
          >
            {isOpen ? (
              <X size={30} aria-hidden="true" />
            ) : (
              <Menu size={30} aria-hidden="true" />
            )}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`flex-col pb-4 md:hidden ${isOpen ? "flex" : "hidden"}`}
        >
          {links("border-t border-white/20 py-3 text-xl")}
        </div>
      </nav>
    </header>
  );
}
