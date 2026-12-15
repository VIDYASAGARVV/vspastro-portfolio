"use client";
import { useEffect, useMemo, useState } from "react";
import { Printer, Pencil, MessageCircle } from "lucide-react";
import { useSite } from "../LangProvider";
import LangSwitcher from "../LangSwitcher";
import BirthForm from "./BirthForm";
import ReportView from "./ReportView";
import { buildReport } from "@/lib/report/build";
import { getPack } from "@/lib/i18n";
import { brandName, buildWhatsAppUrl } from "@/lib/site-config";

export default function HoroscopeApp() {
  const { lang, f } = useSite();
  const [state, setState] = useState(null); // {chart, plan, style, form}
  const [style, setStyle] = useState("south");
  const [initPlan, setInitPlan] = useState("basic");
  useEffect(() => {
    try { const p = new URLSearchParams(window.location.search).get("plan"); if (["basic", "premium", "plus"].includes(p)) setInitPlan(p); } catch (e) {}
  }, []);
  const report = useMemo(
    () => (state ? buildReport(state.chart, { lang, tier: state.plan, style, brand: brandName(lang) }) : null),
    [state, lang, style]
  );
  const L = getPack(lang), ui = L.ui;
  const generate = (r) => { setState(r); setStyle(r.style); if (typeof window !== "undefined") window.scrollTo({ top: 0 }); };
  const wa = () => {
    const c = state.chart;
    const msg = ui.waMsg.replace("{lagna}", L.sign[c.lagnaSign]).replace("{moon}", L.sign[c.moon.sign]).replace("{nak}", L.nak[c.moon.nak]);
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };
  return (
    <div className="report-wrap pt-24 md:pt-28 pb-28 px-3 md:px-6">
      {!state ? (
        <BirthForm key={initPlan} initial={{ plan: initPlan }} onGenerate={generate} />
      ) : (
        <>
          <div className={`no-print max-w-[860px] mx-auto mb-5 flex flex-wrap items-center justify-between gap-3 ${f.body}`}>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setState(null)} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ivory hover:border-gold"><Pencil size={15} />{ui.edit}</button>
              <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full bg-gold text-night px-4 py-2 text-sm font-semibold hover:bg-goldSoft"><Printer size={15} />{ui.print}</button>
              <button onClick={wa} className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/60 text-[#25D366] px-4 py-2 text-sm hover:bg-[#25D366]/10"><MessageCircle size={15} />{ui.waShare}</button>
            </div>
            <div className="flex items-center gap-2">
              {["south", "north"].map((s) => (<button key={s} onClick={() => setStyle(s)} className={`rounded-full px-3 py-1.5 text-xs border ${style === s ? "border-gold text-gold" : "border-line text-muted"}`}>{s === "south" ? ui.south : ui.north}</button>))}
              <LangSwitcher />
            </div>
          </div>
          <p className={`no-print max-w-[860px] mx-auto mb-4 text-xs text-muted ${f.body}`}>{report.pages.length} {ui.pages} · {ui.pdfHint}</p>
          <ReportView report={report} />
        </>
      )}
    </div>
  );
}
