/* GOVERNANCE section (+ Overview's Campaigns / Demand map). */

const AUDIT = [
  { id: 'au1', actor: 'Camille Dubois', action: 'nurse.approve', target: 'Amelie Tremblay', ip: '24.201.x.x', date: '31 mai 14:22' },
  { id: 'au2', actor: 'Priya Nair', action: 'payout.run', target: '7 infirmieres', ip: '70.80.x.x', date: '31 mai 09:00' },
  { id: 'au3', actor: 'Yanick Tremblay', action: 'booking.view_phi', target: 'INV-2041', ip: '24.201.x.x', date: '31 mai 08:51' },
  { id: 'au4', actor: 'Lea Fontaine', action: 'consent.export', target: 'H. Caron', ip: '132.0.x.x', date: '30 mai 17:10' },
  { id: 'au5', actor: 'Camille Dubois', action: 'nurse.reject', target: 'Thomas Girard', ip: '24.201.x.x', date: '30 mai 15:40' },
  { id: 'au6', actor: 'System', action: 'webhook.received', target: 'stripe.payout.paid', ip: '—', date: '30 mai 09:01' },
];
const ACTION_COLOR = { 'nurse.approve': '#45B39D', 'nurse.reject': '#FF183F', 'payout.run': '#2B4C7E', 'booking.view_phi': '#FF9A01', 'consent.export': '#7EC8E3', 'webhook.received': '#8A96A8' };
function AuditScreen({ lang }) {
  const [q, setQ] = useState('');
  const rows = AUDIT.filter((a) => (a.actor + a.action + a.target).toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secGovernance, lang === 'fr' ? "Journal d'audit" : 'Audit log']}
        title={lang === 'fr' ? "Journal d'audit" : 'Audit log'} subtitle={lang === 'fr' ? 'Trace immuable des actions admin (Loi 25). Acces aux donnees de sante journalise.' : 'Immutable trail of admin actions (Law 25). Health-data access logged.'}
        action={<Button variant="outline" icon="download">{lang === 'fr' ? 'Exporter' : 'Export'}</Button>} />
      <Card className="mb-4 p-3"><SearchInput value={q} onChange={setQ} placeholder={lang === 'fr' ? 'Rechercher acteur, action, cible…' : 'Search actor, action, target…'} /></Card>
      <DataTable columns={[
        { key: 'actor', label: lang === 'fr' ? 'Acteur' : 'Actor', render: (a) => <div className="flex items-center gap-2.5"><Avatar name={a.actor} size={26} /><span className="font-medium text-zinc-800">{a.actor}</span></div> },
        { key: 'action', label: 'Action', render: (a) => <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full" style={{ background: ACTION_COLOR[a.action] || '#8A96A8' }} /><code className="font-mono text-[12px] text-zinc-600">{a.action}</code></span> },
        { key: 'target', label: lang === 'fr' ? 'Cible' : 'Target', render: (a) => <span className="text-zinc-600">{a.target}</span> },
        { key: 'ip', label: 'IP', mono: true },
        { key: 'date', label: 'Date', align: 'right', render: (a) => <span className="text-zinc-500">{a.date}</span> },
      ]} rows={rows} />
    </div>
  );
}

const OIIQ = [
  { id: 'o1', nurse: 'Genevieve Fortin', lic: '1-556-210', expiry: '21 juin 2026', days: 21, avatar: 'assets/nurse-avatar-1.svg' },
  { id: 'o2', nurse: 'Marc Lessard', lic: '1-667-001', expiry: '14 juil 2026', days: 44, avatar: 'assets/nurse-avatar-2.svg' },
  { id: 'o3', nurse: 'Olivier Cote', lic: '1-119-674', expiry: '2 nov 2026', days: 155, avatar: 'assets/nurse-avatar-3.svg' },
  { id: 'o4', nurse: 'Isabelle Morin', lic: '1-447-882', expiry: '18 jan 2027', days: 232, avatar: 'assets/nurse-avatar-3.svg' },
];
function OiiqScreen({ lang }) {
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secGovernance, lang === 'fr' ? 'Expiration OIIQ' : 'OIIQ expiry']}
        title={lang === 'fr' ? 'Expiration des licences OIIQ' : 'OIIQ license expiry'} subtitle={lang === 'fr' ? '1 licence expire dans moins de 30 jours · renouvellement antecedents juste a cote.' : '1 license expires within 30 days · background-check renewals alongside.'} />
      <DataTable columns={[
        { key: 'nurse', label: lang === 'fr' ? 'Infirmiere' : 'Nurse', render: (o) => <div className="flex items-center gap-3"><Avatar src={o.avatar} name={o.nurse} size={32} /><span className="font-medium text-zinc-800">{o.nurse}</span></div> },
        { key: 'lic', label: 'OIIQ', mono: true },
        { key: 'expiry', label: lang === 'fr' ? 'Expiration' : 'Expiry', render: (o) => <span className="text-zinc-600">{o.expiry}</span> },
        { key: 'days', label: lang === 'fr' ? 'Echeance' : 'Countdown', render: (o) => {
          const c = o.days <= 30 ? '#FF183F' : o.days <= 60 ? '#FF9A01' : '#45B39D';
          return <span className="inline-flex w-40 items-center gap-2"><span className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-100"><span className="block h-full rounded-full" style={{ width: Math.max(6, 100 - o.days / 2.5) + '%', background: c }} /></span><span className="w-14 text-right text-[12px] font-medium tabular-nums" style={{ color: c }}>{o.days} j</span></span>; } },
        { key: 'act', label: '', align: 'right', render: (o) => o.days <= 30 ? <Button variant="dangerSoft" size="sm" icon="bell">{lang === 'fr' ? 'Relancer' : 'Remind'}</Button> : <Button variant="outline" size="sm" icon="bell">{lang === 'fr' ? 'Rappel' : 'Remind'}</Button> },
      ]} rows={OIIQ} />
    </div>
  );
}

const CONSENTS = [
  { id: 'cs1', patient: 'Helene Caron', type: lang3('Donnees de sante', 'Health data'), granted: true, date: '12 mars 2026' },
  { id: 'cs2', patient: 'Andre Leblanc', type: lang3('Photos de plaies', 'Wound photos'), granted: true, date: '8 avr 2026' },
  { id: 'cs3', patient: 'Claude Bedard', type: lang3('Partage EMR (medecin)', 'EMR sharing (GP)'), granted: false, date: '—' },
  { id: 'cs4', patient: 'Suzanne Gauthier', type: lang3('Rappels SMS', 'SMS reminders'), granted: true, date: '2 mai 2026' },
];
function lang3(fr, en) { return { fr, en }; }
function ConsentsScreen({ lang }) {
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secGovernance, lang === 'fr' ? 'Consentements (Loi 25)' : 'Consents (Law 25)']}
        title={lang === 'fr' ? 'Consentements' : 'Consents'} subtitle={lang === 'fr' ? 'Loi 25 du Quebec · porte d\'acces aux donnees sensibles.' : 'Quebec Law 25 · gate for sensitive data.'} />
      <DataTable columns={[
        { key: 'patient', label: 'Patient', render: (c) => <span className="font-medium text-zinc-800">{c.patient}</span> },
        { key: 'type', label: lang === 'fr' ? 'Type de consentement' : 'Consent type', render: (c) => <span className="text-zinc-600">{c.type[lang]}</span> },
        { key: 'granted', label: lang === 'fr' ? 'Accorde' : 'Granted', render: (c) => c.granted ? <Tag color="#45B39D" dot>{lang === 'fr' ? 'Accorde' : 'Granted'}</Tag> : <Tag color="#8A96A8" dot>{lang === 'fr' ? 'Refuse' : 'Declined'}</Tag> },
        { key: 'date', label: 'Date', align: 'right', render: (c) => <span className="text-zinc-500">{c.date}</span> },
      ]} rows={CONSENTS} />
    </div>
  );
}

const DATA_REQ = [
  { id: 'DR-021', patient: 'Michel Simard', kind: lang3('Acces aux donnees', 'Data access'), due: '5 juin', status: 'open' },
  { id: 'DR-019', patient: 'Marie Lefebvre', kind: lang3('Suppression', 'Deletion'), due: '8 juin', status: 'open' },
  { id: 'DR-016', patient: 'Diane Ouellet', kind: lang3('Portabilite', 'Portability'), due: '—', status: 'done' },
];
function DataRequestsScreen({ lang }) {
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secGovernance, lang === 'fr' ? 'Demandes de donnees' : 'Data requests']}
        title={lang === 'fr' ? 'Demandes de donnees' : 'Data requests'} subtitle={lang === 'fr' ? 'Acces / suppression / portabilite (Loi 25) · delai legal 30 jours.' : 'Access / deletion / portability (Law 25) · 30-day legal deadline.'} />
      <DataTable columns={[
        { key: 'id', label: '#', mono: true },
        { key: 'patient', label: 'Patient', render: (d) => <span className="font-medium text-zinc-800">{d.patient}</span> },
        { key: 'kind', label: lang === 'fr' ? 'Type' : 'Type', render: (d) => <Tag color="#7EC8E3" dot>{d.kind[lang]}</Tag> },
        { key: 'due', label: lang === 'fr' ? 'Echeance' : 'Due', render: (d) => <span className="text-zinc-600">{d.due}</span> },
        { key: 'status', label: '', align: 'right', render: (d) => d.status === 'open' ? <Button variant="primary" size="sm" icon="fileText">{lang === 'fr' ? 'Traiter' : 'Process'}</Button> : <Tag color="#45B39D" dot>{lang === 'fr' ? 'Termine' : 'Done'}</Tag> },
      ]} rows={DATA_REQ} />
    </div>
  );
}

const TEMPLATES = [
  { id: 'tp1', name: lang3('Confirmation de reservation', 'Booking confirmation'), channels: ['push', 'sms'], lastEdit: '28 mai' },
  { id: 'tp2', name: lang3('Infirmiere en route', 'Nurse en route'), channels: ['push'], lastEdit: '20 mai' },
  { id: 'tp3', name: lang3('Rappel de visite', 'Visit reminder'), channels: ['sms', 'mail'], lastEdit: '15 mai' },
  { id: 'tp4', name: lang3('Rappel de medicament', 'Medication reminder'), channels: ['sms'], lastEdit: '12 mai', soon: true },
  { id: 'tp5', name: lang3('Reçu de paiement', 'Payment receipt'), channels: ['mail'], lastEdit: '8 mai' },
];
const CH = { push: ['bell', '#2B4C7E'], sms: ['messageSquare', '#45B39D'], mail: ['mail', '#7EC8E3'] };
function TemplatesScreen({ lang }) {
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secGovernance, lang === 'fr' ? 'Modeles de notification' : 'Notification templates']}
        title={lang === 'fr' ? 'Modeles de notification' : 'Notification templates'} subtitle={lang === 'fr' ? 'Push / courriel / SMS · bilingues (FR source, EN miroir).' : 'Push / email / SMS · bilingual (FR source, EN mirror).'}
        action={<Button variant="primary" icon="plus">{lang === 'fr' ? 'Nouveau modele' : 'New template'}</Button>} />
      <DataTable onRow={() => {}} columns={[
        { key: 'name', label: lang === 'fr' ? 'Modele' : 'Template', render: (t) => <div className="flex items-center gap-2"><span className="font-medium text-zinc-800">{t.name[lang]}</span>{t.soon && <span className="rounded-full bg-zinc-100 px-1.5 py-px text-[9px] font-semibold uppercase text-zinc-400">{STRINGS[lang].comingSoon}</span>}</div> },
        { key: 'channels', label: lang === 'fr' ? 'Canaux' : 'Channels', render: (t) => <div className="flex gap-1.5">{t.channels.map((c) => <span key={c} className="grid h-6 w-6 place-items-center rounded-md" style={{ background: CH[c][1] + '1f', color: CH[c][1] }} title={c}><Icon name={CH[c][0]} className="h-3.5 w-3.5" /></span>)}</div> },
        { key: 'lastEdit', label: lang === 'fr' ? 'Modifie' : 'Edited', render: (t) => <span className="text-zinc-500">{t.lastEdit}</span> },
        { key: 'act', label: '', align: 'right', render: () => <Button variant="outline" size="sm" icon="eye">{lang === 'fr' ? 'Apercu' : 'Preview'}</Button> },
      ]} rows={TEMPLATES} />
    </div>
  );
}

const API_KEYS = [
  { id: 'k1', name: 'Production', prefix: 'pk_live_4f2a…9c1', created: 'Janv 2026', last: 'il y a 2 min', reqs: '1,2 M' },
  { id: 'k2', name: 'Partenaire — Pharmacie X', prefix: 'pk_live_a91b…02e', created: 'Avr 2026', last: 'il y a 1 h', reqs: '84 k' },
  { id: 'k3', name: 'Sandbox', prefix: 'pk_test_77de…b40', created: 'Janv 2026', last: 'il y a 3 j', reqs: '12 k' },
];
function ApiKeysScreen({ lang }) {
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secGovernance, lang === 'fr' ? 'Portail developpeur' : 'Developer portal']}
        title={lang === 'fr' ? 'Portail developpeur' : 'Developer portal'} subtitle={lang === 'fr' ? 'Cles API, limites de debit, journaux de requetes.' : 'API keys, rate limits, request logs.'}
        action={<><Button variant="outline" icon="externalLink">Docs</Button><Button variant="primary" icon="plus">{lang === 'fr' ? 'Nouvelle cle' : 'New key'}</Button></>} />
      <div className="mb-4"><StatStrip items={[
        { label: lang === 'fr' ? 'Requetes (24h)' : 'Requests (24h)', value: '142 k', delta: '+6%', accent: '#2B4C7E', spark: SPARK.bookings },
        { label: lang === 'fr' ? "Taux d'erreur" : 'Error rate', value: '0,2%', delta: '-0,1', deltaDir: 'up', accent: '#45B39D', spark: SPARK.completion },
        { label: 'p95 latence', value: '184 ms', accent: '#7EC8E3', spark: SPARK.revenue },
        { label: lang === 'fr' ? 'Limite de debit' : 'Rate limit', value: '600/min', accent: '#86BD58' },
      ]} /></div>
      <DataTable columns={[
        { key: 'name', label: lang === 'fr' ? 'Cle' : 'Key', render: (k) => <div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-navy/8 text-brand-navy"><Icon name="key" className="h-4 w-4" /></span><div><p className="font-medium text-zinc-800">{k.name}</p><p className="font-mono text-[11px] text-zinc-400">{k.prefix}</p></div></div> },
        { key: 'reqs', label: lang === 'fr' ? 'Requetes' : 'Requests', align: 'right', render: (k) => <span className="tabular-nums text-zinc-700">{k.reqs}</span> },
        { key: 'last', label: lang === 'fr' ? 'Derniere' : 'Last used', render: (k) => <span className="text-zinc-500">{k.last}</span> },
        { key: 'created', label: lang === 'fr' ? 'Creee' : 'Created', render: (k) => <span className="text-zinc-500">{k.created}</span> },
        { key: 'act', label: '', align: 'right', render: () => <Button variant="dangerSoft" size="sm">{lang === 'fr' ? 'Revoquer' : 'Revoke'}</Button> },
      ]} rows={API_KEYS} />
    </div>
  );
}

function SettingsScreen({ lang }) {
  const [flags, setFlags] = useState({ tips: true, telehealth: false, ai: false, voice: false });
  const tog = (k) => setFlags((s) => ({ ...s, [k]: !s[k] }));
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secGovernance, lang === 'fr' ? 'Parametres' : 'Settings']}
        title={lang === 'fr' ? 'Parametres' : 'Settings'} subtitle={lang === 'fr' ? 'Plateforme, frais par region, drapeaux de fonctionnalites.' : 'Platform, per-region fees, feature flags.'} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-1 text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'General' : 'General'}</h3>
          <FieldRow label={lang === 'fr' ? 'Langue par defaut' : 'Default language'}><PillToggle size="sm" value="fr" onChange={() => {}} options={[{ value: 'fr', label: 'FR' }, { value: 'en', label: 'EN' }]} /></FieldRow>
          <FieldRow label={lang === 'fr' ? 'Fuseau horaire' : 'Timezone'}><span className="text-[13px] font-medium text-zinc-700">America/Toronto</span></FieldRow>
          <FieldRow label={lang === 'fr' ? 'Devise' : 'Currency'}><span className="text-[13px] font-medium text-zinc-700">CAD ($)</span></FieldRow>
        </Card>
        <Card className="p-5">
          <h3 className="mb-1 text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Frais par region' : 'Per-region fees'}</h3>
          <FieldRow label="Quebec"><span className="text-[13px] font-medium text-zinc-700">15% + TPS/TVQ</span></FieldRow>
          <FieldRow label="Ontario"><span className="inline-flex items-center gap-1 text-[12px] text-zinc-400"><span className="rounded-full bg-zinc-100 px-1.5 py-px text-[9px] font-semibold uppercase">{STRINGS[lang].comingSoon}</span></span></FieldRow>
          <FieldRow label="Atlantique"><span className="inline-flex items-center gap-1 text-[12px] text-zinc-400"><span className="rounded-full bg-zinc-100 px-1.5 py-px text-[9px] font-semibold uppercase">{STRINGS[lang].comingSoon}</span></span></FieldRow>
        </Card>
        <Card className="p-5 lg:col-span-2">
          <h3 className="mb-1 text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Drapeaux de fonctionnalites' : 'Feature flags'}</h3>
          <p className="mb-2 text-[12px] text-zinc-400">{lang === 'fr' ? 'Activez progressivement les fonctionnalites de la feuille de route.' : 'Gradually roll out roadmap features.'}</p>
          {[['tips', lang === 'fr' ? 'Pourboires' : 'Tips'], ['telehealth', lang === 'fr' ? 'Triage telesante' : 'Telehealth triage'], ['ai', lang === 'fr' ? 'Score de risque IA' : 'AI risk scoring'], ['voice', lang === 'fr' ? 'Reservation telephonique' : 'Phone booking']].map((f) => (
            <FieldRow key={f[0]} label={f[1]}><Switch checked={flags[f[0]]} onChange={() => tog(f[0])} /></FieldRow>
          ))}
        </Card>
      </div>
    </div>
  );
}

const EMR_LOGS = [
  { id: 'e1', event: 'visit_note.push', dest: 'Clinique Rosemont', status: 'ok', date: '31 mai 14:30' },
  { id: 'e2', event: 'visit_note.push', dest: 'Dr. Lavoie (Westmount)', status: 'ok', date: '31 mai 12:10' },
  { id: 'e3', event: 'visit_note.push', dest: 'CHSLD Marie-Victorin', status: 'error', date: '31 mai 09:44' },
  { id: 'e4', event: 'lab_result.pull', dest: 'LifeLabs', status: 'ok', date: '30 mai 18:02' },
];
function IntegrationsScreen({ lang }) {
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secGovernance, lang === 'fr' ? 'Integrations EMR' : 'EMR integrations']}
        title={lang === 'fr' ? 'Integrations EMR' : 'EMR integrations'} subtitle={lang === 'fr' ? 'Synchronisation des notes de visite · journaux et file d\'erreurs.' : 'Visit-note sync · logs and error queue.'} />
      <div className="mb-4"><StatStrip items={[
        { label: lang === 'fr' ? 'Synchros (24h)' : 'Syncs (24h)', value: '312', accent: '#2B4C7E' },
        { label: lang === 'fr' ? 'Reussies' : 'Succeeded', value: '308', accent: '#45B39D' },
        { label: lang === 'fr' ? 'En erreur' : 'Errors', value: '4', accent: '#FF183F' },
        { label: lang === 'fr' ? 'Partenaires' : 'Partners', value: '6', accent: '#7EC8E3' },
      ]} /></div>
      <DataTable columns={[
        { key: 'event', label: lang === 'fr' ? 'Evenement' : 'Event', mono: true },
        { key: 'dest', label: 'Destination', render: (e) => <span className="text-zinc-600">{e.dest}</span> },
        { key: 'status', label: lang === 'fr' ? 'Statut' : 'Status', render: (e) => e.status === 'ok' ? <Tag color="#45B39D" dot>OK</Tag> : <Tag color="#FF183F" dot>{lang === 'fr' ? 'Erreur' : 'Error'}</Tag> },
        { key: 'date', label: 'Date', align: 'right', render: (e) => <span className="text-zinc-500">{e.date}</span> },
        { key: 'act', label: '', align: 'right', render: (e) => e.status === 'error' ? <Button variant="outline" size="sm" icon="rotateCw">{lang === 'fr' ? 'Reessayer' : 'Retry'}</Button> : null },
      ]} rows={EMR_LOGS} />
    </div>
  );
}

function CampaignsScreen({ lang }) {
  const ch = [['Google Ads', 1840, 38, '#2B4C7E'], ['Meta', 1210, 27, '#45B39D'], ['Referral', 880, 19, '#7EC8E3'], ['Organique', 640, 16, '#86BD58']];
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secOverview, lang === 'fr' ? 'Analytique des campagnes' : 'Campaign analytics']}
        title={lang === 'fr' ? 'Analytique des campagnes' : 'Campaign analytics'} subtitle={lang === 'fr' ? 'Attribution par canal · cout par acquisition.' : 'Channel attribution · cost per acquisition.'} />
      <div className="mb-4"><StatStrip items={[
        { label: lang === 'fr' ? 'Nouv. patients' : 'New patients', value: '512', delta: '+22%', accent: '#2B4C7E', spark: SPARK.bookings },
        { label: 'CAC', value: '18,40 $', delta: '-8%', deltaDir: 'up', accent: '#45B39D', spark: SPARK.completion },
        { label: 'ROAS', value: '4,2x', delta: '+0,4', accent: '#7EC8E3', spark: SPARK.gmv },
        { label: lang === 'fr' ? 'Depense (mois)' : 'Spend (mo)', value: '9 420 $', accent: '#86BD58', spark: SPARK.revenue },
      ]} /></div>
      <Card className="p-5">
        <h3 className="mb-3 text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Acquisition par canal' : 'Acquisition by channel'}</h3>
        <div className="space-y-3">
          {ch.map((c) => (
            <div key={c[0]} className="flex items-center gap-3"><span className="w-28 text-[13px] text-zinc-600">{c[0]}</span>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-zinc-100"><div className="h-full rounded-full" style={{ width: c[2] + '%', background: c[3] }} /></div>
              <span className="w-20 text-right text-[12px] text-zinc-500">{c[1]} · {c[2]}%</span></div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function DemandMapInner() {
  const ref = useRef(null); const mapRef = useRef(null); const [failed, setFailed] = useState(false);
  useEffect(() => {
    let cancelled = false, tries = 0;
    function init() {
      if (cancelled) return;
      if (!window.mapboxgl) { if (tries++ > 40) { setFailed(true); return; } return void setTimeout(init, 150); }
      mapboxgl.accessToken = MAPBOX_TOKEN;
      const map = new mapboxgl.Map({ container: ref.current, style: 'mapbox://styles/mapbox/light-v11', center: [-73.59, 45.52], zoom: 9.6, attributionControl: false, preserveDrawingBuffer: true });
      mapRef.current = map; map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-right');
      map.on('load', () => {
        if (cancelled) return;
        const pts = []; const centers = [[-73.567, 45.51], [-73.57, 45.46], [-73.58, 45.53], [-73.55, 45.55], [-73.62, 45.5], [-73.49, 45.53]];
        centers.forEach((c, ci) => { const n = 40 - ci * 4; for (let i = 0; i < n; i++) { const w = Math.max(0, 1 - (ci * 0.13) - Math.random() * 0.3); pts.push({ type: 'Feature', properties: { w }, geometry: { type: 'Point', coordinates: [c[0] + (Math.random() - 0.5) * 0.06, c[1] + (Math.random() - 0.5) * 0.06] } }); } });
        map.addSource('demand', { type: 'geojson', data: { type: 'FeatureCollection', features: pts } });
        map.addLayer({ id: 'heat', type: 'circle', source: 'demand', paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 9, 16, 11, 26, 13, 44],
          'circle-color': ['interpolate', ['linear'], ['get', 'w'], 0, '#7EC8E3', 0.5, '#45B39D', 1, '#2B4C7E'],
          'circle-blur': 1.1, 'circle-opacity': 0.16 } });
        [120, 600, 1500].forEach((t) => setTimeout(() => { try { map.resize(); } catch (e) {} }, t));
      });
    }
    init();
    return () => { cancelled = true; if (mapRef.current) mapRef.current.remove(); };
  }, []);
  return <div className="mb-canvas relative h-full w-full overflow-hidden rounded-xl border border-zinc-200" style={{ background: '#eef1f5' }}><div ref={ref} className="h-full w-full" />{failed && <div className="absolute inset-0 grid place-items-center text-sm text-zinc-400">Carte indisponible</div>}</div>;
}
function DemandView({ lang }) {
  return (
    <>
      <p className="mb-3 text-[13px] text-zinc-500">{lang === 'fr' ? 'Densite des reservations · reperez les zones sous-desservies.' : 'Booking density · spot under-served zones.'}</p>
      <div style={{ height: 'calc(100vh - 252px)', minHeight: 460 }}><DemandMapInner /></div>
    </>
  );
}
window.DemandView = DemandView;

Object.assign(window, { AuditScreen, OiiqScreen, ConsentsScreen, DataRequestsScreen, TemplatesScreen, ApiKeysScreen, SettingsScreen, IntegrationsScreen, CampaignsScreen, DemandView });
