"use client";
import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Copy, Check, Smartphone, MessageCircle, Lock } from "lucide-react";
import { useSite } from "./LangProvider";
import { getPack } from "@/lib/i18n";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site-config";

const inp = "w-full rounded-xl bg-night/70 border border-line px-4 py-3 text-ivory placeholder:text-muted/60 focus:outline-none focus:border-gold";
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");

export default function PaymentGate({ names, onUnlock }) {
  const { lang, f } = useSite();
  const P = getPack(lang).pay, cfg = siteConfig.payment;
  const [utr, setUtr] = useState("");
  const [code, setCode] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);
  const note = encodeURIComponent("Marriage matching report");
  const upi = `upi://pay?pa=${cfg.upiId}&pn=${encodeURIComponent(cfg.payeeName)}&am=${cfg.matchPrice}&cu=INR&tn=${note}`;
  const copy = async () => { try { await navigator.clipboard.writeText(cfg.upiId); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch (e) {} };
  const submit = (e) => {
    e.preventDefault(); setErr("");
    if (showCode) { if (code.trim().toLowerCase() === cfg.unlockCode.toLowerCase()) return onUnlock(); return setErr(P.codeBad); }
    if (!/^\d{12}$/.test(utr.trim())) return setErr(P.bad);
    onUnlock();
  };
  const waUrl = buildWhatsAppUrl(fill(P.waMsg, { n: cfg.matchPrice, a: names[0], b: names[1] }) + utr);
  return (
    <form onSubmit={submit} className={`rounded-3xl border border-gold/50 bg-elevated/80 p-6 md:p-8 ${f.body}`}>
      <div className="flex items-center gap-3"><Lock className="text-gold" size={20} /><h3 className={`${f.display} text-2xl text-ivory`}>{P.title}</h3></div>
      <p className="mt-2 text-muted">{fill(P.lead, { n: cfg.matchPrice })}</p>
      <div className="mt-6 grid md:grid-cols-[220px_1fr] gap-6 items-center">
        <div className="mx-auto bg-white p-3 rounded-2xl w-fit"><QRCodeSVG value={upi} size={190} level="M" /><p className="text-center text-xs text-neutral-600 mt-2">₹{cfg.matchPrice}</p></div>
        <div>
          <p className="text-sm text-gold">{P.scan}</p>
          <p className="text-sm text-muted mt-3">{P.or}</p>
          <div className="mt-1 flex items-center gap-2">
            <code className="flex-1 rounded-xl bg-night/70 border border-line px-4 py-3 text-ivory break-all">{cfg.upiId}</code>
            <button type="button" onClick={copy} className="rounded-xl border border-gold/50 text-gold px-3 py-3 flex items-center gap-1 text-sm">{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? P.copied : P.copy}</button>
          </div>
          <a href={upi} className="md:hidden mt-3 flex items-center justify-center gap-2 rounded-full bg-gold text-night py-3 font-semibold"><Smartphone size={16} />{P.open}</a>
        </div>
      </div>
      <div className="mt-6">
        {!showCode ? (<><p className="text-sm text-muted">{P.after}</p><input className={`${inp} mt-2`} inputMode="numeric" maxLength={12} placeholder={P.utr} value={utr} onChange={(e) => setUtr(e.target.value.replace(/\D/g, ""))} /></>)
          : (<input className={inp} placeholder={P.code} value={code} onChange={(e) => setCode(e.target.value)} />)}
        {err && <p className="mt-2 text-sm text-vermilion">{err}</p>}
        <button type="submit" className="mt-4 w-full rounded-full bg-gold text-night font-semibold py-3.5 hover:bg-goldSoft">{P.unlock}</button>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <button type="button" onClick={() => { setShowCode(!showCode); setErr(""); }} className="text-gold underline">{P.code}</button>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#25D366]"><MessageCircle size={15} />{P.wa}</a>
        </div>
        <p className="mt-3 text-xs text-muted">{P.note}</p>
      </div>
    </form>
  );
}
