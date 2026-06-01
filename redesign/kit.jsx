/* Shared building blocks for the full set of admin screens. */

// Row of KPI cards
function StatStrip({ items }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((it, i) => (
        <KpiCard key={i} label={it.label} value={it.value} delta={it.delta} deltaDir={it.deltaDir || 'up'} spark={it.spark} accent={it.accent || '#2B4C7E'} sparkColor={it.sparkColor || it.accent || '#2B4C7E'} />
      ))}
    </div>
  );
}

// Generic data table. columns: [{key, label, align, w, render(row)}]
function DataTable({ columns, rows, onRow, selectable, sel, setSel, rowKey = (r) => r.id, empty }) {
  const allOn = selectable && rows.length > 0 && rows.every((r) => sel.includes(rowKey(r)));
  const toggle = (id) => setSel(sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id]);
  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-100 bg-zinc-50/40 text-left text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
              {selectable && <th className="w-10 px-4 py-3"><input type="checkbox" checked={allOn} onChange={() => setSel(allOn ? [] : rows.map(rowKey))} className="h-4 w-4 accent-[#2B4C7E]" /></th>}
              {columns.map((c) => <th key={c.key} className={cx('px-3 py-3 font-semibold first:pl-5 last:pr-5', c.align === 'right' && 'text-right', c.align === 'center' && 'text-center')} style={{ width: c.w }}>{c.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr><td colSpan={columns.length + (selectable ? 1 : 0)}>{empty || <EmptyState icon="inbox" title="Aucun resultat" />}</td></tr>
            ) : rows.map((r) => {
              const id = rowKey(r);
              const on = selectable && sel.includes(id);
              return (
                <tr key={id} className={cx('border-b border-zinc-50 transition-colors', onRow && 'cursor-pointer', on ? 'bg-brand-skyTint' : onRow ? 'hover:bg-brand-skyTint' : 'hover:bg-zinc-50/60')} onClick={onRow ? () => onRow(r) : undefined}>
                  {selectable && <td className="px-4 py-2.5" onClick={(e) => e.stopPropagation()}><input type="checkbox" checked={on} onChange={() => toggle(id)} className="h-4 w-4 accent-[#2B4C7E]" /></td>}
                  {columns.map((c) => <td key={c.key} className={cx('px-3 py-2.5 first:pl-5 last:pr-5', c.align === 'right' && 'text-right tabular-nums', c.align === 'center' && 'text-center', c.mono && 'font-mono text-[12px] text-zinc-500')}>{c.render ? c.render(r) : r[c.key]}</td>)}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

// Segmented filter pills
function FilterPills({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-0.5">
      {options.map((o) => (
        <button key={o.value} onClick={() => onChange(o.value)}
          className={cx('inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12px] font-medium transition-colors', value === o.value ? 'bg-white text-zinc-900 shadow-soft' : 'text-zinc-500 hover:text-zinc-800')}>
          {o.label}{o.n != null && <span className={cx('rounded-full px-1.5 text-[10px]', value === o.value ? 'bg-zinc-100 text-zinc-500' : 'bg-zinc-200/70 text-zinc-500')}>{o.n}</span>}
        </button>
      ))}
    </div>
  );
}

// Underline tabs
function SectionTabs({ tabs, value, onChange }) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-1 border-b border-zinc-200">
      {tabs.map((t) => (
        <button key={t.value} disabled={t.soon} onClick={() => !t.soon && onChange(t.value)}
          className={cx('relative -mb-px flex items-center gap-1.5 px-3.5 py-2.5 text-[13px] font-medium transition-colors', t.soon ? 'cursor-default text-zinc-300' : value === t.value ? 'text-brand-navy' : 'text-zinc-500 hover:text-zinc-800')}>
          {t.label}{t.n != null && <span className="rounded-full bg-zinc-100 px-1.5 text-[10px] text-zinc-500">{t.n}</span>}
          {value === t.value && !t.soon && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand-navy" />}
        </button>
      ))}
    </div>
  );
}

// Pill tag with arbitrary color
function Tag({ children, color = '#2B4C7E', soft = true, dot }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium" style={{ background: soft ? color + '1f' : color, color: soft ? color : '#fff' }}>{dot && <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />}{children}</span>;
}

function SevTag({ sev, lang }) {
  const m = { high: ['#FF183F', lang === 'fr' ? 'Critique' : 'Critical'], med: ['#FF9A01', lang === 'fr' ? 'Moyen' : 'Medium'], low: ['#45B39D', lang === 'fr' ? 'Faible' : 'Low'] };
  const c = m[sev] || m.low; return <Tag color={c[0]} dot>{c[1]}</Tag>;
}

// Simple vertical bar chart
function BarChart({ data, color = '#2B4C7E', height = 160, labels }) {
  const max = Math.max(...data) || 1;
  return (
    <div className="flex items-end gap-1.5" style={{ height }}>
      {data.map((v, i) => (
        <div key={i} className="group flex flex-1 flex-col items-center justify-end gap-1">
          <div className="w-full rounded-t-[3px] transition-all" style={{ height: `${(v / max) * (height - 22)}px`, background: color, opacity: 0.25 + 0.75 * (v / max) }} />
          {labels && <span className="text-[9px] text-zinc-400">{labels[i]}</span>}
        </div>
      ))}
    </div>
  );
}

// Donut
function Donut({ segments, size = 132, thickness = 16, center }) {
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  let acc = 0; const r = (size - thickness) / 2; const c = 2 * Math.PI * r;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#EEF2F7" strokeWidth={thickness} />
        {segments.map((s, i) => {
          const len = (s.value / total) * c; const off = (acc / total) * c; acc += s.value;
          return <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.color} strokeWidth={thickness} strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-off} strokeLinecap="butt" />;
        })}
      </svg>
      {center && <div className="absolute inset-0 grid place-items-center text-center">{center}</div>}
    </div>
  );
}

function FieldRow({ label, children }) {
  return <div className="flex items-center justify-between gap-4 border-b border-zinc-100 py-3 last:border-0"><span className="text-[13px] text-zinc-600">{label}</span><div className="flex items-center gap-2">{children}</div></div>;
}

function MoneyCAD(v) { return Number(v).toLocaleString('fr-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' $'; }

Object.assign(window, { StatStrip, DataTable, FilterPills, SectionTabs, Tag, SevTag, BarChart, Donut, FieldRow, MoneyCAD });
