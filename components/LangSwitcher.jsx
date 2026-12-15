"use client";
import { useLang } from "./LangProvider";
import { LANGS } from "@/lib/i18n";

export default function LangSwitcher({ className = "" }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`inline-flex rounded-full border border-line bg-night/70 p-0.5 ${className}`} role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          title={l.label}
          className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors ${lang === l.code ? "bg-gold text-night" : "text-muted hover:text-gold"}`}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}
