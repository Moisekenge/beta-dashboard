/* Lighter screens: Nurses roster, Bookings list, and a polished placeholder for not-yet-built routes. */

function Toolbar({ children }) {
  return <Card className="mb-4 p-0"><div className="flex flex-wrap items-center gap-3 p-3">{children}</div></Card>;
}
function SearchInput({ value, onChange, placeholder }) {
  return (
    <div className="relative min-w-[200px] flex-1">
      <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-9 pr-3 text-sm text-zinc-800 outline-none transition-colors placeholder:text-zinc-400 focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/10" />
    </div>
  );
}

function NursesScreen({ lang, setRoute, openNurse }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('ALL');
  const [sel, setSel] = useState([]);
  const statuses = [{ v: 'ALL', fr: 'Tous', en: 'All' }, { v: 'PENDING', fr: 'En attente', en: 'Pending' }, { v: 'APPROVED', fr: 'Approuvees', en: 'Approved' }, { v: 'REJECTED', fr: 'Refusees', en: 'Rejected' }];
  const rows = NURSES.filter((n) => (status === 'ALL' || n.status === status) && (n.firstName + ' ' + n.lastName + n.oiiq).toLowerCase().includes(q.toLowerCase()));
  const toggle = (id) => setSel((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);
  const allOn = rows.length > 0 && rows.every((n) => sel.includes(n.id));

  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secPeople, lang === 'fr' ? 'Infirmieres' : 'Nurses']}
        title={lang === 'fr' ? 'Infirmieres' : 'Nurses'}
        subtitle={lang === 'fr' ? '127 infirmieres · 48 en ligne · 5 en attente de verification' : '127 nurses · 48 online · 5 pending verification'}
        action={<><Button variant="outline" icon="download">{lang === 'fr' ? 'Exporter' : 'Export'}</Button><Button variant="primary" icon="fileCheck" onClick={() => setRoute('verification')}>{lang === 'fr' ? 'File de verification' : 'Verification queue'}</Button></>} />

      <Toolbar>
        <SearchInput value={q} onChange={setQ} placeholder={lang === 'fr' ? 'Rechercher par nom ou licence OIIQ…' : 'Search by name or OIIQ license…'} />
        <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-0.5">
          {statuses.map((s) => <button key={s.v} onClick={() => setStatus(s.v)} className={cx('rounded-md px-2.5 py-1.5 text-[12px] font-medium transition-colors', status === s.v ? 'bg-white text-zinc-900 shadow-soft' : 'text-zinc-500 hover:text-zinc-800')}>{s[lang]}</button>)}
        </div>
        <Button variant="outline" icon="filter">{lang === 'fr' ? 'Filtres' : 'Filters'}</Button>
      </Toolbar>

      <Card className="overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-100 text-left text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
              <th className="w-10 px-4 py-3"><input type="checkbox" checked={allOn} onChange={() => setSel(allOn ? [] : rows.map((n) => n.id))} className="h-4 w-4 accent-[#2B4C7E]" /></th>
              <th className="py-3 font-semibold">{lang === 'fr' ? 'Nom' : 'Name'}</th>
              <th className="py-3 font-semibold">OIIQ</th>
              <th className="py-3 font-semibold">{lang === 'fr' ? 'Statut' : 'Status'}</th>
              <th className="py-3 font-semibold">{lang === 'fr' ? 'En ligne' : 'Online'}</th>
              <th className="py-3 text-right font-semibold">{STRINGS[lang].rating}</th>
              <th className="py-3 text-right font-semibold">{lang === 'fr' ? 'Visites' : 'Visits'}</th>
              <th className="px-5 py-3 text-right font-semibold">{lang === 'fr' ? 'Solde' : 'Balance'}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((n) => (
              <tr key={n.id} className={cx('cursor-pointer border-b border-zinc-50 transition-colors', sel.includes(n.id) ? 'bg-brand-skyTint' : 'hover:bg-brand-skyTint')} onClick={() => openNurse(n.id)}>
                <td className="px-4 py-2.5" onClick={(e) => e.stopPropagation()}><input type="checkbox" checked={sel.includes(n.id)} onChange={() => toggle(n.id)} className="h-4 w-4 accent-[#2B4C7E]" /></td>
                <td className="py-2.5">
                  <div className="flex items-center gap-3">
                    <Avatar src={n.avatar} name={n.firstName + ' ' + n.lastName} size={34} ring={n.online ? '#45B39D' : undefined} />
                    <div><p className="font-medium text-zinc-800">{n.firstName} {n.lastName}</p>{n.flagged && <p className="flex items-center gap-1 text-[11px] font-medium text-[#B0102E]"><Icon name="alertTriangle" className="h-3 w-3" />{n.flagReason}</p>}</div>
                  </div>
                </td>
                <td className="py-2.5 text-zinc-500">{n.oiiq}</td>
                <td className="py-2.5"><VerifBadge status={n.status} lang={lang} /></td>
                <td className="py-2.5"><OnlineDot online={n.online} /></td>
                <td className="py-2.5 text-right tabular-nums"><span className="inline-flex items-center gap-1 text-zinc-700">{n.rating ? <><Icon name="star" className="h-3.5 w-3.5 text-[#E6A817]" fill="#E6A817" />{n.rating.toFixed(1)}</> : '—'}</span></td>
                <td className="py-2.5 text-right tabular-nums text-zinc-700">{n.visits}</td>
                <td className="px-5 py-2.5 text-right font-medium tabular-nums text-zinc-800">{n.payoutBalance} $</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {sel.length > 0 && (
        <div className="pointer-events-none sticky bottom-5 mt-4 flex justify-center">
          <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-zinc-200 bg-white px-4 py-2 shadow-card" style={{ boxShadow: '0 12px 32px rgba(11,30,63,0.16)' }}>
            <span className="text-[13px] font-medium text-zinc-700">{sel.length} {lang === 'fr' ? 'selectionnees' : 'selected'}</span>
            <span className="h-4 w-px bg-zinc-200" />
            <Button variant="ghost" size="sm" icon="download">{lang === 'fr' ? 'Exporter' : 'Export'}</Button>
            <Button variant="ghost" size="sm" icon="messageSquare">{lang === 'fr' ? 'Notifier' : 'Notify'}</Button>
            <Button variant="ghost" size="sm" onClick={() => setSel([])}>{lang === 'fr' ? 'Effacer' : 'Clear'}</Button>
          </div>
        </div>
      )}
    </div>
  );
}

function BookingsScreen({ lang }) {
  const [status, setStatus] = useState('ALL');
  const [series, setSeries] = useState(false);
  const rows = BOOKINGS.filter((b) => (status === 'ALL' || b.status === status) && (!series || b.recurring));
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secOperations, lang === 'fr' ? 'Reservations' : 'Bookings']}
        title={lang === 'fr' ? 'Reservations' : 'Bookings'}
        subtitle={lang === 'fr' ? 'Toutes les reservations, ponctuelles et recurrentes.' : 'All bookings, one-off and recurring.'}
        action={<Button variant="navy" icon="navigation">{lang === 'fr' ? 'Carte en direct' : 'Live map'}</Button>} />
      <Toolbar>
        <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 text-[12px]">
          {[['ALL', 'Tous', 'All'], ['PRE_AUTHORIZED', 'Pre-aut.', 'Pre-auth'], ['EN_ROUTE', 'En route', 'En route'], ['IN_PROGRESS', 'En cours', 'In prog.'], ['COMPLETED', 'Termine', 'Done'], ['CANCELLED', 'Annule', 'Cancel']].map((s) => (
            <button key={s[0]} onClick={() => setStatus(s[0])} className={cx('rounded-md px-2.5 py-1.5 font-medium transition-colors', status === s[0] ? 'bg-white text-zinc-900 shadow-soft' : 'text-zinc-500 hover:text-zinc-800')}>{lang === 'fr' ? s[1] : s[2]}</button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-[13px] text-zinc-600"><Switch checked={series} onChange={setSeries} /><span className="inline-flex items-center gap-1"><Icon name="repeat" className="h-3.5 w-3.5 text-zinc-400" />{lang === 'fr' ? 'Series recurrentes' : 'Recurring series'}</span></label>
      </Toolbar>
      <Card className="overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-zinc-100 text-left text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
            <th className="w-10 px-4 py-3"><input type="checkbox" className="h-4 w-4 accent-[#2B4C7E]" /></th>
            <th className="py-3 font-semibold">Patient</th><th className="py-3 font-semibold">{lang === 'fr' ? 'Infirmiere' : 'Nurse'}</th>
            <th className="py-3 font-semibold">{lang === 'fr' ? 'Statut' : 'Status'}</th><th className="py-3 font-semibold">{lang === 'fr' ? 'Risque' : 'Risk'}</th>
            <th className="py-3 font-semibold">{lang === 'fr' ? 'Recurrence' : 'Recurrence'}</th><th className="px-5 py-3 text-right font-semibold">Total</th>
          </tr></thead>
          <tbody>
            {rows.map((b) => (
              <tr key={b.id} className="cursor-pointer border-b border-zinc-50 transition-colors hover:bg-brand-skyTint">
                <td className="px-4 py-2.5" onClick={(e) => e.stopPropagation()}><input type="checkbox" className="h-4 w-4 accent-[#2B4C7E]" /></td>
                <td className="py-2.5 font-medium text-zinc-800">{b.patient}</td>
                <td className="py-2.5 text-zinc-500">{b.nurse || <span className="text-zinc-400">{lang === 'fr' ? 'Non assigne' : 'Unassigned'}</span>}</td>
                <td className="py-2.5"><StatusBadge status={b.status} lang={lang} /></td>
                <td className="py-2.5">{b.risk === 'high' ? <span className="rounded-full bg-[#FCE4E8] px-2 py-0.5 text-[11px] font-medium text-[#B0102E]">{lang === 'fr' ? 'Eleve' : 'High'}</span> : b.risk === 'med' ? <span className="rounded-full bg-[#FFF3E0] px-2 py-0.5 text-[11px] font-medium text-[#B25E00]">{lang === 'fr' ? 'Moyen' : 'Med'}</span> : <span className="text-[12px] text-zinc-400">{lang === 'fr' ? 'Faible' : 'Low'}</span>}</td>
                <td className="py-2.5">{b.recurring ? <span className="inline-flex items-center gap-1 text-[12px] font-medium text-brand-navy"><Icon name="repeat" className="h-3.5 w-3.5" />{lang === 'fr' ? 'Hebdo' : 'Weekly'}</span> : <span className="text-[12px] text-zinc-400">—</span>}</td>
                <td className="px-5 py-2.5 text-right font-medium tabular-nums text-zinc-800">{b.total} $</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <p className="mt-3 flex items-center gap-1.5 text-[12px] text-zinc-400"><Icon name="repeat" className="h-3.5 w-3.5" />{lang === 'fr' ? 'La colonne Recurrence et le filtre Series preparent les reservations recurrentes (feuille de route Q1).' : 'The Recurrence column and Series filter pre-wire recurring bookings (Q1 roadmap).'}</p>
    </div>
  );
}

const PLACEHOLDER_META = {
  patients: { icon: 'users', fr: 'Patients', en: 'Patients', sec: 'secPeople', descFr: 'CRM patient derive des reservations (pas d\'entite Patient cote backend pour l\'instant). Colonne "reserve par / pour" prete pour les proches aidants.', descEn: 'Patient CRM derived from bookings (no Patient entity yet). "Booked by / for" column ready for family caregivers.' },
  admins: { icon: 'userCog', fr: 'Admins', en: 'Admins', sec: 'secPeople', descFr: 'Gestion des comptes admin, roles et permissions.', descEn: 'Admin account, role and permission management.' },
  analytics: { icon: 'trendingUp', fr: 'Analytique de croissance', en: 'Growth analytics', sec: 'secOverview', descFr: 'KPIs de croissance, cohortes, attribution. Sous-onglet campagnes a venir.', descEn: 'Growth KPIs, cohorts, attribution. Campaign sub-tab coming.' },
  services: { icon: 'sparkles', fr: 'Services et expertises', en: 'Services & expertises', sec: 'secOperations', descFr: 'Catalogue bilingue des expertises et services priorises.', descEn: 'Bilingual catalog of expertises and priced services.' },
  calendar: { icon: 'calendarDays', fr: 'Calendrier', en: 'Calendar', sec: 'secOperations', descFr: 'Vue calendrier des reservations et disponibilites.', descEn: 'Calendar view of bookings and availability.' },
  coverage: { icon: 'map', fr: 'Zones de couverture', en: 'Coverage zones', sec: 'secOperations', descFr: 'Zones desservies. Selecteur de region pret pour l\'expansion (Ontario / Atlantique).', descEn: 'Served zones. Region picker ready for expansion (Ontario / Atlantic).' },
  reviews: { icon: 'star', fr: 'Avis', en: 'Reviews', sec: 'secOperations', descFr: 'Avis patients, signalement des notes basses.', descEn: 'Patient reviews, low-rating flagging.' },
  support: { icon: 'lifeBuoy', fr: 'Billets de support', en: 'Support tickets', sec: 'secOperations', descFr: 'File de tickets de support. Chat admin en direct a venir.', descEn: 'Support ticket queue. Live admin chat coming.' },
  incidents: { icon: 'siren', fr: 'Incidents', en: 'Incidents', sec: 'secOperations', descFr: 'A faire passer de journal passif a file de triage active avec assignation de garde.', descEn: 'To upgrade from passive log to active triage queue with on-call assignment.' },
  wallet: { icon: 'wallet', fr: 'Portefeuille', en: 'Wallet', sec: 'secFinance', descFr: 'Solde plateforme, mouvements Stripe.', descEn: 'Platform balance, Stripe movements.' },
  payouts: { icon: 'banknote', fr: 'Versements', en: 'Payouts', sec: 'secFinance', descFr: 'Versements hebdomadaires Stripe Connect, double confirmation.', descEn: 'Weekly Stripe Connect payouts, double-confirm.' },
  invoices: { icon: 'receipt', fr: 'Factures', en: 'Invoices', sec: 'secFinance', descFr: 'Factures patients en CAD (fr-CA).', descEn: 'Patient invoices in CAD (fr-CA).' },
  refunds: { icon: 'undo2', fr: 'Remboursements', en: 'Refunds', sec: 'secFinance', descFr: 'Demandes de remboursement et capture/annulation Stripe.', descEn: 'Refund requests and Stripe capture/void.' },
  promotions: { icon: 'tag', fr: 'Promotions', en: 'Promotions', sec: 'secFinance', descFr: 'Codes promo, fidelite. Parrainage a venir.', descEn: 'Promo codes, loyalty. Referrals coming.' },
  reports: { icon: 'fileBarChart', fr: 'Rapports', en: 'Reports', sec: 'secFinance', descFr: 'Rapports financiers exportables.', descEn: 'Exportable financial reports.' },
  audit: { icon: 'scrollText', fr: "Journal d'audit", en: 'Audit log', sec: 'secGovernance', descFr: 'Trace immuable des actions admin (Loi 25). Acces aux donnees de sante audite.', descEn: 'Immutable trail of admin actions (Law 25). Health-data access audited.' },
  oiiq: { icon: 'shieldCheck', fr: 'Expiration OIIQ', en: 'OIIQ expiry', sec: 'secGovernance', descFr: 'Surveillance des licences expirant. Renouvellement antecedents juste a cote.', descEn: 'Monitor expiring licenses. Background-check renewals sit alongside.' },
  consents: { icon: 'clipboardList', fr: 'Consentements (Loi 25)', en: 'Consents (Law 25)', sec: 'secGovernance', descFr: 'Consentements de confidentialite Quebec. Porte d\'acces aux donnees sensibles (photos de plaies).', descEn: 'Quebec privacy consents. Gate for sensitive data (wound photos).' },
  datareq: { icon: 'fileWarning', fr: 'Demandes de donnees', en: 'Data requests', sec: 'secGovernance', descFr: 'Demandes d\'acces / suppression (Loi 25).', descEn: 'Access / deletion requests (Law 25).' },
  templates: { icon: 'bell', fr: 'Modeles de notification', en: 'Notification templates', sec: 'secGovernance', descFr: 'Modeles push / courriel / SMS bilingues. Rappels de medicaments a venir.', descEn: 'Bilingual push / email / SMS templates. Medication reminders coming.' },
  apikeys: { icon: 'key', fr: 'Cles API', en: 'API keys', sec: 'secGovernance', descFr: 'A promouvoir en portail developpeur (limites, journaux, taux d\'erreur).', descEn: 'To promote into a developer portal (limits, logs, error rates).' },
  settings: { icon: 'settings', fr: 'Parametres', en: 'Settings', sec: 'secGovernance', descFr: 'Parametres plateforme, frais par region, drapeaux de fonctionnalites.', descEn: 'Platform settings, per-region fees, feature flags.' },
};

function PlaceholderScreen({ route, lang, setRoute }) {
  const m = PLACEHOLDER_META[route] || { icon: 'folder', fr: route, en: route, sec: 'secOverview', descFr: '', descEn: '' };
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang][m.sec], m[lang]]} title={m[lang]}
        subtitle={lang === 'fr' ? m.descFr : m.descEn}
        action={<Button variant="outline" icon="fileText" onClick={() => setRoute('spec')}>{lang === 'fr' ? 'Voir la specification' : 'View spec'}</Button>} />
      <Card>
        <EmptyState icon={m.icon}
          title={lang === 'fr' ? `« ${m[lang]} » suit le meme systeme de composants` : `"${m[lang]}" follows the same component system`}
          description={lang === 'fr' ? 'Cet ecran reutilise les memes Card, Table, Badge, PageHeader et etats vides que les ecrans concus. La specification detaille la mise en page exacte et les entites backend.' : 'This screen reuses the same Card, Table, Badge, PageHeader and empty states as the designed screens. The spec details the exact layout and backend entities.'}
          action={<div className="flex gap-2"><Button variant="primary" icon="fileText" onClick={() => setRoute('spec')}>{lang === 'fr' ? 'Ouvrir la specification' : 'Open spec'}</Button><Button variant="outline" icon="layoutDashboard" onClick={() => setRoute('home')}>{lang === 'fr' ? 'Retour au tableau de bord' : 'Back to dashboard'}</Button></div>} />
      </Card>
    </div>
  );
}

Object.assign(window, { NursesScreen, BookingsScreen, PlaceholderScreen });
