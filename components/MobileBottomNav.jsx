"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Home, Sparkles, Phone, HeartHandshake, CalendarDays } from "lucide-react";
import { useSite } from "./LangProvider";

const ITEMS = [
  { id: "home", href: "/#home", key: "home", Icon: Home },
  { id: "rashi", href: "/rashi-phalalu", key: "rashi", Icon: CalendarDays },
  { id: "horoscope", href: "/horoscope", key: "horoscope", Icon: Sparkles, hot: true },
  { id: "match", href: "/matching", key: "match", Icon: HeartHandshake },
  { id: "footer", href: "/#footer", key: "contact", Icon: Phone },
];

export default function MobileBottomNav() {
  const { s, f } = useSite();
  const path = usePathname();
  const [active, setActive] = useState("home");
  useEffect(() => {
    if (path !== "/") return;
    const els = ["home", "footer"].map((i) => document.getElementById(i)).filter(Boolean);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -50% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [path]);
  const cur = path === "/horoscope" ? "horoscope" : path === "/matching" ? "match" : path === "/rashi-phalalu" ? "rashi" : active;
  return (
    <nav className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 bg-elevated/95 backdrop-blur border-t border-line" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <ul className="flex items-stretch justify-between px-1">
        {ITEMS.map(({ id, href, key, Icon, hot }) => {
          const on = cur === id;
          return (
            <li key={id} className="flex-1">
              <Link href={href} className="flex flex-col items-center justify-center gap-1 py-2.5 relative">
                {on && <span className="absolute top-0 inset-x-4 h-0.5 bg-gold rounded-full" />}
                {hot ? (
                  <span className={`-mt-6 w-12 h-12 rounded-full flex items-center justify-center border-2 border-night shadow-gold ${on ? "bg-goldSoft" : "bg-gold"}`}><Icon size={22} className="text-night" strokeWidth={2.2} /></span>
                ) : (<Icon size={20} strokeWidth={on ? 2.4 : 1.8} className={on ? "text-gold" : "text-muted"} />)}
                <span className={`${f.body} text-[10px] leading-none ${on ? "text-gold" : "text-muted"}`}>{s.bottom[key]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
