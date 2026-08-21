"use client";

import { useEffect, useState } from "react";
import { Home, User, LayoutGrid, Star, Phone } from "lucide-react";

const ITEMS = [
  { id: "home", label: "హోమ్", Icon: Home },
  { id: "about", label: "గురించి", Icon: User },
  { id: "services", label: "సేవలు", Icon: LayoutGrid },
  { id: "reviews", label: "అభిప్రాయాలు", Icon: Star },
  { id: "footer", label: "సంప్రదించండి", Icon: Phone },
];

export default function MobileBottomNav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-elevated/95 backdrop-blur border-t border-line"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="flex items-stretch justify-between px-2">
        {ITEMS.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <li key={id} className="flex-1">
              <a
                href={`#${id}`}
                className="flex flex-col items-center justify-center gap-1 py-2.5 relative"
              >
                {isActive && (
                  <span className="absolute top-0 inset-x-4 h-0.5 bg-gold rounded-full" />
                )}
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.4 : 1.8}
                  className={isActive ? "text-gold" : "text-muted"}
                />
                <span
                  className={`font-teluguBody text-[10px] leading-none ${
                    isActive ? "text-gold" : "text-muted"
                  }`}
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
