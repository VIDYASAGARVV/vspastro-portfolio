"use client";
import { useState } from "react";
import { MapPin, Search } from "lucide-react";
import { useSite } from "./LangProvider";
import { getPack } from "@/lib/i18n";
import { searchPlaces, searchOnline } from "@/lib/places";

const inp = "w-full rounded-xl bg-night/70 border border-line px-4 py-3 text-ivory placeholder:text-muted/60 focus:outline-none focus:border-gold";
// value: { q, lat, lon, tzName }
export default function PlacePicker({ value, onChange }) {
  const { lang } = useSite();
  const ui = getPack(lang).ui;
  const [sugg, setSugg] = useState([]);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (patch) => onChange({ ...value, ...patch });
  const pick = (p) => { onChange({ q: `${p.name}, ${p.region}`, lat: p.lat, lon: p.lon, tzName: p.tz }); setSugg([]); setNote(""); };
  const online = async () => {
    if (value.q.trim().length < 2) return;
    setBusy(true); setNote(ui.searching);
    try { const r = await searchOnline(value.q.trim(), lang); setSugg(r); setNote(r.length ? "" : ui.noResults); } catch (e) { setNote(ui.noResults); }
    setBusy(false);
  };
  return (
    <div className="relative">
      <div className="flex gap-2">
        <div className="relative flex-1"><MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold" />
          <input className={`${inp} pl-9`} placeholder={ui.placeHint} value={value.q} autoComplete="off" onChange={(e) => { set({ q: e.target.value }); setSugg(searchPlaces(e.target.value)); setNote(""); }} /></div>
        <button type="button" onClick={online} disabled={busy} className="rounded-xl border border-gold/50 px-3 text-gold hover:bg-gold/10" aria-label={ui.search}><Search size={16} /></button>
      </div>
      {sugg.length > 0 && (
        <ul className="absolute z-20 left-0 right-0 mt-1 rounded-xl border border-line bg-night shadow-xl max-h-60 overflow-auto">
          {sugg.map((p, i) => (<li key={i}><button type="button" onClick={() => pick(p)} className="w-full text-left px-4 py-2.5 hover:bg-elevated2 text-ivory text-sm">{p.name} <span className="text-muted">· {p.region}</span></button></li>))}
        </ul>)}
      {note && <p className="text-xs text-muted mt-1">{note}</p>}
      <div className="grid grid-cols-2 gap-2 mt-2">
        <input className={inp} inputMode="decimal" placeholder={ui.lat} value={value.lat} onChange={(e) => set({ lat: e.target.value })} />
        <input className={inp} inputMode="decimal" placeholder={ui.lon} value={value.lon} onChange={(e) => set({ lon: e.target.value })} />
      </div>
    </div>
  );
}
