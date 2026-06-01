/* Incident report — funnel + count-up stats + response metrics. On-brand (navy/mint/sky), bilingual, no new libs. */

function useCountUp(end, dur = 1300, deps = []) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf, t0;
    const tick = (t) => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / dur);
      setV(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end, dur, ...deps]);
  return v;
}

function DeltaPill({ dir, value }) {
  // dir 'up' => worse (red), 'down' => better (mint) — matches incident semantics
  const up = dir === 'up';
  return (
    <span className={cx('inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold', up ? 'bg-[#FCE4E8] text-[#B0102E]' : 'bg-brand-mintSurface text-[#1F7A4D]')}>
      <Icon name={up ? 'trendingUp' : 'trendingDown'} className="h-3 w-3" />{value}
    </span>
  );
}

const FUNNEL_STAGES = [
  { fr: 'Signales', en: 'Reported', v: 124, c: '#7EC8E3' },
  { fr: 'Tries', en: 'Triaged', v: 98, c: '#5BBFD6' },
  { fr: 'Assignes', en: 'Assigned', v: 71, c: '#52CBB0' },
  { fr: 'Resolus', en: 'Resolved', v: 52, c: '#45B39D' },
  { fr: 'Clotures', en: 'Closed', v: 41, c: '#2B4C7E' },
];

function FunnelReport({ lang }) {
  const [range, setRange] = useState('7d');
  const max = Math.max(...FUNNEL_STAGES.map((s) => s.v));
  const critical = Math.round(useCountUp(14, 1200, [range]));
  const total = Math.round(useCountUp(48, 1300, [range]));
  const metrics = [
    { icon: 'clock', fr: 'Temps moyen de reponse', en: 'Mean time to respond', value: '6 h', dir: 'up', delta: '12%' },
    { icon: 'hourglass', fr: 'Temps de resolution', en: 'Resolution time', value: '4 h', dir: 'up', delta: '12%' },
    { icon: 'siren', fr: "Taux d'escalade", en: 'Escalation rate', value: '10%', dir: 'down', delta: '4%' },
  ];
  return (
    <Card className="flex flex-col overflow-hidden p-0">
      <div className="flex items-center justify-between p-5 pb-3">
        <div>
          <h3 className="text-[16px] font-semibold tracking-tight text-zinc-900">{lang === 'fr' ? "Rapport d'incidents" : 'Incident report'}</h3>
          <p className="mt-0.5 text-[12px] text-zinc-400">{lang === 'fr' ? 'Cycle de vie et temps de reponse' : 'Lifecycle & response times'}</p>
        </div>
        <select value={range} onChange={(e) => setRange(e.target.value)}
          className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-[12px] font-medium text-zinc-600 shadow-[0_1px_2px_rgba(16,24,40,0.04)] outline-none focus:border-brand-navy">
          <option value="7d">{lang === 'fr' ? '7 derniers jours' : 'Last 7 days'}</option>
          <option value="30d">{lang === 'fr' ? '30 derniers jours' : 'Last 30 days'}</option>
          <option value="90d">{lang === 'fr' ? '90 derniers jours' : 'Last 90 days'}</option>
        </select>
      </div>

      {/* Funnel */}
      <div className="space-y-1.5 px-5 py-2">
        {FUNNEL_STAGES.map((s, i) => {
          const w = 30 + (s.v / max) * 70; // 30%..100%
          return (
            <div key={s.fr} className="flex items-center gap-3">
              <span className="w-[88px] shrink-0 text-right text-[12px] text-zinc-500">{s[lang]}</span>
              <div className="flex flex-1 justify-center">
                <div className="grid h-9 place-items-center rounded-lg text-[13px] font-semibold tabular-nums text-white transition-all duration-500"
                  style={{ width: w + '%', background: `linear-gradient(180deg, ${s.c}, ${s.c}dd)`, boxShadow: `0 4px 14px -4px ${s.c}, inset 0 1px 0 rgba(255,255,255,0.25)` }}>
                  {s.v}
                </div>
              </div>
              <span className="w-9 shrink-0 text-[11px] tabular-nums text-zinc-400">{Math.round((s.v / max) * 100)}%</span>
            </div>
          );
        })}
      </div>

      {/* Big stats */}
      <div className="grid grid-cols-2 gap-4 px-5 pt-4">
        <div>
          <span className="text-[13px] text-zinc-500">{lang === 'fr' ? 'Incidents critiques' : 'Critical incidents'}</span>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-[32px] font-semibold leading-none tabular-nums text-zinc-900">{critical}</span>
            <DeltaPill dir="up" value="12%" />
          </div>
          <span className="text-[11px] text-zinc-400">{lang === 'fr' ? 'vs 11 la semaine passee' : 'vs 11 last week'}</span>
        </div>
        <div>
          <span className="text-[13px] text-zinc-500">{lang === 'fr' ? 'Total incidents' : 'Total incidents'}</span>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-[32px] font-semibold leading-none tabular-nums text-zinc-900">{total}</span>
            <DeltaPill dir="down" value="4%" />
          </div>
          <span className="text-[11px] text-zinc-400">{lang === 'fr' ? 'vs 50 la semaine passee' : 'vs 50 last week'}</span>
        </div>
      </div>

      {/* Metric rows */}
      <div className="mt-4 divide-y divide-zinc-100 px-5 pb-1">
        {metrics.map((m) => (
          <div key={m.fr} className="flex items-center justify-between gap-2 py-3">
            <span className="flex items-center gap-2.5 text-[13px] text-zinc-600">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-zinc-100 text-zinc-500"><Icon name={m.icon} className="h-4 w-4" /></span>
              {m[lang]}
            </span>
            <span className="flex items-center gap-2">
              <span className="text-[15px] font-semibold tabular-nums text-zinc-800">{m.value}</span>
              <DeltaPill dir={m.dir} value={m.delta} />
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

window.FunnelReport = FunnelReport;
window.useCountUp = useCountUp;
