/* Spec & handoff — engineer-facing deliverables: IA tree, quick wins, component notes, tokens, roadmap appendix. */

function SpecShell({ lang, children, tab, setTab }) {
  const tabs = [
    { id: 'ia', fr: 'Arborescence IA', en: 'IA tree' },
    { id: 'wins', fr: 'Quick wins', en: 'Quick wins' },
    { id: 'components', fr: 'Composants', en: 'Components' },
    { id: 'tokens', fr: 'Tokens', en: 'Tokens' },
    { id: 'roadmap', fr: 'Annexe feuille de route', en: 'Roadmap appendix' },
  ];
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', lang === 'fr' ? 'Specification' : 'Spec']}
        title={lang === 'fr' ? 'Specification et remise' : 'Spec & handoff'}
        subtitle={lang === 'fr' ? 'Livrables texte a remettre a l\'ingenieur — IA, tokens, notes de composants, feuille de route.' : 'Text deliverables to hand to engineering — IA, tokens, component notes, roadmap.'}
        action={<Button variant="outline" icon="download">{lang === 'fr' ? 'Exporter en MD' : 'Export MD'}</Button>} />
      <div className="mb-5 flex flex-wrap items-center gap-1 border-b border-zinc-200">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className={cx('relative -mb-px px-3.5 py-2.5 text-[13px] font-medium transition-colors', tab === t.id ? 'text-brand-navy' : 'text-zinc-500 hover:text-zinc-800')}>
            {t[lang]}{tab === t.id && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand-navy" />}
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}

// ---- IA tree ----
const IA_TREE = [
  { sec: 'Overview', icon: 'layoutDashboard', items: [
    { l: 'Dashboard home — KPIs, activity heatmap, stuck-booking triage, announcements' },
    { l: 'Growth analytics' },
    { l: 'Campaign analytics', f: true }, { l: 'Demand heatmap by region', f: true }, { l: 'Surge pricing dashboard', f: true },
  ]},
  { sec: 'People', icon: 'users', items: [
    { l: 'Verification queue', note: 'pinned top-level — #1 workflow, also surfaced on Overview' },
    { l: 'Nurses — roster + detail (Documents / Bookings / Ratings tabs)' },
    { l: 'Patients — CRM derived from Bookings (no Patient entity yet)' },
    { l: 'Admins — accounts, roles, permissions' },
    { l: 'B2B clients', f: true }, { l: 'Family caregivers (booking-as / booking-for)', f: true }, { l: 'Care coordinators', f: true },
  ]},
  { sec: 'Operations', icon: 'briefcase', items: [
    { l: 'Bookings — list (series filter + recurrence + risk columns)' },
    { l: 'Live map', note: 'pinned top-level — active nurse + booking pins, stuck triage' },
    { l: 'Services & expertises — bilingual catalog' },
    { l: 'Calendar' }, { l: 'Coverage zones — region picker ready for expansion' },
    { l: 'Reviews' }, { l: 'Support tickets' }, { l: 'Incidents — to upgrade to active triage' },
    { l: 'Care plans', f: true }, { l: 'Recurring bookings', f: true }, { l: 'Inbound-call queue (voice booking)', f: true },
    { l: 'Equipment / supply inventory', f: true }, { l: 'Lab test coordination', f: true },
    { l: 'Telehealth triage (booking-detail tab)', f: true }, { l: 'Emergency escalation queue', f: true },
    { l: 'Integrations: pharmacy', f: true },
  ]},
  { sec: 'Finance', icon: 'wallet', items: [
    { l: 'Wallet' }, { l: 'Payouts — weekly Stripe Connect, double-confirm' },
    { l: 'Invoices' }, { l: 'Refunds' }, { l: 'Promotions (loyalty)' }, { l: 'Reports' },
    { l: 'Insurance claims (RAMQ + private)', f: true, stub: true }, { l: 'Tips (pool + payout breakdown)', f: true },
    { l: 'Referral payouts', f: true }, { l: 'B2B billing', f: true },
  ]},
  { sec: 'Governance', icon: 'shieldCheck', items: [
    { l: 'Audit log (Law 25)' }, { l: 'OIIQ license expiry' },
    { l: 'Consents (Law 25)' }, { l: 'Data requests (Law 25)' },
    { l: 'Notification templates' }, { l: 'Push history' }, { l: 'API keys' }, { l: 'Settings' },
    { l: 'Background check renewals', f: true }, { l: 'EMR sync logs', f: true }, { l: 'Webhook subscriptions', f: true },
    { l: 'Public status page', f: true }, { l: 'Insurance partner agreements', f: true }, { l: 'Feature flags / A-B (under Settings)', f: true },
  ]},
];

function IATree({ lang }) {
  return (
    <div>
      <Card className="mb-4 p-4">
        <p className="text-[13px] leading-relaxed text-zinc-600">
          {lang === 'fr'
            ? '36 elements → 5 sections. Decisions cles : la File de verification et la Carte en direct sont des elements de premier niveau (et non des onglets) car ce sont les taches les plus frequentes / a plus forte valeur. Les elements en '
            : '36 items → 5 sections. Key calls: Verification queue and Live map are promoted to top-level items (not tabs) because they are the highest-frequency / highest-value tasks. Items in '}
          <span className="italic text-zinc-400">{lang === 'fr' ? 'gris italique' : 'grey italics'}</span>
          {lang === 'fr' ? ' sont des marqueurs « a venir » — pas de routes reelles.' : ' are future placeholders — not real routes.'}
        </p>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        {IA_TREE.map((s) => (
          <Card key={s.sec} className="p-5">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-navy/8 text-brand-navy"><Icon name={s.icon} className="h-4 w-4" /></span>
              <h3 className="text-[15px] font-bold text-zinc-900">{s.sec}</h3>
              <span className="ml-auto text-[11px] text-zinc-400">{s.items.filter((i) => !i.f).length} {lang === 'fr' ? 'actifs' : 'live'} · {s.items.filter((i) => i.f).length} {lang === 'fr' ? 'a venir' : 'future'}</span>
            </div>
            <ul className="space-y-1.5">
              {s.items.map((it, i) => (
                <li key={i} className={cx('flex items-start gap-2 text-[13px] leading-snug', it.f ? 'text-zinc-400' : 'text-zinc-700')}>
                  <Icon name={it.f ? 'circle' : 'circleDot'} className={cx('mt-0.5 h-3 w-3 shrink-0', it.f ? 'text-zinc-300' : 'text-brand-mint')} />
                  <span className={it.f ? 'italic' : ''}>
                    {it.l}
                    {it.note && <span className="ml-1 rounded bg-brand-skyTint px-1.5 py-px text-[10px] font-medium not-italic text-brand-navy">{it.note}</span>}
                    {it.stub && <span className="ml-1 rounded bg-[#FFF3E0] px-1.5 py-px text-[10px] font-medium not-italic text-[#B25E00]">{lang === 'fr' ? 'stub route' : 'route stub'}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ---- Quick wins ----
function QuickWins({ lang }) {
  const wins = [
    { fr: 'Effondrer 36 → 5 sections', en: 'Collapse 36 → 5 sections', dFr: 'La plus grosse douleur. Nouvelle IA + sidebar navy avec accent mint.', dEn: 'The biggest pain. New IA + navy sidebar with mint accent.' },
    { fr: 'Refondre la file de verification', en: 'Rebuild the verification queue', dFr: 'Split liste + visionneuse, navigation clavier. Tache #1 en frequence.', dEn: 'Split list + viewer, keyboard nav. The #1 task by frequency.' },
    { fr: 'Banniere de tri des reservations bloquees', en: 'Stuck-booking triage banner', dFr: 'Surface PRE_AUTHORIZED >15 min et EN_ROUTE >30 min sur l\'accueil + carte.', dEn: 'Surface PRE_AUTHORIZED >15 min and EN_ROUTE >30 min on home + map.' },
    { fr: 'Unifier les badges de statut', en: 'Unify status badges', dFr: 'rounded-full 11px, mapping couleur de marque unique. Un seul composant.', dEn: 'rounded-full 11px, single brand color map. One component.' },
    { fr: 'Polir cartes + tableaux', en: 'Polish cards + tables', dFr: 'rounded-xl, shadow-card, hover sky-tint, KPIs avec sparklines.', dEn: 'rounded-xl, shadow-card, sky-tint row hover, KPIs with sparklines.' },
  ];
  const schedule = [
    { fr: 'Carte en direct (integration carto live)', en: 'Live map (real-time map integration)', size: 'L' },
    { fr: 'Detail infirmiere enrichi (onglets futurs)', en: 'Enriched nurse detail (future tabs)', size: 'M' },
    { fr: 'Portail developpeur (cles API)', en: 'Developer portal (API keys)', size: 'L' },
    { fr: 'Incidents → file de triage active', en: 'Incidents → active triage queue', size: 'M' },
  ];
  const stubs = ['Insurance claims (RAMQ + private)', 'Recurring bookings', 'Care plans', 'Tips', 'Emergency escalation queue', 'B2B clients'];
  return (
    <div className="space-y-5">
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-[15px] font-bold text-zinc-900"><span className="grid h-6 w-6 place-items-center rounded-full bg-brand-mint text-[12px] font-bold text-white">5</span>{lang === 'fr' ? 'A livrer en premier' : 'Ship first'}</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {wins.map((w, i) => (
            <Card key={i} className="p-4">
              <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-brand-navy text-[13px] font-bold text-white">{i + 1}</div>
              <p className="text-[14px] font-semibold text-zinc-900">{w[lang]}</p>
              <p className="mt-1 text-[12px] leading-relaxed text-zinc-500">{w[lang === 'fr' ? 'dFr' : 'dEn']}</p>
            </Card>
          ))}
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-3 text-[15px] font-bold text-zinc-900">{lang === 'fr' ? 'A planifier (plus tard)' : 'Schedule (later)'}</h3>
          <ul className="space-y-2">
            {schedule.map((s, i) => (
              <li key={i} className="flex items-center justify-between rounded-lg border border-zinc-100 bg-zinc-50/60 px-3 py-2 text-[13px] text-zinc-700">
                <span>{s[lang]}</span><EffortTag size={s.size} />
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <h3 className="mb-1 text-[15px] font-bold text-zinc-900">{lang === 'fr' ? 'Stubs « Bientot » a ajouter' : '"Coming soon" route stubs'}</h3>
          <p className="mb-3 text-[12px] text-zinc-500">{lang === 'fr' ? 'A minima dans la sidebar pour que l\'equipe ops decouvre la feuille de route.' : 'At minimum in the sidebar so ops staff discover the roadmap.'}</p>
          <div className="flex flex-wrap gap-2">
            {stubs.map((s) => <span key={s} className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-[12px] font-medium text-zinc-600"><span className="rounded-full bg-zinc-100 px-1.5 py-px text-[9px] font-semibold uppercase text-zinc-400">{lang === 'fr' ? 'bientot' : 'soon'}</span>{s}</span>)}
          </div>
        </Card>
      </div>
    </div>
  );
}
function EffortTag({ size }) {
  const c = { S: ['#DEF2EC', '#1F7A4D'], M: ['#DBF1F8', '#16607A'], L: ['#FFF3E0', '#B25E00'] }[size];
  return <span className="rounded-full px-2 py-0.5 text-[11px] font-bold" style={{ background: c[0], color: c[1] }}>{size}</span>;
}

// ---- Component notes ----
function ComponentNotes({ lang }) {
  const comps = [
    { n: 'Card', fr: 'rounded-xl, border-zinc-200, hover:border-zinc-300, shadow-card. Jamais teinte.', en: 'rounded-xl, border-zinc-200, hover:border-zinc-300, shadow-card. Never tinted.' },
    { n: 'Button', fr: 'primary = mint fill / hover mintPressed. navy = secondaire. outline + ghost + danger. h-9 / h-10, rounded-md, gap-2.', en: 'primary = mint fill / hover mintPressed. navy = secondary. outline + ghost + danger. h-9 / h-10, rounded-md, gap-2.' },
    { n: 'Badge', fr: 'rounded-full, 11px, font-medium, pastille + fond pastel. Un seul mapping couleur de statut.', en: 'rounded-full, 11px, font-medium, dot + pastel fill. Single status color map.' },
    { n: 'Input', fr: 'h-9, rounded-lg, border-zinc-200, focus ring navy/10 + border navy. Icone a gauche optionnelle.', en: 'h-9, rounded-lg, border-zinc-200, focus ring navy/10 + navy border. Optional leading icon.' },
    { n: 'Select', fr: 'Memes metriques que Input. Pilule segmentee pour 2-3 options courtes.', en: 'Same metrics as Input. Segmented pill for 2-3 short options.' },
    { n: 'Table', fr: 'Cases a cocher (bulk), en-tete 11px uppercase zinc-400, lignes denses, hover ligne = sky-tint #DBF1F8, tabular-nums pour l\'argent.', en: 'Row checkboxes (bulk), 11px uppercase zinc-400 header, tight rows, row hover = sky-tint #DBF1F8, tabular-nums for money.' },
    { n: 'PageHeader', fr: 'Fil d\'Ariane 12px au-dessus, titre 26-30px font-bold tracking-tight, sous-titre, actions a droite.', en: 'Breadcrumb 12px above, 26-30px font-bold tracking-tight title, subtitle, right-aligned actions.' },
    { n: 'EmptyState', fr: 'Icone dans cercle mint, titre, aide, CTA primaire. Centre, py-16.', en: 'Icon in mint circle, title, helper, primary CTA. Centered, py-16.' },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {comps.map((c) => (
        <Card key={c.n} className="flex gap-4 p-4">
          <div className="w-24 shrink-0"><code className="rounded bg-brand-navy/8 px-2 py-1 text-[12px] font-semibold text-brand-navy">{c.n}</code></div>
          <p className="text-[12.5px] leading-relaxed text-zinc-600">{c[lang]}</p>
        </Card>
      ))}
    </div>
  );
}

// ---- Tokens ----
function TokensView({ lang }) {
  const swatches = [
    ['Navy', '#2B4C7E', 'primary'], ['Navy deep', '#0B1E3F', 'sidebar'], ['Mint', '#45B39D', 'success / CTA'], ['Mint light', '#52CBB0', 'in-progress'],
    ['Sky', '#7EC8E3', 'info'], ['Sky tint', '#DBF1F8', 'row hover'], ['Peach', '#E79871', 'accent'], ['Pulse', '#86BD58', 'accent'],
  ];
  const status = [['PENDING', '#FF9A01'], ['PRE_AUTHORIZED', '#7EC8E3'], ['EN_ROUTE', '#2B4C7E'], ['IN_PROGRESS', '#52CBB0'], ['COMPLETED', '#45B39D'], ['CANCELLED', '#FF183F']];
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <h3 className="mb-3 text-[15px] font-bold text-zinc-900">{lang === 'fr' ? 'Palette de marque (verrouillee)' : 'Brand palette (locked)'}</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {swatches.map((s) => (
            <div key={s[0]} className="overflow-hidden rounded-lg border border-zinc-200">
              <div className="h-14" style={{ background: s[1] }} />
              <div className="p-2.5"><p className="text-[13px] font-semibold text-zinc-800">{s[0]}</p><p className="font-mono text-[11px] text-zinc-400">{s[1]}</p><p className="text-[11px] text-zinc-400">{s[2]}</p></div>
            </div>
          ))}
        </div>
      </Card>
      <Card className="p-5">
        <h3 className="mb-3 text-[15px] font-bold text-zinc-900">{lang === 'fr' ? 'Statuts de reservation' : 'Booking statuses'}</h3>
        <div className="flex flex-wrap gap-2">{status.map((s) => <span key={s[0]} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium" style={{ background: s[1] + '22', color: s[1] }}><span className="h-2 w-2 rounded-full" style={{ background: s[1] }} />{s[0]}</span>)}</div>
      </Card>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5"><h4 className="mb-2 text-[13px] font-bold text-zinc-900">{lang === 'fr' ? 'Rayons' : 'Radii'}</h4><ul className="space-y-1 text-[12px] text-zinc-600"><li>buttons / inputs — <b>10px</b></li><li>cards — <b>rounded-xl 12px</b></li><li>pills / badges — <b>full</b></li></ul></Card>
        <Card className="p-5"><h4 className="mb-2 text-[13px] font-bold text-zinc-900">{lang === 'fr' ? 'Ombres' : 'Shadows'}</h4><ul className="space-y-1 font-mono text-[11px] text-zinc-500"><li>card — 0 8px 32px /.04</li><li>soft — 0 4px 8px /.04</li><li>pop — 0 12px 32px /.16</li></ul></Card>
        <Card className="p-5"><h4 className="mb-2 text-[13px] font-bold text-zinc-900">{lang === 'fr' ? 'Type' : 'Type'}</h4><ul className="space-y-1 text-[12px] text-zinc-600"><li>Inter</li><li>Eyebrow 11px upper /.12em</li><li>Title 26-30 bold tight</li><li>tabular-nums (argent)</li></ul></Card>
      </div>
      <Card className="p-4"><p className="flex items-center gap-2 text-[12px] text-zinc-500"><Icon name="fileText" className="h-4 w-4 text-zinc-400" />{lang === 'fr' ? 'Fichier complet : ' : 'Full file: '}<code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-zinc-700">design/theme.css</code> — {lang === 'fr' ? 'Tailwind 4 @theme, pret a coller dans globals.css.' : 'Tailwind 4 @theme, ready to paste into globals.css.'}</p></Card>
    </div>
  );
}

// ---- Roadmap appendix ----
const ROADMAP = [
  ['A', 'Recurring & scheduled bookings', 'BookingSeries, RecurrenceRule', 'Bookings (series filter + column), Calendar', 'M'],
  ['A', 'Care plans', 'CarePlan (1st-class)', 'Operations (new route), Patient detail', 'L'],
  ['A', 'Family caregiver access', 'AccountLink (booking-as/for)', 'Patient table column, Patient detail tab', 'M'],
  ['A', 'Insurance integration (RAMQ + private)', 'Claim, Eligibility', 'Finance → Insurance claims (stub now)', 'L'],
  ['A', 'Pre-visit telehealth triage', 'TriageCall, Recording', 'Booking detail tab, retention controls', 'M'],
  ['A', 'Voice / phone booking', 'InboundCall', 'Operations → call queue', 'M'],
  ['B', 'Continuing education (CE) tracking', 'CECredit, Course', 'Governance + Nurse detail tab', 'M'],
  ['B', 'Tips', 'Tip, TipPool', 'Finance (breakdown), Nurse detail stat', 'S'],
  ['B', 'Equipment / supply inventory', 'InventoryItem, ReorderAlert', 'Operations (new top-level)', 'M'],
  ['B', 'Nurse teams / pairs', 'Booking.nurses[] (multi)', 'Booking, Calendar, Payouts (split)', 'L'],
  ['B', 'Background check renewals', 'BackgroundCheck', 'Governance (next to OIIQ expiry)', 'S'],
  ['C', 'Patient health timeline', 'Vital, Measurement', 'People → Patient detail (read-only)', 'M'],
  ['C', 'Wound photo timeline', 'WoundPhoto (Law 25 gated)', 'Patient detail tab + consent gate', 'M'],
  ['C', 'EMR integration', 'EmrSyncLog, ErrorQueue', 'Governance → Integrations', 'L'],
  ['C', 'Lab test coordination', 'LabOrder, LabResult', 'Operations (new route)', 'M'],
  ['C', 'Medication reminders', 'ReminderSchedule', 'Templates extends + per-patient view', 'S'],
  ['C', 'Emergency escalation flow', 'Incident (upgrade), Escalation', 'Operations → Incidents (active triage)', 'L'],
  ['D', 'B2B portal', 'B2BClient', 'People (new entity) + Finance billing', 'L'],
  ['D', 'Senior living facility integration', 'Facility, Residents[]', 'Coverage + Recurring bookings', 'M'],
  ['D', 'Pharmacy partnerships', 'PharmacyOrder', 'Operations → Integrations', 'M'],
  ['D', 'Referral program', 'Referral, ReferralPayout', 'Promotions + Finance sub-page', 'S'],
  ['D', 'Loyalty / rewards', 'LoyaltyTier', 'Promotions', 'S'],
  ['D', 'Geographic expansion', 'Region, TaxRule', 'Coverage (picker) + Settings (per-region)', 'L'],
  ['D', 'Marketing campaign analytics', 'Campaign, Attribution', 'Overview sub-tab', 'M'],
  ['E', 'Real-time incident triage', 'OnCallAssignment', 'Incidents (log → queue)', 'M'],
  ['E', 'AI risk scoring on bookings', 'RiskScore', 'Bookings column + booking detail', 'M'],
  ['E', 'Insurance claims (liability)', 'LiabilityClaim', 'Governance', 'M'],
  ['E', 'Two-way pre-visit verification', 'Booking lifecycle (new state)', 'Booking lifecycle', 'S'],
  ['E', 'Body cam / audio (opt-in)', 'Recording (Law 25)', 'Governance, sensitive storage', 'L'],
  ['F', 'Public API for partners', 'ApiClient, RateLimit', 'API keys → developer portal', 'L'],
  ['F', 'Webhook subscriptions', 'WebhookSub', 'Governance (new page)', 'M'],
  ['F', 'Public status page', 'StatusIncident', 'Governance (single page)', 'S'],
  ['F', 'Feature flags / A-B', 'FeatureFlag, Experiment', 'Settings sub-page', 'M'],
  ['F', 'Admin mobile push', 'AdminNotifPref', 'Settings (per-admin prefs)', 'S'],
  ['F', 'Embeddable booking widget SDK', 'WidgetToken', 'Governance → API docs', 'M'],
];
const GROUP_LABEL = { A: ['Patient', '#7EC8E3'], B: ['Nurse', '#45B39D'], C: ['Clinical', '#2B4C7E'], D: ['Business', '#86BD58'], E: ['Trust & safety', '#FF9A01'], F: ['Platform', '#E79871'] };

function RoadmapAppendix({ lang }) {
  const [g, setG] = useState('ALL');
  const rows = g === 'ALL' ? ROADMAP : ROADMAP.filter((r) => r[0] === g);
  return (
    <div>
      <Card className="mb-4 p-3"><div className="flex flex-wrap items-center gap-1.5">
        <button onClick={() => setG('ALL')} className={cx('rounded-full px-3 py-1 text-[12px] font-medium', g === 'ALL' ? 'bg-brand-navy text-white' : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200')}>{lang === 'fr' ? 'Toutes' : 'All'} ({ROADMAP.length})</button>
        {Object.entries(GROUP_LABEL).map(([k, v]) => (
          <button key={k} onClick={() => setG(k)} className={cx('inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium', g === k ? 'text-white' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200')} style={g === k ? { background: v[1] } : undefined}>
            <span className="h-2 w-2 rounded-full" style={{ background: g === k ? '#fff' : v[1] }} />{v[0]}
          </button>
        ))}
      </div></Card>
      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead><tr className="border-b border-zinc-100 bg-zinc-50/60 text-left text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
              <th className="px-4 py-3 font-semibold">{lang === 'fr' ? 'Fonctionnalite future' : 'Future feature'}</th>
              <th className="py-3 font-semibold">{lang === 'fr' ? 'Entites ajoutees' : 'Entities added'}</th>
              <th className="py-3 font-semibold">{lang === 'fr' ? 'Pages modifiees' : 'Pages modified'}</th>
              <th className="px-4 py-3 text-center font-semibold">{lang === 'fr' ? 'Effort' : 'Effort'}</th>
            </tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b border-zinc-50 hover:bg-brand-skyTint/50">
                  <td className="px-4 py-2.5"><div className="flex items-center gap-2"><span className="h-2 w-2 shrink-0 rounded-full" style={{ background: GROUP_LABEL[r[0]][1] }} /><span className="font-medium text-zinc-800">{r[1]}</span></div></td>
                  <td className="py-2.5"><code className="font-mono text-[11px] text-zinc-500">{r[2]}</code></td>
                  <td className="py-2.5 text-zinc-500">{r[3]}</td>
                  <td className="px-4 py-2.5 text-center"><EffortTag size={r[4]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function SpecScreen({ lang }) {
  const [tab, setTab] = useState('ia');
  return (
    <SpecShell lang={lang} tab={tab} setTab={setTab}>
      {tab === 'ia' && <IATree lang={lang} />}
      {tab === 'wins' && <QuickWins lang={lang} />}
      {tab === 'components' && <ComponentNotes lang={lang} />}
      {tab === 'tokens' && <TokensView lang={lang} />}
      {tab === 'roadmap' && <RoadmapAppendix lang={lang} />}
    </SpecShell>
  );
}

window.SpecScreen = SpecScreen;
