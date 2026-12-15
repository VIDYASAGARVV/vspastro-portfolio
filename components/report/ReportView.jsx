"use client";
import ChartSvg from "./ChartSvg";

const Stars = ({ n }) => (<span className="text-[#c9a24b] tracking-widest text-sm" aria-label={`${n}/5`}>{"★".repeat(n)}<span className="text-[#e3d6ad]">{"★".repeat(5 - n)}</span></span>);

function Block({ b }) {
  switch (b.t) {
    case "h": return <h3 className="rh">{b.text}</h3>;
    case "p": return <p className="rp">{b.text}</p>;
    case "ul": return <ul className="rul">{b.items.map((x, i) => (<li key={i}>{x}</li>))}</ul>;
    case "kv": return (<div className="rkv">{b.rows.map(([k, v], i) => (<div key={i}><span>{k}</span><span>{v}</span></div>))}</div>);
    case "table": return (
      <div className="overflow-x-auto"><table className="rtable"><thead><tr>{b.head.map((h, i) => (<th key={i}>{h}</th>))}</tr></thead>
        <tbody>{b.rows.map((r, i) => (<tr key={i}>{r.map((c, j) => (<td key={j}>{c}</td>))}</tr>))}</tbody></table></div>);
    case "call": return (<div className={`rcall ${b.tone}`}><b>{b.title}</b><p>{b.text}</p></div>);
    case "cards": return b.items.map((c, i) => (
      <div className="rcard" key={i}>
        <div className="flex items-center justify-between gap-3"><b className="text-[15px] text-[#1b1a40]">{c.title}</b><Stars n={c.stars} /></div>
        <p className="text-[11px] text-[#6b678f] mt-1">{c.per}</p>
        <div className="mt-1">{c.chips.map((x, j) => (<span key={j} className={`rchip l${x.level}`}>{x.label}</span>))}</div>
        <p className="rp">{c.text}</p>
      </div>));
    default: return null;
  }
}

function PageBody({ blocks }) {
  const out = []; let group = [];
  const flush = () => {
    if (!group.length) return;
    out.push(<div key={`g${out.length}`} className={`grid gap-4 my-2 ${group.length > 1 ? "grid-cols-1 sm:grid-cols-2" : ""}`}>
      {group.map((c, i) => (<figure key={i}><figcaption className="rh text-center !mt-2">{c.title}</figcaption><ChartSvg style={c.style} cells={c.cells} asc={c.asc} /></figure>))}</div>);
    group = [];
  };
  blocks.forEach((b, i) => { if (b.t === "chart") group.push(b); else { flush(); out.push(<Block key={i} b={b} />); } });
  flush();
  return out;
}

export default function ReportView({ report }) {
  const N = report.pages.length;
  return (
    <div className="report">
      {report.pages.map((pg, i) => pg.type === "cover" ? (
        <section key={i} className="rpage rcover" style={{ padding: 28 }}>
          <div className="text-center pt-4 pb-6">
            <p className="text-[#C9A24B] text-3xl">ॐ</p>
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-[#C9A24B] mt-2">{pg.cover.brand}</p>
            <h1 className="mt-6 text-2xl sm:text-3xl font-bold leading-snug">{pg.cover.heading}</h1>
            <p className="mt-6 text-2xl text-[#E7CD8A] font-semibold">{pg.cover.name}</p>
            <span className="inline-block mt-4 px-4 py-1 rounded-full border border-[#C9A24B] text-[#E7CD8A] text-xs">{pg.cover.plan}</span>
          </div>
          <div className="rkv">{pg.cover.rows.map(([k, v], j) => (<div key={j}><span>{k}</span><span>{v}</span></div>))}</div>
          <p className="text-center text-xs text-[#b9b4de] mt-8">{pg.cover.prepared}</p>
        </section>
      ) : (
        <section key={i} className="rpage">
          <div className="rpage-head"><span>{report.brand}</span><span>{pg.title}</span></div>
          <h2 className="rtitle">{pg.title}</h2>
          <PageBody blocks={pg.blocks} />
          <div className="rpage-foot"><span>{report.name}</span><span>{report.labels.page} {i + 1} {report.labels.of} {N}</span></div>
        </section>
      ))}
    </div>
  );
}
