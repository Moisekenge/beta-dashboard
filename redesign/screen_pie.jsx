/* Interactive donut — clickable/hoverable segments that pop out, dim others, and update the center.
   Native SVG arcs, on-brand, bilingual. Drop-in replacement for the static Donut. */

function _polar(cx, cy, r, a) { return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
function _donutArc(cx, cy, rO, rI, a0, a1) {
  const large = (a1 - a0) > Math.PI ? 1 : 0;
  const [x0, y0] = _polar(cx, cy, rO, a0), [x1, y1] = _polar(cx, cy, rO, a1);
  const [x2, y2] = _polar(cx, cy, rI, a1), [x3, y3] = _polar(cx, cy, rI, a0);
  return `M ${x0} ${y0} A ${rO} ${rO} 0 ${large} 1 ${x1} ${y1} L ${x2} ${y2} A ${rI} ${rI} 0 ${large} 0 ${x3} ${y3} Z`;
}

function InteractiveDonut({ segments, lang, size = 188 }) {
  const [sel, setSel] = useState(null);
  const [hover, setHover] = useState(null);
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  const ox = size / 2, oy = size / 2, rO = size / 2 - 6, rI = rO - 34;
  let acc = -Math.PI / 2;
  const arcs = segments.map((s, i) => {
    const ang = (s.value / total) * Math.PI * 2;
    const a0 = acc, a1 = acc + ang; acc = a1;
    return { ...s, i, a0, a1, mid: (a0 + a1) / 2 };
  });
  const focus = sel != null ? sel : hover;
  const active = focus != null ? segments[focus] : null;

  return (
    <div className="flex w-full flex-col items-center">
      <div className="relative grid place-items-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="pie-enter">
          {arcs.map((a) => {
            const on = focus === a.i;
            const dim = sel != null && sel !== a.i;
            const pop = on ? 6 : 0;
            const [dx, dy] = _polar(0, 0, pop, a.mid);
            return (
              <path key={a.i} d={_donutArc(ox, oy, rO, rI, a.a0, a.a1)} fill={a.color}
                transform={`translate(${dx} ${dy})`}
                style={{ opacity: dim ? 0.22 : 1, cursor: 'pointer', transition: 'opacity .25s, transform .25s', filter: on ? `drop-shadow(0 4px 10px ${a.color}66)` : 'none' }}
                onMouseEnter={() => setHover(a.i)} onMouseLeave={() => setHover(null)}
                onClick={() => setSel(sel === a.i ? null : a.i)} />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          {active
            ? <div><p className="text-[26px] font-bold leading-none tabular-nums" style={{ color: active.color }}>{active.value}%</p><p className="mx-auto mt-1 max-w-[96px] text-[11px] leading-tight text-zinc-500">{active[lang]}</p></div>
            : <div><p className="text-[26px] font-bold leading-none tabular-nums text-zinc-900">{segments.length}</p><p className="mt-1 text-[11px] text-zinc-400">{lang === 'fr' ? 'categories' : 'categories'}</p></div>}
        </div>
      </div>
      <ul className="mt-4 w-full space-y-0.5 text-[12px]">
        {segments.map((s, i) => (
          <li key={i}>
            <button onClick={() => setSel(sel === i ? null : i)} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
              className={cx('flex w-full items-center justify-between rounded-md px-1.5 py-1 transition-all', (focus === i) && 'bg-zinc-100', sel != null && sel !== i && 'opacity-40')}>
              <span className="flex items-center gap-2 text-zinc-600"><span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: s.color }} />{s[lang]}</span>
              <span className="font-semibold tabular-nums text-zinc-700">{s.value}%</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] text-zinc-400">{lang === 'fr' ? 'Cliquez un segment pour isoler' : 'Click a segment to isolate'}</p>
    </div>
  );
}

window.InteractiveDonut = InteractiveDonut;
