"use client";
import { useState } from "react";
import { MapPin, Search, Sparkles } from "lucide-react";
import { useSite } from "../LangProvider";
import { getPack } from "@/lib/i18n";
import { buildChart, tzOffsetHours } from "@/lib/astro/chart";
import { searchPlaces, searchOnline } from "@/lib/places";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site-config";

const inp = "w-full rounded-xl bg-night/70 border border-line px-4 py-3 text-ivory placeholder:text-muted/60 focus:outline-none focus:border-gold";
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");

export default function BirthForm({ initial, onGenerate }) {
  const { lang, f } = useSite();
  const ui = getPack(lang).ui, P = siteConfig.report.prices;
  const [name, setName] = useState(initial?.name || "");
  const [gender, setGender] = useState(initial?.gender || "m");
  const [date, setDate] = useState(initial?.date || "");
  const [time, setTime] = useState(initial?.time || "");
  const [q, setQ] = useState(initial?.q || "");
  const [sugg, setSugg] = useState([]);
  const [lat, setLat] = useState(initial?.lat ?? "");
  const [lon, setLon] = useState(initial?.lon ?? "");
  const [tz, setTz] = useState(initial?.tz ?? "5.5");
  const [tzName, setTzName] = useState(initial?.tzName ?? "Asia/Kolkata");
  const [tzManual, setTzManual] = useState(false);
  const [plan, setPlan] = useState(initial?.plan || "basic");
  const [code, setCode] = useState("");
  const [style, setStyle] = useState(initial?.style || "south");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const today = new Date().toISOString().slice(0, 10);
  const age = date ? (Date.now() - new Date(date).getTime()) / (365.25 * 86400000) : null;

  const pick = (p) => { setQ(`${p.name}, ${p.region}`); setLat(p.lat); setLon(p.lon); setTzName(p.tz); setTzManual(false); if (p.tz === "Asia/Kolkata") setTz("5.5"); setSugg([]); setNote(""); };
  const onQ = (v) => { setQ(v); setSugg(searchPlaces(v)); setNote(""); };
  const online = async () => {
    if (q.trim().length < 2) return;
    setBusy(true); setNote(ui.searching);
    try { const r = await searchOnline(q.trim(), lang); setSugg(r); setNote(r.length ? "" : ui.noResults); } catch (e) { setNote(ui.noResults); }
    setBusy(false);
  };
  const locked = !siteConfig.report.openAccess && plan !== "basic" && code.trim() !== siteConfig.report.unlockCode;

  const submit = (e) => {
    e.preventDefault(); setErr("");
    if (!name.trim()) return setErr(ui.errName);
    if (!date || isNaN(new Date(date).getTime())) return setErr(ui.errDob);
    const [y, m, d] = date.split("-").map(Number);
    if (Date.UTC(y, m - 1, d) > Date.now()) return setErr(ui.errFuture);
    if (!time) return setErr(ui.errTime);
    const la = parseFloat(lat), lo = parseFloat(lon);
    if (isNaN(la) || isNaN(lo) || Math.abs(la) > 89 || Math.abs(lo) > 180) return setErr(ui.errPlace);
    if (locked) return setErr(ui.locked);
    const [hh, mm] = time.split(":").map(Number);
    let z = parseFloat(tz);
    if (!tzManual && tzName) { const o = tzOffsetHours(tzName, y, m, d, hh, mm); if (o !== null) z = o; }
    if (isNaN(z)) z = 5.5;
    const chart = buildChart({ name: name.trim(), gender, y, m, d, hh, mm, lat: la, lon: lo, tz: z, place: q.trim() || `${la.toFixed(2)}, ${lo.toFixed(2)}`, today: new Date() });
    onGenerate({ chart, plan, style, form: { name, gender, date, time, q, lat, lon, tz, tzName, plan, style } });
  };
  const orderUrl = buildWhatsAppUrl(fill(ui.waOrder, { plan: ui.plans[plan].name, name, dob: date, place: q }));
  const priceOf = (id) => (id === "basic" ? ui.free : `Rs. ${P[id].price}`);

  return (
    <form onSubmit={submit} className={`max-w-3xl mx-auto rounded-3xl border border-line bg-elevated/70 backdrop-blur p-6 md:p-9 ${f.body}`}>
      <h1 className={`${f.display} text-3xl md:text-4xl text-ivory`}>{ui.formTitle}</h1>
      <p className="mt-2 text-muted">{ui.formSub}</p>
      {age !== null && !isNaN(age) && age >= 0 && <p className="mt-3 text-sm text-gold">{age >= 18 ? ui.adultNote : ui.kidNote}</p>}

      <div className="mt-7 grid md:grid-cols-2 gap-5">
        <label className="block md:col-span-2"><span className="text-sm text-muted">{ui.name}</span><input className={`${inp} mt-1`} value={name} onChange={(e) => setName(e.target.value)} /></label>
        <div className="md:col-span-2 flex gap-3">
          {[["m", ui.male], ["f", ui.female]].map(([v, l]) => (
            <button type="button" key={v} onClick={() => setGender(v)} className={`flex-1 rounded-xl border px-4 py-3 ${gender === v ? "border-gold bg-gold/15 text-gold" : "border-line text-muted"}`}>{l}</button>))}
        </div>
        <label className="block"><span className="text-sm text-muted">{ui.dob}</span><input type="date" min="1900-01-01" max={today} className={`${inp} mt-1`} value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <label className="block"><span className="text-sm text-muted">{ui.tob}</span><input type="time" className={`${inp} mt-1`} value={time} onChange={(e) => setTime(e.target.value)} /></label>

        <div className="md:col-span-2 relative">
          <span className="text-sm text-muted">{ui.place}</span>
          <div className="flex gap-2 mt-1">
            <div className="relative flex-1"><MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold" />
              <input className={`${inp} pl-9`} placeholder={ui.placeHint} value={q} onChange={(e) => onQ(e.target.value)} autoComplete="off" /></div>
            <button type="button" onClick={online} disabled={busy} className="rounded-xl border border-gold/50 px-4 text-gold text-sm flex items-center gap-2 hover:bg-gold/10"><Search size={15} /><span className="hidden sm:inline">{ui.search}</span></button>
          </div>
          {sugg.length > 0 && (
            <ul className="absolute z-20 left-0 right-0 mt-1 rounded-xl border border-line bg-night shadow-xl max-h-64 overflow-auto">
              {sugg.map((p, i) => (<li key={i}><button type="button" onClick={() => pick(p)} className="w-full text-left px-4 py-2.5 hover:bg-elevated2 text-ivory text-sm">{p.name} <span className="text-muted">· {p.region}</span></button></li>))}
            </ul>)}
          {note && <p className="text-xs text-muted mt-1">{note}</p>}
        </div>
        <label className="block"><span className="text-sm text-muted">{ui.lat}</span><input className={`${inp} mt-1`} inputMode="decimal" value={lat} onChange={(e) => setLat(e.target.value)} /></label>
        <label className="block"><span className="text-sm text-muted">{ui.lon}</span><input className={`${inp} mt-1`} inputMode="decimal" value={lon} onChange={(e) => setLon(e.target.value)} /></label>
        <label className="block"><span className="text-sm text-muted">{ui.tz}</span><input className={`${inp} mt-1`} inputMode="decimal" value={tz} onChange={(e) => { setTz(e.target.value); setTzManual(true); }} /></label>
        <div><span className="text-sm text-muted">{ui.style}</span>
          <div className="flex gap-2 mt-1">{[["south", ui.south], ["north", ui.north]].map(([v, l]) => (
            <button type="button" key={v} onClick={() => setStyle(v)} className={`flex-1 rounded-xl border px-3 py-3 text-sm ${style === v ? "border-gold bg-gold/15 text-gold" : "border-line text-muted"}`}>{l}</button>))}</div></div>
      </div>

      <p className="mt-8 text-sm text-muted">{ui.plan}</p>
      <div className="mt-2 grid sm:grid-cols-3 gap-3">
        {["basic", "premium", "plus"].map((id) => (
          <button type="button" key={id} onClick={() => setPlan(id)} className={`rounded-2xl border p-4 text-left ${plan === id ? "border-gold bg-gold/15" : "border-line"}`}>
            <p className="font-semibold text-ivory">{ui.plans[id].name}</p>
            <p className="text-gold text-lg">{priceOf(id)}</p>
            <p className="text-xs text-muted mt-1">{id === "basic" ? 10 : id === "premium" ? 30 : 50}+ {ui.pages}</p>
          </button>))}
      </div>
      {!siteConfig.report.openAccess && plan !== "basic" && (
        <div className="mt-4"><label className="block"><span className="text-sm text-muted">{ui.code}</span><input className={`${inp} mt-1`} value={code} onChange={(e) => setCode(e.target.value)} /></label>
          <p className="text-xs text-muted mt-1">{ui.codeHint}</p>
          <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-sm text-gold underline">{ui.orderWa}</a></div>)}

      {err && <p className="mt-5 rounded-xl bg-vermilion/20 border border-vermilion/50 text-ivory px-4 py-3 text-sm">{err}</p>}
      <button type="submit" className="mt-7 w-full rounded-full bg-gold text-night font-semibold py-4 hover:bg-goldSoft transition-colors shadow-gold flex items-center justify-center gap-2"><Sparkles size={18} />{ui.generate}</button>
    </form>
  );
}
