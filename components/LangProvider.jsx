"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { SITE } from "@/lib/i18n/site";
import { fontsFor } from "@/lib/fonts";

const Ctx = createContext({ lang: "te", setLang: () => {} });

export function LangProvider({ children }) {
  const [lang, setL] = useState("te");
  useEffect(() => {
    try {
      const s = localStorage.getItem("vsp-lang");
      if (s === "te" || s === "en" || s === "hi") setL(s);
    } catch (e) {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (l) => { setL(l); try { localStorage.setItem("vsp-lang", l); } catch (e) {} };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
export function useSite() {
  const { lang, setLang } = useContext(Ctx);
  return { lang, setLang, s: SITE[lang], f: fontsFor(lang) };
}
