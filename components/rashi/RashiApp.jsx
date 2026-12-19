"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSite } from "../LangProvider";
import BioCard from "../BioCard";
import { getPack } from "@/lib/i18n";
import { rashiForecast, weekRange, monthRange } from "@/lib/astro/rashi";
import { rashiTexts } from "@/lib/report/rashiText";

const Stars = ({ n }) => (<span className="text-gold tracking-widest" aria-label={`${n}/5`}>{"★".repeat(n)}<span className="text-line">{"★".repeat(5 - n)}</span></span>);
const CHIP = ["bg-red-500/15 text-red-300", "bg-yellow-500/15 text-yellow-200", "bg-emerald-500/15 text-emerald-300"];

export default function RashiApp() {
  const { lang, f } = useSite();
  const L = getPack(lang), R = L.rashi, t = L.t;
  const [kind, setKind] = useState("week");
  const [off, setOff] = useState(0);
  const [now, setNow] = useState(null);
  useEffect(() => { setNow(Date.now()); }, []);
  const data = useMemo(() => {
    if (!now) return null;
    const fc = rashiForecast(kind === "week" ? weekRange(off, now) : monthRange(off, now));
    return rashiTexts(fc, lang);
  }, [kind, off, now, lang]);
  const tab = (k) => `rounded-full px-5 py-2 text-sm font-semibold ${kind === k ? "bg-gold text-night" : "border border-line text-muted hover:text-gold"}`;
  return (
    <div className="pt-24 md:pt-28 pb-28 px-4 md:px-8 max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-[1fr_340px] gap-8">
        <div className={f.body}>
          <h1 className={`${f.display} text-3xl md:text-4xl text-ivory`}>{R.title}</h1>
          <p className="mt-2 text-muted">{R.sub}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button className={tab("week")} onClick={() => { setKind("week"); setOff(0); }}>{R.weekly}</button>
            <button className={tab("month")} onClick={() => { setKind("month"); setOff(0); }}>{R.monthly}</button>
            <div className="ml-auto flex items-center gap-2">
              <button onClick={() => setOff(off - 1)} className="rounded-full border border-line p-2 text-ivory hover:border-gold" aria-label={R.prev}><ChevronLeft size={16} /></button>
              <span className="text-sm text-gold min-w-[170px] text-center">{data ? data.range : "…"}</span>
              <button onClick={() => setOff(off + 1)} className="rounded-full border border-line p-2 text-ivory hover:border-gold" aria-label={R.next}><ChevronRight size={16} /></button>
            </div>
          </div>
          {data && (<>
            <p className="mt-4 text-sm text-muted">{R.basedOn.replace("{range}", data.range)}</p>
            <div className="mt-4 rounded-2xl border border-line bg-elevated/60 p-5">
              <h3 className="text-gold font-semibold">{R.events}</h3>
              {data.events.length ? <ul className="mt-2 space-y-1 text-sm text-ivory/90 list-disc ml-5">{data.events.map((e, i) => (<li key={i}>{e}</li>))}</ul> : <p className="mt-2 text-sm text-muted">{R.noEvents}</p>}
            </div>
            <div className="mt-6 grid md:grid-cols-2 gap-5">
              {data.signs.map((s) => (
                <article key={s.sign} className="rounded-2xl border border-line bg-elevated/60 p-5">
                  <div className="flex items-center justify-between gap-3"><h2 className={`${f.display} text-xl text-ivory`}>{s.name}</h2><Stars n={s.stars} /></div>
                  <p className="mt-2 text-sm text-muted">{s.intro}</p>
                  <ul className="mt-3 space-y-2">{s.areas.map((a) => (
                    <li key={a.name} className="text-sm"><span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold mr-2 ${CHIP[a.level]}`}>{a.name}</span><span className="text-ivory/90">{a.text}</span></li>))}</ul>
                  <details className="mt-3 text-sm"><summary className="cursor-pointer text-gold">{t.remedyH} · {t.luckyNo}</summary>
                    <ul className="mt-2 space-y-1.5 text-muted list-disc ml-5">{s.hi.map((x, i) => (<li key={i}>{x}</li>))}</ul>
                    <p className="mt-2 text-ivory/90">{t.luckyNo}: <b className="text-gold">{s.luckyNo}</b> · {t.luckyColor}: <b className="text-gold">{s.color}</b></p>
                    <p className="mt-1 text-muted">{s.remedy}</p></details>
                </article>))}
            </div>
            <p className="mt-6 text-xs text-muted">{R.note}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm"><span className="text-muted">{R.findSign}</span><Link href="/horoscope" className="text-gold underline">{R.getHoroscope}</Link></div>
          </>)}
        </div>
        <aside><div className="lg:sticky lg:top-28"><BioCard /></div></aside>
      </div>
    </div>
  );
}
