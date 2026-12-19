"use client";
import { useEffect, useMemo, useState } from "react";
import { HeartHandshake, Printer, Pencil, MessageCircle, Lock } from "lucide-react";
import { useSite } from "../LangProvider";
import LangSwitcher from "../LangSwitcher";
import PlacePicker from "../PlacePicker";
import PaymentGate from "../PaymentGate";
import ReportView from "../report/ReportView";
import { getPack } from "@/lib/i18n";
import { buildChart, tzOffsetHours } from "@/lib/astro/chart";
import { compute, nameToStar, profileFromChart, profileFromStar } from "@/lib/astro/matching";
import { buildMatch } from "@/lib/report/buildMatch";
import { siteConfig, brandName, buildWhatsAppUrl } from "@/lib/site-config";

const inp = "w-full rounded-xl bg-night/70 border border-line px-4 py-3 text-ivory placeholder:text-muted/60 focus:outline-none focus:border-gold";
const blank = () => ({ name: "", date: "", time: "", place: { q: "", lat: "", lon: "", tzName: "Asia/Kolkata" }, pick: 0, nak: "", pada: "1" });

function Partner({ title, d, set, method, L }) {
  const M = L.match;
  const cands = method === "name" ? nameToStar(d.name) : [];
  const manual = method === "star" || (method === "name" && d.name.trim() && !cands.length);
  return (
    <div className="rounded-2xl border border-line bg-night/40 p-5 space-y-4">
      <h3 className="text-gold font-semibold">{title}</h3>
      <label className="block"><span className="text-sm text-muted">{M.name}</span><input className={`${inp} mt-1`} value={d.name} onChange={(e) => set({ ...d, name: e.target.value, pick: 0 })} placeholder={M.nameHint} /></label>
      {method === "birth" && (<>
        <div className="grid grid-cols-2 gap-3">
          <label className="block"><span className="text-sm text-muted">{L.ui.dob}</span><input type="date" min="1900-01-01" max={new Date().toISOString().slice(0, 10)} className={`${inp} mt-1`} value={d.date} onChange={(e) => set({ ...d, date: e.target.value })} /></label>
          <label className="block"><span className="text-sm text-muted">{L.ui.tob}</span><input type="time" className={`${inp} mt-1`} value={d.time} onChange={(e) => set({ ...d, time: e.target.value })} /></label>
        </div>
        <div><span className="text-sm text-muted">{L.ui.place}</span><div className="mt-1"><PlacePicker value={d.place} onChange={(p) => set({ ...d, place: p })} /></div></div>
      </>)}
      {method === "name" && cands.length > 0 && (
        <div><p className="text-sm text-muted">{cands.length > 1 ? M.pickStar : M.detected}</p>
          <div className="mt-2 flex flex-wrap gap-2">{cands.map((c, i) => (
            <button type="button" key={i} onClick={() => set({ ...d, pick: i })} className={`rounded-full border px-3 py-1.5 text-sm ${d.pick === i ? "border-gold bg-gold/15 text-gold" : "border-line text-muted"}`}>{c.syl} → {L.nak[c.nak]} ({c.pada})</button>))}</div></div>)}
      {manual && (<div>{method === "name" && <p className="text-sm text-muted mb-2">{M.noStar}</p>}
        <div className="grid grid-cols-[1fr_90px] gap-3">
          <select className={inp} value={d.nak} onChange={(e) => set({ ...d, nak: e.target.value })}><option value="">{M.nakL}</option>{L.nak.map((n, i) => (<option key={i} value={i}>{n}</option>))}</select>
          <select className={inp} value={d.pada} onChange={(e) => set({ ...d, pada: e.target.value })}>{[1, 2, 3, 4].map((p) => (<option key={p} value={p}>{M.padaL} {p}</option>))}</select>
        </div></div>)}
    </div>
  );
}

export default function MatchApp() {
  const { lang, f } = useSite();
  const L = getPack(lang), M = L.match, price = siteConfig.payment.matchPrice;
  const [method, setMethod] = useState("birth");
  const [boy, setBoy] = useState(blank());
  const [girl, setGirl] = useState(blank());
  const [res, setRes] = useState(null); // {m, mode}
  const [err, setErr] = useState("");
  const [paid, setPaid] = useState("");
  const key = res ? `${res.m.boy.name}|${res.m.girl.name}|${res.m.total}` : "";
  useEffect(() => { try { if (key && sessionStorage.getItem("vsp-match-paid") === key) setPaid(key); } catch (e) {} }, [key]);
  const unlocked = !!key && paid === key;
  const out = useMemo(() => (res ? buildMatch(res.m, { lang, mode: res.mode, brand: brandName(lang), style: "south" }) : null), [res, lang]);

  const profile = (d) => {
    if (method === "birth") {
      if (!d.date || !d.time) throw new Error(M.errBirth);
      const [y, m, dd] = d.date.split("-").map(Number), [hh, mm] = d.time.split(":").map(Number);
      const lat = parseFloat(d.place.lat), lon = parseFloat(d.place.lon);
      if (isNaN(lat) || isNaN(lon)) throw new Error(L.ui.errPlace);
      let tz = tzOffsetHours(d.place.tzName || "Asia/Kolkata", y, m, dd, hh, mm); if (tz === null) tz = 5.5;
      return profileFromChart(buildChart({ name: d.name.trim(), gender: "m", y, m, d: dd, hh, mm, lat, lon, tz, place: d.place.q || `${lat}, ${lon}`, today: new Date() }));
    }
    if (method === "name") {
      const c = nameToStar(d.name);
      if (c.length) { const x = c[Math.min(d.pick, c.length - 1)]; return profileFromStar(d.name.trim(), x.nak, x.pada); }
    }
    if (d.nak === "") throw new Error(M.errStar);
    return profileFromStar(d.name.trim(), +d.nak, +d.pada);
  };
  const submit = (e) => {
    e.preventDefault(); setErr("");
    if (!boy.name.trim() || !girl.name.trim()) return setErr(M.errNames);
    try { const m = compute(profile(boy), profile(girl)); setRes({ m, mode: method }); if (typeof window !== "undefined") window.scrollTo({ top: 0 }); } catch (x) { setErr(x.message); }
  };
  const unlock = () => { setPaid(key); try { sessionStorage.setItem("vsp-match-paid", key); } catch (e) {} };
  const S = out?.summary;

  if (res) return (
    <div className="report-wrap pt-24 md:pt-28 pb-28 px-3 md:px-6">
      <div className={`no-print max-w-[860px] mx-auto mb-5 flex flex-wrap items-center justify-between gap-3 ${f.body}`}>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setRes(null)} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ivory hover:border-gold"><Pencil size={15} />{L.ui.edit}</button>
          {unlocked && <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full bg-gold text-night px-4 py-2 text-sm font-semibold hover:bg-goldSoft"><Printer size={15} />{L.ui.print}</button>}
          <a target="_blank" rel="noopener noreferrer" href={buildWhatsAppUrl(`${S.boyName} & ${S.girlName}: ${S.score}/36 – ${S.title}`)} className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/60 text-[#25D366] px-4 py-2 text-sm"><MessageCircle size={15} />{L.ui.waShare}</a>
        </div>
        <LangSwitcher />
      </div>
      <div className={`no-print max-w-[860px] mx-auto rounded-3xl border border-gold/40 bg-elevated/80 p-6 md:p-8 text-center ${f.body}`}>
        <p className="text-muted">{S.boyName} ♂ &nbsp;&amp;&nbsp; {S.girlName} ♀</p>
        <p className={`${f.display} text-5xl md:text-6xl text-gold mt-3`}>{S.score}<span className="text-2xl text-muted"> / 36</span></p>
        <p className="text-sm text-muted mt-1">{M.scoreL}{S.adj !== S.score ? ` · ${M.adjL}: ${S.adj}/36` : ""} · {M.porL}: {S.por}/10</p>
        <p className={`${f.display} text-2xl text-ivory mt-4`}>{S.title}</p>
        <p className="text-muted mt-2 max-w-xl mx-auto">{S.text}</p>
        <p className="text-xs text-muted mt-3">{M.basis[res.mode]}</p>
      </div>
      {!unlocked ? (
        <div className="no-print max-w-[860px] mx-auto mt-6 space-y-6">
          <div className={`rounded-3xl border border-line bg-night/50 p-6 ${f.body}`}>
            <h3 className="text-ivory font-semibold flex items-center gap-2"><Lock size={16} className="text-gold" />{M.lockedHead}</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted list-disc ml-5">{M.lockedItems.map((x) => (<li key={x}>{x}</li>))}</ul>
          </div>
          <PaymentGate names={[S.boyName, S.girlName]} onUnlock={unlock} />
        </div>
      ) : (<div className="mt-6"><ReportView report={out.report} /></div>)}
    </div>
  );

  return (
    <div className="report-wrap pt-24 md:pt-28 pb-28 px-3 md:px-6">
      <form onSubmit={submit} className={`max-w-4xl mx-auto rounded-3xl border border-line bg-elevated/70 backdrop-blur p-6 md:p-9 ${f.body}`}>
        <div className="flex items-start justify-between gap-3"><div><h1 className={`${f.display} text-3xl md:text-4xl text-ivory flex items-center gap-3`}><HeartHandshake className="text-gold" />{M.title}</h1><p className="mt-2 text-muted">{M.sub}</p></div><LangSwitcher className="hidden sm:inline-flex" /></div>
        <p className="mt-2 text-sm text-gold">{M.lockedHead}: ₹{price}</p>
        <p className="mt-6 text-sm text-muted">{M.methodH}</p>
        <div className="mt-2 grid sm:grid-cols-3 gap-3">{["birth", "name", "star"].map((id) => (
          <button type="button" key={id} onClick={() => setMethod(id)} className={`rounded-2xl border p-4 text-left ${method === id ? "border-gold bg-gold/15" : "border-line"}`}>
            <p className="font-semibold text-ivory">{M.methods[id]}</p><p className="text-xs text-muted mt-1">{M.methodNote[id]}</p></button>))}</div>
        <div className="mt-6 grid md:grid-cols-2 gap-5">
          <Partner title={M.groom} d={boy} set={setBoy} method={method} L={L} />
          <Partner title={M.bride} d={girl} set={setGirl} method={method} L={L} />
        </div>
        {err && <p className="mt-5 rounded-xl bg-vermilion/20 border border-vermilion/50 text-ivory px-4 py-3 text-sm">{err}</p>}
        <button type="submit" className="mt-7 w-full rounded-full bg-gold text-night font-semibold py-4 hover:bg-goldSoft shadow-gold">{M.compute}</button>
      </form>
    </div>
  );
}
