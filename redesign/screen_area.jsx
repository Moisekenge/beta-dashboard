/* shadcn-style gradient area chart — native SVG, responsive, smooth curve, grid, hover tooltip.
   Reusable everywhere a graph is needed. Bilingual labels passed by caller. */

function _smoothArea(pts, baseY) {
  if (!pts.length) return '';
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const mx = (x0 + x1) / 2;
    d += ` C ${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`;
  }
  return d;
}
function _smoothLine(pts) {
  if (!pts.length) return '';
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const mx = (x0 + x1) / 2;
    d += ` C ${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`;
  }
  return d;
}

// series: [{ name, color, data: number[] }] · labels: string[]
function AreaGradient({ labels, series, height = 250, stacked = false, lang = 'fr', unit = '' }) {
  const wrapRef = useRef(null);
  const [w, setW] = useState(640);
  const [hi, setHi] = useState(null);
  useEffect(() => {
    const el = wrapRef.current; if (!el) return;
    const ro = new ResizeObserver(() => setW(Math.max(120, el.clientWidth)));
    ro.observe(el); setW(Math.max(120, el.clientWidth));
    return () => ro.disconnect();
  }, []);

  const n = labels.length;
  const padX = 16, padT = 12, padB = 10;
  const innerW = w - padX * 2, innerH = height - padT - padB;
  const max = stacked
    ? Math.max(1, ...labels.map((_, i) => series.reduce((a, s) => a + (s.data[i] || 0), 0)))
    : Math.max(1, ...series.flatMap((s) => s.data));
  const niceMax = max * 1.12;
  const xi = (i) => padX + (n <= 1 ? innerW / 2 : (i / (n - 1)) * innerW);
  const yv = (v) => padT + innerH - (v / niceMax) * innerH;

  // build cumulative baselines for stacking
  const base = labels.map(() => 0);
  const layers = series.map((s) => {
    const top = s.data.map((v, i) => base[i] + v);
    const pts = top.map((v, i) => [xi(i), yv(v)]);
    const basePts = (stacked ? base.map((b, i) => [xi(i), yv(b)]) : labels.map((_, i) => [xi(i), yv(0)]));
    if (stacked) s.data.forEach((v, i) => { base[i] += v; });
    return { ...s, pts, basePts };
  });

  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => padT + innerH - f * innerH);

  return (
    <div className="w-full">
      <div ref={wrapRef} className="relative w-full" style={{ height }}
        onMouseLeave={() => setHi(null)}
        onMouseMove={(e) => {
          const r = wrapRef.current.getBoundingClientRect();
          const mx = e.clientX - r.left;
          const idx = Math.max(0, Math.min(n - 1, Math.round(((mx - padX) / innerW) * (n - 1))));
          setHi(idx);
        }}>
        <svg width={w} height={height} className="block">
          <defs>
            {layers.map((s, i) => (
              <linearGradient key={i} id={`ag-${i}-${s.color.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity="0.75" />
                <stop offset="92%" stopColor={s.color} stopOpacity="0.04" />
              </linearGradient>
            ))}
          </defs>
          {/* horizontal grid */}
          {grid.map((y, i) => <line key={i} x1={padX} y1={y} x2={w - padX} y2={y} stroke="#EAEDF2" strokeWidth="1" strokeDasharray={i === grid.length - 1 ? '0' : '3 4'} />)}
          {/* areas (draw last series first so earlier sits on top for overlay) */}
          {layers.map((s, i) => {
            const areaD = _smoothArea(s.pts) + ` L ${s.basePts[s.basePts.length - 1][0]} ${s.basePts[s.basePts.length - 1][1]}` + ' ' + [...s.basePts].reverse().map((p, j) => `${j === 0 ? 'L' : 'L'} ${p[0]} ${p[1]}`).join(' ') + ' Z';
            return <path key={i} d={areaD} fill={`url(#ag-${i}-${s.color.slice(1)})`} />;
          })}
          {layers.map((s, i) => <path key={'l' + i} d={_smoothLine(s.pts)} fill="none" stroke={s.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />)}
          {/* hover */}
          {hi != null && (
            <>
              <line x1={xi(hi)} y1={padT} x2={xi(hi)} y2={padT + innerH} stroke="#C7D0DB" strokeWidth="1" strokeDasharray="3 3" />
              {layers.map((s, i) => <circle key={i} cx={s.pts[hi][0]} cy={s.pts[hi][1]} r="3.5" fill="#fff" stroke={s.color} strokeWidth="2" />)}
            </>
          )}
        </svg>
        {/* tooltip */}
        {hi != null && (
          <div className="pointer-events-none absolute z-10 rounded-lg border border-zinc-200 bg-white/95 px-3 py-2 shadow-card backdrop-blur-sm"
            style={{ left: Math.min(w - 150, Math.max(0, xi(hi) - 60)), top: 6 }}>
            <p className="mb-1 text-[11px] font-semibold text-zinc-500">{labels[hi]}</p>
            {series.map((s, i) => (
              <p key={i} className="flex items-center gap-1.5 text-[12px] text-zinc-700">
                <span className="h-2 w-2 rounded-[2px]" style={{ background: s.color }} />
                <span className="text-zinc-500">{s.name[lang] || s.name}</span>
                <span className="ml-auto font-semibold tabular-nums">{s.data[hi]}{unit}</span>
              </p>
            ))}
          </div>
        )}
      </div>
      {/* x axis labels */}
      <div className="mt-1.5 flex justify-between px-2 text-[10px] text-zinc-400">
        {labels.map((l, i) => <span key={i} className={n > 8 && i % 2 ? 'opacity-0 sm:opacity-100' : ''}>{l}</span>)}
      </div>
    </div>
  );
}

window.AreaGradient = AreaGradient;
