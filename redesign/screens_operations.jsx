/* OPERATIONS section. */

// ---- Services & expertises ----
const EXPERTISES = [
  { id: 'e1', fr: 'Soins infirmiers', en: 'Nursing care', icon: 'stethoscope', services: [
    { fr: 'Injection IM / SC', en: 'IM / SC injection', price: 48, dur: 20 },
    { fr: 'Soin de plaie', en: 'Wound care', price: 78, dur: 35 },
    { fr: 'Suivi tension arterielle', en: 'Blood pressure follow-up', price: 40, dur: 15 },
    { fr: 'Soin post-operatoire', en: 'Post-op care', price: 95, dur: 45 },
  ] },
  { id: 'e2', fr: 'Vaccination', en: 'Vaccination', icon: 'heartPulse', services: [
    { fr: 'Vaccin grippe', en: 'Flu vaccine', price: 45, dur: 15 },
    { fr: 'Vaccin voyage', en: 'Travel vaccine', price: 65, dur: 20 },
  ] },
  { id: 'e3', fr: 'Prelevements', en: 'Lab sampling', icon: 'beaker', services: [
    { fr: 'Prelevement sanguin', en: 'Blood draw', price: 52, dur: 20 },
    { fr: 'Test de depistage', en: 'Screening test', price: 58, dur: 25 },
  ] },
  { id: 'e4', fr: 'Soins palliatifs', en: 'Palliative care', icon: 'heartPulse', services: [
    { fr: 'Visite de confort', en: 'Comfort visit', price: 110, dur: 60 },
    { fr: 'Gestion de la douleur', en: 'Pain management', price: 120, dur: 50 },
  ] },
];
function ServicesScreen({ lang }) {
  const [sel, setSel] = useState('e1');
  const exp = EXPERTISES.find((e) => e.id === sel);
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secOperations, lang === 'fr' ? 'Services et expertises' : 'Services & expertises']}
        title={lang === 'fr' ? 'Services et expertises' : 'Services & expertises'}
        subtitle={lang === 'fr' ? 'Catalogue bilingue · prix en CAD · durees.' : 'Bilingual catalog · CAD pricing · durations.'}
        action={<Button variant="primary" icon="plus">{lang === 'fr' ? 'Nouvelle expertise' : 'New expertise'}</Button>} />
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card className="p-2">
          <ul className="space-y-1">
            {EXPERTISES.map((e) => (
              <li key={e.id}>
                <button onClick={() => setSel(e.id)} className={cx('flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors', sel === e.id ? 'bg-brand-skyTint' : 'hover:bg-zinc-50')}>
                  <span className={cx('grid h-8 w-8 place-items-center rounded-lg', sel === e.id ? 'bg-brand-navy text-white' : 'bg-zinc-100 text-zinc-500')}><Icon name={e.icon} className="h-4 w-4" /></span>
                  <span className="flex-1"><span className="block text-[13px] font-medium text-zinc-800">{e[lang]}</span><span className="text-[11px] text-zinc-400">{e.services.length} {lang === 'fr' ? 'services' : 'services'}</span></span>
                </button>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between"><h3 className="text-[15px] font-semibold text-zinc-900">{exp[lang]}</h3><Button variant="outline" size="sm" icon="plus">{lang === 'fr' ? 'Ajouter un service' : 'Add service'}</Button></div>
          <div className="space-y-2">
            {exp.services.map((s, i) => (
              <div key={i} className="flex items-center gap-4 rounded-lg border border-zinc-100 bg-zinc-50/50 px-4 py-3">
                <div className="flex-1"><p className="text-[13px] font-medium text-zinc-800">{s[lang]}</p><p className="text-[11px] text-zinc-400">{lang === 'fr' ? s.en : s.fr}</p></div>
                <span className="inline-flex items-center gap-1 text-[12px] text-zinc-500"><Icon name="clock" className="h-3.5 w-3.5" />{s.dur} min</span>
                <span className="w-16 text-right text-[14px] font-semibold tabular-nums text-zinc-800">{s.price} $</span>
                <button className="grid h-7 w-7 place-items-center rounded-md text-zinc-400 hover:bg-zinc-200/60"><Icon name="moreHorizontal" className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ---- Calendar ----
function CalendarScreen({ lang }) {
  const days = lang === 'fr' ? ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const cells = []; // May 2026 starts Friday (offset 4)
  for (let i = 0; i < 35; i++) { const d = i - 3; cells.push(d >= 1 && d <= 31 ? d : null); }
  const counts = { 5: 12, 8: 18, 12: 9, 15: 22, 18: 14, 19: 27, 22: 31, 25: 16, 28: 24, 31: 34 };
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secOperations, lang === 'fr' ? 'Calendrier' : 'Calendar']}
        title={lang === 'fr' ? 'Calendrier' : 'Calendar'} subtitle={lang === 'fr' ? 'Mai 2026 · reservations par jour' : 'May 2026 · bookings per day'}
        action={<div className="flex items-center gap-1"><button className="grid h-9 w-9 place-items-center rounded-lg border border-zinc-200 text-zinc-500 hover:bg-zinc-50"><Icon name="chevronLeft" className="h-4 w-4" /></button><button className="grid h-9 w-9 place-items-center rounded-lg border border-zinc-200 text-zinc-500 hover:bg-zinc-50"><Icon name="chevronRight" className="h-4 w-4" /></button></div>} />
      <Card className="p-4">
        <div className="mb-2 grid grid-cols-7 gap-2">{days.map((d) => <div key={d} className="text-center text-[11px] font-semibold uppercase tracking-wide text-zinc-400">{d}</div>)}</div>
        <div className="grid grid-cols-7 gap-2">
          {cells.map((d, i) => (
            <div key={i} className={cx('min-h-[88px] rounded-lg border p-2', d ? 'border-zinc-100 bg-white' : 'border-transparent', d === 31 && 'ring-2 ring-brand-navy/20')}>
              {d && <><span className={cx('text-[12px] font-medium', d === 31 ? 'text-brand-navy' : 'text-zinc-500')}>{d}</span>
                {counts[d] && <div className="mt-1.5"><span className="inline-flex items-center gap-1 rounded-md bg-brand-skyTint px-1.5 py-0.5 text-[11px] font-medium text-brand-navy"><span className="h-1.5 w-1.5 rounded-full bg-brand-navy" />{counts[d]}</span></div>}
                {counts[d] > 25 && <div className="mt-1"><span className="rounded-md bg-brand-mintSurface px-1.5 py-0.5 text-[10px] font-medium text-[#1F7A4D]">{lang === 'fr' ? 'Pointe' : 'Peak'}</span></div>}</>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ---- Coverage (Mapbox with zone circles) ----
const ZONES = [
  { id: 'z1', name: 'Montreal — Centre', geo: [-73.567, 45.51], nurses: 24, radius: 4500, color: '#2B4C7E' },
  { id: 'z2', name: 'Verdun / Sud-Ouest', geo: [-73.57, 45.46], nurses: 11, radius: 3200, color: '#45B39D' },
  { id: 'z3', name: 'Laval', geo: [-73.72, 45.59], nurses: 8, radius: 5000, color: '#7EC8E3' },
  { id: 'z4', name: 'Longueuil / Rive-Sud', geo: [-73.49, 45.53], nurses: 9, radius: 4200, color: '#86BD58' },
];
function CoverageMap({ zones }) {
  const ref = useRef(null); const mapRef = useRef(null); const [failed, setFailed] = useState(false);
  useEffect(() => {
    let cancelled = false, tries = 0;
    function init() {
      if (cancelled) return;
      if (!window.mapboxgl) { if (tries++ > 40) { setFailed(true); return; } return void setTimeout(init, 150); }
      mapboxgl.accessToken = MAPBOX_TOKEN;
      const map = new mapboxgl.Map({ container: ref.current, style: 'mapbox://styles/mapbox/light-v11', center: [-73.59, 45.52], zoom: 9.3, attributionControl: false, preserveDrawingBuffer: true });
      mapRef.current = map; map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-right');
      map.on('load', () => {
        if (cancelled) return;
        const fc = { type: 'FeatureCollection', features: zones.map((z) => ({ type: 'Feature', properties: { color: z.color, r: z.radius }, geometry: { type: 'Point', coordinates: z.geo } })) };
        map.addSource('zones', { type: 'geojson', data: fc });
        map.addLayer({ id: 'zfill', type: 'circle', source: 'zones', paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 8, 16, 11, 48, 14, 140],
          'circle-color': ['get', 'color'], 'circle-opacity': 0.16, 'circle-stroke-color': ['get', 'color'], 'circle-stroke-width': 1.5, 'circle-stroke-opacity': 0.5 } });
        zones.forEach((z) => { const el = document.createElement('div'); el.innerHTML = '<span style="display:grid;place-items:center;width:26px;height:26px;border-radius:9999px;background:' + z.color + ';color:#fff;font-size:11px;font-weight:700;border:2px solid #fff;box-shadow:0 2px 6px rgba(11,30,63,.25);">' + z.nurses + '</span>'; new mapboxgl.Marker({ element: el }).setLngLat(z.geo).addTo(map); });
        [120, 600, 1500].forEach((t) => setTimeout(() => { try { map.resize(); } catch (e) {} }, t));
      });
    }
    init();
    return () => { cancelled = true; if (mapRef.current) mapRef.current.remove(); };
  }, []);
  return <div className="mb-canvas relative h-full w-full overflow-hidden rounded-xl border border-zinc-200" style={{ background: '#eef1f5' }}>
    <div ref={ref} className="h-full w-full" />
    {failed && <div className="absolute inset-0 grid place-items-center text-sm text-zinc-400">Carte indisponible</div>}
  </div>;
}
function CoverageView({ lang }) {
  const [region, setRegion] = useState('qc');
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] text-zinc-500">{lang === 'fr' ? 'Zones desservies et densite d\'infirmieres.' : 'Served zones and nurse density.'}</p>
        <PillToggle size="sm" value={region} onChange={setRegion} options={[{ value: 'qc', label: 'Quebec' }, { value: 'on', label: 'Ontario' }, { value: 'atl', label: 'Atlantique' }]} />
      </div>
      {region !== 'qc' ? (
        <Card><EmptyState icon="globe" title={lang === 'fr' ? 'Region a venir' : 'Region coming soon'} description={lang === 'fr' ? 'Le selecteur de region est pret pour l\'expansion. Frais et regles fiscales par region se configurent dans Parametres.' : 'The region picker is ready for expansion. Per-region fees and tax rules configure in Settings.'} /></Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]" style={{ height: 'calc(100vh - 252px)', minHeight: 460 }}>
          <CoverageMap zones={ZONES} />
          <Card className="overflow-y-auto p-2">
            {ZONES.map((z) => (
              <div key={z.id} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-zinc-50">
                <span className="h-9 w-9 rounded-lg" style={{ background: z.color + '22', border: '1.5px solid ' + z.color }} />
                <div className="flex-1"><p className="text-[13px] font-medium text-zinc-800">{z.name}</p><p className="text-[11px] text-zinc-400">{(z.radius / 1000).toFixed(1)} km {lang === 'fr' ? 'rayon' : 'radius'}</p></div>
                <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-zinc-700"><Icon name="stethoscope" className="h-3.5 w-3.5 text-zinc-400" />{z.nurses}</span>
              </div>
            ))}
          </Card>
        </div>
      )}
    </>
  );
}
window.CoverageView = CoverageView;

// ---- Reviews ----
const REVIEWS = [
  { id: 'rv1', nurse: 'Isabelle Morin', patient: 'A. Leblanc', stars: 5, text: 'Tres professionnelle, ponctuelle. Soin de plaie impeccable.', date: '31 mai', flagged: false },
  { id: 'rv2', nurse: 'Olivier Cote', patient: 'C. Bedard', stars: 5, text: 'Excellente communication, m\'a tout explique.', date: '30 mai', flagged: false },
  { id: 'rv3', nurse: 'Lucas Bergeron', patient: 'M. Simard', stars: 2, text: 'Arrive en retard et un peu brusque.', date: '29 mai', flagged: true },
  { id: 'rv4', nurse: 'Genevieve Fortin', patient: 'D. Ouellet', stars: 4, text: 'Bon service, rien a redire.', date: '29 mai', flagged: false },
  { id: 'rv5', nurse: 'Lucas Bergeron', patient: 'N. Pelletier', stars: 1, text: 'Pas satisfaite du tout, a annule a la derniere minute.', date: '27 mai', flagged: true },
  { id: 'rv6', nurse: 'Isabelle Morin', patient: 'S. Gauthier', stars: 5, text: 'Toujours un plaisir, tres douce.', date: '26 mai', flagged: false },
];
function ReviewsScreen({ lang }) {
  const [f, setF] = useState('ALL');
  const rows = REVIEWS.filter((r) => f === 'ALL' || (f === 'low' ? r.stars <= 2 : f === 'flagged' ? r.flagged : true));
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secOperations, 'Avis']} title={lang === 'fr' ? 'Avis' : 'Reviews'}
        subtitle={lang === 'fr' ? 'Note moyenne 4,7 · 2 avis signales a examiner.' : 'Average 4.7 · 2 flagged reviews to review.'} />
      <Card className="mb-4 p-3"><FilterPills value={f} onChange={setF} options={[
        { value: 'ALL', label: lang === 'fr' ? 'Tous' : 'All', n: REVIEWS.length }, { value: 'low', label: lang === 'fr' ? 'Notes basses' : 'Low ratings', n: REVIEWS.filter((r) => r.stars <= 2).length }, { value: 'flagged', label: lang === 'fr' ? 'Signales' : 'Flagged', n: REVIEWS.filter((r) => r.flagged).length },
      ]} /></Card>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((r) => (
          <Card key={r.id} className={cx('p-5', r.flagged && 'border-[#f5b9c4]')}>
            <div className="flex items-center justify-between">
              <div className="flex gap-0.5">{[1, 2, 3, 4, 5].map((s) => <Icon key={s} name="star" className={cx('h-4 w-4', s <= r.stars ? 'text-[#E6A817]' : 'text-zinc-200')} fill={s <= r.stars ? '#E6A817' : 'none'} />)}</div>
              <span className="text-[11px] text-zinc-400">{r.date}</span>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-zinc-600">"{r.text}"</p>
            <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
              <div className="flex items-center gap-2"><Avatar name={r.nurse} size={24} /><span className="text-[12px] font-medium text-zinc-700">{r.nurse}</span></div>
              {r.flagged && <Button variant="dangerSoft" size="sm" icon="shieldAlert">{lang === 'fr' ? 'Examiner' : 'Review'}</Button>}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ---- Support tickets ----
const TICKETS = [
  { id: 'T-1042', subject: 'Remboursement non recu', who: 'Robert Dubois', pri: 'high', status: 'open', age: '2 h' },
  { id: 'T-1041', subject: 'Infirmiere en retard', who: 'Helene Caron', pri: 'med', status: 'open', age: '4 h' },
  { id: 'T-1039', subject: 'Question sur facture', who: 'Andre Leblanc', pri: 'low', status: 'pending', age: '1 j' },
  { id: 'T-1036', subject: 'Modifier reservation recurrente', who: 'Claude Bedard', pri: 'med', status: 'open', age: '1 j' },
  { id: 'T-1030', subject: 'App ne charge pas', who: 'Diane Ouellet', pri: 'low', status: 'resolved', age: '3 j' },
];
function SupportScreen({ lang }) {
  const [f, setF] = useState('ALL');
  const rows = TICKETS.filter((t) => f === 'ALL' || t.status === f);
  const PRI = { high: ['#FF183F', lang === 'fr' ? 'Haute' : 'High'], med: ['#FF9A01', lang === 'fr' ? 'Moyenne' : 'Med'], low: ['#8A96A8', lang === 'fr' ? 'Basse' : 'Low'] };
  const ST = { open: ['#2B4C7E', lang === 'fr' ? 'Ouvert' : 'Open'], pending: ['#FF9A01', lang === 'fr' ? 'En attente' : 'Pending'], resolved: ['#45B39D', lang === 'fr' ? 'Resolu' : 'Resolved'] };
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secOperations, lang === 'fr' ? 'Billets de support' : 'Support tickets']}
        title={lang === 'fr' ? 'Billets de support' : 'Support tickets'} subtitle={lang === 'fr' ? '3 ouverts · temps de reponse median 38 min.' : '3 open · median response 38 min.'}
        action={<Button variant="primary" icon="plus">{lang === 'fr' ? 'Nouveau billet' : 'New ticket'}</Button>} />
      <Card className="mb-4 p-3"><FilterPills value={f} onChange={setF} options={[
        { value: 'ALL', label: lang === 'fr' ? 'Tous' : 'All' }, { value: 'open', label: lang === 'fr' ? 'Ouverts' : 'Open', n: 3 }, { value: 'pending', label: lang === 'fr' ? 'En attente' : 'Pending', n: 1 }, { value: 'resolved', label: lang === 'fr' ? 'Resolus' : 'Resolved', n: 1 },
      ]} /></Card>
      <DataTable onRow={() => {}} columns={[
        { key: 'id', label: '#', mono: true },
        { key: 'subject', label: lang === 'fr' ? 'Sujet' : 'Subject', render: (t) => <div><p className="font-medium text-zinc-800">{t.subject}</p><p className="text-[11px] text-zinc-400">{t.who}</p></div> },
        { key: 'pri', label: lang === 'fr' ? 'Priorite' : 'Priority', render: (t) => <Tag color={PRI[t.pri][0]} dot>{PRI[t.pri][1]}</Tag> },
        { key: 'status', label: lang === 'fr' ? 'Statut' : 'Status', render: (t) => <Tag color={ST[t.status][0]} dot>{ST[t.status][1]}</Tag> },
        { key: 'age', label: lang === 'fr' ? 'Age' : 'Age', align: 'right', render: (t) => <span className="text-zinc-500">{t.age}</span> },
      ]} rows={rows} />
    </div>
  );
}

// ---- Incidents (active triage) ----
const INCIDENTS = [
  { id: 'INC-204', title: 'Patient ne repond pas a la porte', nurse: 'Olivier Cote', patient: 'R. Dubois', sev: 'high', status: 'open', oncall: null, time: 'il y a 8 min' },
  { id: 'INC-203', title: 'Chute signalee pendant la visite', nurse: 'Isabelle Morin', patient: 'H. Caron', sev: 'high', status: 'assigned', oncall: 'Yanick T.', time: 'il y a 22 min' },
  { id: 'INC-201', title: 'Materiel manquant — seringues', nurse: 'Genevieve Fortin', patient: 'D. Ouellet', sev: 'med', status: 'assigned', oncall: 'Marc-Andre R.', time: 'il y a 1 h' },
  { id: 'INC-198', title: 'Desaccord sur le service rendu', nurse: 'Lucas Bergeron', patient: 'M. Simard', sev: 'low', status: 'resolved', oncall: 'Lea F.', time: 'il y a 3 h' },
];
function IncidentsScreen({ lang }) {
  const [inc, setInc] = useState(INCIDENTS);
  const assign = (id) => { setInc((s) => s.map((x) => x.id === id ? { ...x, status: 'assigned', oncall: 'Camille D.' } : x)); if (window.toast) toast({ type: 'success', title: (lang === 'fr' ? 'Incident ' : 'Incident ') + id + (lang === 'fr' ? ' assigne' : ' assigned'), desc: lang === 'fr' ? 'Vous etes de garde sur ce dossier' : 'You are on-call for this case' }); };
  const open = inc.filter((i) => i.status === 'open');
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secOperations, 'Incidents']} title={lang === 'fr' ? 'Triage des incidents' : 'Incident triage'}
        subtitle={lang === 'fr' ? 'File active · assignez un responsable de garde.' : 'Active queue · assign an on-call owner.'} />
      <div className="mb-4"><StatStrip items={[
        { label: lang === 'fr' ? 'Non assignes' : 'Unassigned', value: String(open.length), accent: '#FF183F' },
        { label: lang === 'fr' ? 'Critiques' : 'Critical', value: String(inc.filter((i) => i.sev === 'high' && i.status !== 'resolved').length), accent: '#FF9A01' },
        { label: lang === 'fr' ? 'En cours' : 'In progress', value: String(inc.filter((i) => i.status === 'assigned').length), accent: '#2B4C7E' },
        { label: lang === 'fr' ? 'Resolus (7j)' : 'Resolved (7d)', value: '12', accent: '#45B39D' },
      ]} /></div>
      <div className="grid gap-4 lg:grid-cols-[1fr_368px]">
        <div className="space-y-3">
          {inc.map((i) => (
            <Card key={i.id} className={cx('flex flex-wrap items-center gap-4 p-4', i.sev === 'high' && i.status === 'open' && 'border-[#f5b9c4]')}>
              <span className={cx('grid h-11 w-11 shrink-0 place-items-center rounded-xl', i.sev === 'high' ? 'bg-[#FCE4E8] text-[#B0102E]' : i.sev === 'med' ? 'bg-[#FFF3E0] text-[#B25E00]' : 'bg-brand-mintSurface text-[#1F7A4D]')}><Icon name="siren" className="h-5 w-5" strokeWidth={2} /></span>
              <div className="min-w-[180px] flex-1">
                <div className="flex items-center gap-2"><span className="font-mono text-[11px] text-zinc-400">{i.id}</span><SevTag sev={i.sev} lang={lang} /></div>
                <p className="mt-0.5 text-[14px] font-semibold text-zinc-900">{i.title}</p>
                <p className="text-[12px] text-zinc-500">{i.nurse} · {i.patient} · {i.time}</p>
              </div>
              {i.oncall && <div className="text-right"><p className="text-[11px] text-zinc-400">{lang === 'fr' ? 'De garde' : 'On-call'}</p><div className="mt-0.5 flex items-center gap-1.5"><Avatar name={i.oncall} size={20} /><span className="text-[12px] font-medium text-zinc-700">{i.oncall}</span></div></div>}
              {i.status === 'open' ? <Button variant="navy" size="sm" icon="userCog" onClick={() => assign(i.id)}>{lang === 'fr' ? 'M\'assigner' : 'Assign me'}</Button>
                : i.status === 'resolved' ? <Tag color="#45B39D" dot>{lang === 'fr' ? 'Resolu' : 'Resolved'}</Tag>
                : <Button variant="outline" size="sm" icon="externalLink">{lang === 'fr' ? 'Ouvrir' : 'Open'}</Button>}
            </Card>
          ))}
        </div>
        <FunnelReport lang={lang} />
      </div>
    </div>
  );
}

// ---- Care plans ----
const CARE_PLANS = [
  { id: 'cp1', name: 'Recuperation post-operatoire', patient: 'Andre Leblanc', visits: 8, done: 5, freq: '2x / semaine', nurse: 'Olivier Cote', color: '#2B4C7E' },
  { id: 'cp2', name: 'Gestion du diabete', patient: 'Suzanne Gauthier', visits: 12, done: 9, freq: '1x / semaine', nurse: 'Genevieve Fortin', color: '#45B39D' },
  { id: 'cp3', name: 'Soins palliatifs', patient: 'Claude Bedard', visits: 20, done: 6, freq: '3x / semaine', nurse: 'Isabelle Morin', color: '#7EC8E3' },
];
function CarePlansScreen({ lang }) {
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secOperations, lang === 'fr' ? 'Plans de soins' : 'Care plans']}
        title={lang === 'fr' ? 'Plans de soins' : 'Care plans'} subtitle={lang === 'fr' ? 'Forfaits multi-visites · entite de premiere classe.' : 'Multi-visit packages · first-class entity.'}
        action={<Button variant="primary" icon="plus">{lang === 'fr' ? 'Nouveau plan' : 'New plan'}</Button>} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CARE_PLANS.map((p) => (
          <Card key={p.id} className="p-5">
            <div className="flex items-start justify-between"><span className="grid h-10 w-10 place-items-center rounded-lg" style={{ background: p.color + '1f', color: p.color }}><Icon name="clipboardList" className="h-5 w-5" /></span><Tag color={p.color}>{p.freq}</Tag></div>
            <h3 className="mt-3 text-[15px] font-semibold text-zinc-900">{p.name}</h3>
            <p className="text-[12px] text-zinc-500">{p.patient} · {p.nurse}</p>
            <div className="mt-4"><div className="flex items-center justify-between text-[12px]"><span className="text-zinc-500">{lang === 'fr' ? 'Progression' : 'Progress'}</span><span className="font-medium text-zinc-700">{p.done}/{p.visits}</span></div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-zinc-100"><div className="h-full rounded-full" style={{ width: (p.done / p.visits * 100) + '%', background: p.color }} /></div></div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ---- Recurring bookings ----
const SERIES = [
  { id: 's1', patient: 'Suzanne Gauthier', nurse: 'Genevieve Fortin', service: 'Suivi tension', day: lang2('Lundi', 'Monday'), time: '09:00', next: '2 juin', status: 'active' },
  { id: 's2', patient: 'Claude Bedard', nurse: 'Isabelle Morin', service: 'Visite de confort', day: lang2('Lun/Mer/Ven', 'Mon/Wed/Fri'), time: '14:00', next: '2 juin', status: 'active' },
  { id: 's3', patient: 'Helene Caron', nurse: 'Isabelle Morin', service: 'Injection IM', day: lang2('Jeudi', 'Thursday'), time: '10:30', next: '4 juin', status: 'paused' },
];
function lang2(fr, en) { return { fr, en }; }
function RecurringScreen({ lang }) {
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secOperations, lang === 'fr' ? 'Reservations recurrentes' : 'Recurring bookings']}
        title={lang === 'fr' ? 'Reservations recurrentes' : 'Recurring bookings'} subtitle={lang === 'fr' ? 'Series pour patients en soins chroniques.' : 'Series for chronic-care patients.'}
        action={<Button variant="primary" icon="repeat">{lang === 'fr' ? 'Nouvelle serie' : 'New series'}</Button>} />
      <DataTable onRow={() => {}} columns={[
        { key: 'patient', label: 'Patient', render: (s) => <div className="flex items-center gap-3"><Avatar name={s.patient} size={30} /><span className="font-medium text-zinc-800">{s.patient}</span></div> },
        { key: 'service', label: 'Service', render: (s) => <span className="text-zinc-600">{s.service}</span> },
        { key: 'cadence', label: lang === 'fr' ? 'Cadence' : 'Cadence', render: (s) => <span className="inline-flex items-center gap-1.5 text-[13px] text-zinc-600"><Icon name="repeat" className="h-3.5 w-3.5 text-brand-navy" />{s.day[lang]} · {s.time}</span> },
        { key: 'nurse', label: lang === 'fr' ? 'Infirmiere' : 'Nurse', render: (s) => <span className="text-zinc-500">{s.nurse}</span> },
        { key: 'next', label: lang === 'fr' ? 'Prochaine' : 'Next', render: (s) => <Tag color="#7EC8E3" dot>{s.next}</Tag> },
        { key: 'status', label: lang === 'fr' ? 'Statut' : 'Status', render: (s) => s.status === 'active' ? <Tag color="#45B39D" dot>{lang === 'fr' ? 'Active' : 'Active'}</Tag> : <Tag color="#FF9A01" dot>{lang === 'fr' ? 'En pause' : 'Paused'}</Tag> },
      ]} rows={SERIES} />
    </div>
  );
}

Object.assign(window, { ServicesScreen, CalendarScreen, CoverageView, ReviewsScreen, SupportScreen, IncidentsScreen, CarePlansScreen, RecurringScreen });
