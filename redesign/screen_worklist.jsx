/* "Needs attention" worklist — unified, prioritized ops queue with live SLA countdown timers.
   Aggregates stuck bookings, flagged/pending nurses, open incidents, expiring licenses, pending refunds. */

function useNow(intervalMs = 1000) {
  const [, setT] = useState(0);
  useEffect(() => { const id = setInterval(() => setT((t) => t + 1), intervalMs); return () => clearInterval(id); }, [intervalMs]);
  return Date.now();
}
window.useNow = useNow;

function fmtRemain(ms, lang) {
  const breached = ms < 0;
  const s = Math.floor(Math.abs(ms) / 1000);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  let txt;
  if (h >= 24) txt = Math.floor(h / 24) + (lang === 'fr' ? ' j' : 'd');
  else if (h >= 1) txt = `${h}h ${String(m).padStart(2, '0')}m`;
  else txt = `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  return { breached, txt };
}

function SlaTimer({ deadline, lang }) {
  const now = useNow();
  const { breached, txt } = fmtRemain(deadline - now, lang);
  const remainMin = (deadline - now) / 60000;
  const c = breached ? ['#FCE4E8', '#B0102E'] : remainMin < 10 ? ['#FFF3E0', '#B25E00'] : ['#DEF2EC', '#1F7A4D'];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold tabular-nums" style={{ background: c[0], color: c[1] }}>
      <Icon name={breached ? 'alertTriangle' : 'clock'} className="h-3.5 w-3.5" />
      {breached ? (lang === 'fr' ? `+${txt} en retard` : `+${txt} late`) : txt}
    </span>
  );
}
window.SlaTimer = SlaTimer;

// minutes-from-now for the SLA deadline (negative = already breached)
function mkItems() {
  const M = 60000;
  return [
    { id: 'w1', cat: 'booking', icon: 'navigation', color: '#FF183F', route: 'livemap', sla: -8, prio: 1,
      fr: 'Course bloquee — Robert Dubois', en: 'Stuck booking — Robert Dubois', dFr: 'EN_ROUTE 38 min · Olivier Cote', dEn: 'EN_ROUTE 38 min · Olivier Cote', actFr: 'Trier', actEn: 'Triage' },
    { id: 'w2', cat: 'incident', icon: 'siren', color: '#FF183F', route: 'incidents', sla: 7, prio: 1,
      fr: 'Incident critique — INC-204', en: 'Critical incident — INC-204', dFr: 'Patient ne repond pas a la porte', dEn: 'Patient unresponsive at door', actFr: 'Assigner', actEn: 'Assign' },
    { id: 'w3', cat: 'booking', icon: 'navigation', color: '#FF9A01', route: 'livemap', sla: -3, prio: 2,
      fr: 'Course bloquee — Pierre Belanger', en: 'Stuck booking — Pierre Belanger', dFr: 'PRE_AUTORISE 18 min · non assigne', dEn: 'PRE_AUTH 18 min · unassigned', actFr: 'Assigner', actEn: 'Assign' },
    { id: 'w4', cat: 'nurse', icon: 'shieldAlert', color: '#FF9A01', route: 'verification', sla: 90, prio: 2,
      fr: 'Verification signalee — Sophie Bouchard', en: 'Flagged verification — Sophie Bouchard', dFr: 'Diplome OIIQ illisible', dEn: 'OIIQ diploma illegible', actFr: 'Examiner', actEn: 'Review' },
    { id: 'w5', cat: 'nurse', icon: 'fileCheck', color: '#2B4C7E', route: 'verification', sla: 1200, prio: 3,
      fr: '4 verifications en attente', en: '4 pending verifications', dFr: 'Delai cible 24 h', dEn: 'Target 24 h', actFr: 'Ouvrir la file', actEn: 'Open queue' },
    { id: 'w6', cat: 'finance', icon: 'undo2', color: '#7EC8E3', route: 'refunds', sla: 600, prio: 3,
      fr: 'Remboursement a traiter — M. Simard', en: 'Refund pending — M. Simard', dFr: 'Annulation tardive · 45 $', dEn: 'Late cancellation · $45', actFr: 'Traiter', actEn: 'Process' },
    { id: 'w7', cat: 'compliance', icon: 'shieldCheck', color: '#86BD58', route: 'oiiq', sla: 30240, prio: 4,
      fr: 'Licence OIIQ expire — G. Fortin', en: 'OIIQ license expiring — G. Fortin', dFr: 'Dans 21 jours', dEn: 'In 21 days', actFr: 'Relancer', actEn: 'Remind' },
  ].map((x) => ({ ...x, deadline: Date.now() + x.sla * M }));
}

const CAT_META = {
  booking: { fr: 'Reservations', en: 'Bookings', color: '#2B4C7E' },
  incident: { fr: 'Incidents', en: 'Incidents', color: '#FF183F' },
  nurse: { fr: 'Infirmieres', en: 'Nurses', color: '#45B39D' },
  finance: { fr: 'Finance', en: 'Finance', color: '#7EC8E3' },
  compliance: { fr: 'Conformite', en: 'Compliance', color: '#86BD58' },
};

function WorklistScreen({ lang, setRoute }) {
  const [items, setItems] = useState(mkItems);
  const [filter, setFilter] = useState('ALL');
  const rows = (filter === 'ALL' ? items : items.filter((i) => i.cat === filter)).slice().sort((a, b) => a.prio - b.prio || a.deadline - b.deadline);
  const resolve = (id) => { const it = items.find((x) => x.id === id); setItems((s) => s.filter((x) => x.id !== id)); if (it) { setRoute(it.route); if (window.toast) toast({ type: 'info', title: lang === 'fr' ? 'Ouverture…' : 'Opening…', desc: it[lang] }); } };

  const cats = ['ALL', ...Object.keys(CAT_META)];
  const counts = (c) => items.filter((i) => i.cat === c).length;
  const breached = items.filter((i) => i.deadline - Date.now() < 0).length;

  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', lang === 'fr' ? 'A traiter' : 'Action needed']}
        title={lang === 'fr' ? 'A traiter' : 'Action needed'}
        subtitle={lang === 'fr' ? 'File de travail unifiee · priorisee par urgence et delai (SLA).' : 'Unified worklist · prioritized by urgency and SLA.'}
        action={<Button variant="outline" icon="rotateCw" onClick={() => setItems(mkItems())}>{lang === 'fr' ? 'Actualiser' : 'Refresh'}</Button>} />

      <div className="mb-4 grid gap-4 sm:grid-cols-3 xl:grid-cols-4">
        <KpiCard label={lang === 'fr' ? 'A traiter' : 'Open items'} value={String(items.length)} accent="#2B4C7E" />
        <KpiCard label={lang === 'fr' ? 'SLA depasse' : 'SLA breached'} value={String(breached)} accent="#FF183F" />
        <KpiCard label={lang === 'fr' ? 'Critiques' : 'Critical'} value={String(items.filter((i) => i.prio === 1).length)} accent="#FF9A01" />
        <KpiCard label={lang === 'fr' ? 'Conformite' : 'Compliance'} value={String(counts('compliance'))} accent="#86BD58" />
      </div>

      <Card className="mb-4 p-3"><div className="flex flex-wrap items-center gap-1.5">
        {cats.map((c) => (
          <button key={c} onClick={() => setFilter(c)}
            className={cx('inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors', filter === c ? 'bg-brand-navy text-white' : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200')}>
            {c === 'ALL' ? (lang === 'fr' ? 'Tout' : 'All') : CAT_META[c][lang]}
            <span className={cx('rounded-full px-1.5 text-[10px]', filter === c ? 'bg-white/20' : 'bg-white')}>{c === 'ALL' ? items.length : counts(c)}</span>
          </button>
        ))}
      </div></Card>

      <div className="space-y-2.5">
        {rows.length === 0 && <Card><EmptyState icon="checkCheck" title={lang === 'fr' ? 'Tout est traite' : 'All clear'} description={lang === 'fr' ? 'Aucune action en attente. Beau travail.' : 'Nothing needs attention. Nice work.'} /></Card>}
        {rows.map((it) => (
          <Card key={it.id} className={cx('flex flex-wrap items-center gap-4 p-4', it.prio === 1 && 'border-[#f2c4ce]')}>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl" style={{ background: it.color + '1f', color: it.color }}><Icon name={it.icon} className="h-5 w-5" strokeWidth={2} /></span>
            <div className="min-w-[180px] flex-1">
              <div className="flex items-center gap-2">
                <span className="rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide" style={{ background: CAT_META[it.cat].color + '1f', color: CAT_META[it.cat].color }}>{CAT_META[it.cat][lang]}</span>
                {it.prio === 1 && <span className="rounded-full bg-[#FCE4E8] px-1.5 py-0.5 text-[10px] font-semibold text-[#B0102E]">{lang === 'fr' ? 'Prioritaire' : 'Priority'}</span>}
              </div>
              <p className="mt-1 text-[14px] font-semibold text-zinc-900">{it[lang]}</p>
              <p className="text-[12px] text-zinc-500">{lang === 'fr' ? it.dFr : it.dEn}</p>
            </div>
            <SlaTimer deadline={it.deadline} lang={lang} />
            <Button variant={it.prio === 1 ? 'navy' : 'outline'} size="sm" iconRight="arrowRight" onClick={() => resolve(it.id)}>{lang === 'fr' ? it.actFr : it.actEn}</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

window.WorklistScreen = WorklistScreen;
