import { useEffect, useState } from "react";

/** Phone-only button that stays on screen until the form itself is reached. */
export function StickyCta({ label, formId }: { label: string; formId: string }) {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const form = document.getElementById(formId);
    const hero = document.getElementById("hero-cta");
    if (!form || !hero) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        // Past the form's top counts as reached, so it stays hidden below it.
        const reached =
          entry.isIntersecting ||
          (entry.target === form && entry.boundingClientRect.top < 0);
        if (reached) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setHidden(visible.size > 0);
    });
    observer.observe(form);
    observer.observe(hero);
    return () => observer.disconnect();
  }, [formId]);

  if (hidden) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-timber p-3 md:hidden">
      <a
        href={`#${formId}`}
        className="flex min-h-12 items-center justify-center rounded-md bg-barn px-4 text-center font-bold text-white"
      >
        {label}
      </a>
    </div>
  );
}
