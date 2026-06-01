/* Redesigned sidebar — 5 collapsible sections, navy brand anchor.
   Verification queue + Live map are pinned top-level items (highest-frequency / highest-value).
   A curated set of roadmap features appear as disabled "Soon" stubs so ops staff discover the roadmap. */

const NAV = [
  { id: 'worklist', icon: 'inbox', fr: 'A traiter', en: 'Action needed', standalone: true, badge: 7, top: true },
  {
    id: 'overview', icon: 'layoutDashboard', fr: "Vue d'ensemble", en: 'Overview',
    items: [
      { id: 'home', icon: 'layoutDashboard', fr: 'Tableau de bord', en: 'Dashboard' },
      { id: 'analytics', icon: 'trendingUp', fr: 'Analytique de croissance', en: 'Growth analytics' },
      { id: 'campaigns', icon: 'megaphone', fr: 'Analytique des campagnes', en: 'Campaign analytics' },
    ],
  },
  { id: 'maps', icon: 'map', fr: 'Cartes', en: 'Maps', standalone: true, badge: 4 },
  {
    id: 'people', icon: 'users', fr: 'Personnes', en: 'People',
    items: [
      { id: 'verification', icon: 'fileCheck', fr: 'File de verification', en: 'Verification queue', badge: 5 },
      { id: 'nurses', icon: 'stethoscope', fr: 'Infirmieres', en: 'Nurses' },
      { id: 'patients', icon: 'users', fr: 'Patients', en: 'Patients' },
      { id: 'admins', icon: 'userCog', fr: 'Admins', en: 'Admins' },
      { id: 'b2b', icon: 'building', fr: 'Clients B2B', en: 'B2B clients' },
      { id: 'caregivers', icon: 'heartPulse', fr: 'Proches aidants', en: 'Family caregivers' },
    ],
  },
  {
    id: 'operations', icon: 'briefcase', fr: 'Operations', en: 'Operations',
    items: [
      { id: 'bookings', icon: 'calendarCheck', fr: 'Reservations', en: 'Bookings' },
      { id: 'services', icon: 'sparkles', fr: 'Services et expertises', en: 'Services & expertises' },
      { id: 'calendar', icon: 'calendarDays', fr: 'Calendrier', en: 'Calendar' },
      { id: 'reviews', icon: 'star', fr: 'Avis', en: 'Reviews' },
      { id: 'support', icon: 'lifeBuoy', fr: 'Billets de support', en: 'Support tickets' },
      { id: 'incidents', icon: 'siren', fr: 'Incidents', en: 'Incidents' },
      { id: 'careplans', icon: 'clipboardList', fr: 'Plans de soins', en: 'Care plans' },
      { id: 'recurring', icon: 'repeat', fr: 'Reservations recurrentes', en: 'Recurring bookings' },
    ],
  },
  {
    id: 'finance', icon: 'wallet', fr: 'Finance', en: 'Finance',
    items: [
      { id: 'wallet', icon: 'wallet', fr: 'Portefeuille', en: 'Wallet' },
      { id: 'payouts', icon: 'banknote', fr: 'Versements', en: 'Payouts' },
      { id: 'invoices', icon: 'receipt', fr: 'Factures', en: 'Invoices' },
      { id: 'refunds', icon: 'undo2', fr: 'Remboursements', en: 'Refunds' },
      { id: 'promotions', icon: 'tag', fr: 'Promotions', en: 'Promotions' },
      { id: 'reports', icon: 'fileBarChart', fr: 'Rapports', en: 'Reports' },
      { id: 'insurance', icon: 'shieldCheck', fr: "Reclamations d'assurance", en: 'Insurance claims' },
    ],
  },
  {
    id: 'governance', icon: 'shieldCheck', fr: 'Gouvernance', en: 'Governance',
    items: [
      { id: 'audit', icon: 'scrollText', fr: "Journal d'audit", en: 'Audit log' },
      { id: 'oiiq', icon: 'shieldCheck', fr: 'Expiration OIIQ', en: 'OIIQ expiry', badge: 1 },
      { id: 'consents', icon: 'clipboardList', fr: 'Consentements (Loi 25)', en: 'Consents (Law 25)' },
      { id: 'datareq', icon: 'fileWarning', fr: 'Demandes de donnees', en: 'Data requests' },
      { id: 'templates', icon: 'bell', fr: 'Modeles de notification', en: 'Notification templates' },
      { id: 'apikeys', icon: 'key', fr: 'Cles API', en: 'API keys' },
      { id: 'settings', icon: 'settings', fr: 'Parametres', en: 'Settings' },
      { id: 'integrations', icon: 'plug', fr: 'Integrations EMR', en: 'EMR integrations' },
    ],
  },
  { id: 'spec', icon: 'fileText', fr: 'Specification', en: 'Spec & handoff', standalone: true },
];

function Sidebar({ route, setRoute, lang, activeStyle, collapsed, open, setMobileOpen }) {
  const [sections, setSections] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mobi.redesign.sections') || 'null') || { overview: true, people: true, operations: true, finance: false, governance: false }; }
    catch { return { overview: true, people: true, operations: true, finance: false, governance: false }; }
  });
  // auto-open section containing the active route
  useEffect(() => {
    for (const sec of NAV) {
      if (sec.items && sec.items.some((it) => it.id === route)) {
        setSections((s) => (s[sec.id] ? s : { ...s, [sec.id]: true }));
      }
    }
  }, [route]);
  const toggle = (id) => setSections((s) => {
    const next = { ...s, [id]: !s[id] };
    try { localStorage.setItem('mobi.redesign.sections', JSON.stringify(next)); } catch {}
    return next;
  });

  const itemClass = (active) => {
    if (!active) return 'text-blue-100/80 hover:bg-white/8 hover:text-white';
    if (activeStyle === 'solid') return 'bg-brand-mint text-white font-semibold';
    if (activeStyle === 'glow') return 'bg-white/10 text-white font-semibold';
    return 'bg-white/8 text-white font-semibold'; // stripe (default) handled w/ pseudo via border
  };

  return (
    <aside
      className={cx('relative z-30 flex h-full shrink-0 flex-col text-blue-100 transition-all duration-200',
        'md:flex', open ? 'flex' : 'hidden')}
      style={{ width: 264, background: 'linear-gradient(178deg, #0b1e3f 0%, #143055 55%, #1d3f6b 100%)' }}
    >
      {/* Brand */}
      <button onClick={() => setRoute('home')} className="flex h-16 items-center gap-2.5 border-b border-white/8 px-5 text-left">
        <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-white">
          <img src={(window.__assetMap && window.__assetMap['assets/logo-mark.svg']) || 'assets/logo-mark.svg'} alt="" className="h-6 w-6" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[15px] font-bold tracking-tight text-white">MobiSoins</span>
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-brand-sky">{STRINGS[lang].adminSuffix}</span>
        </span>
      </button>

      <nav className="flex-1 overflow-y-auto px-3 py-3" style={{ scrollbarWidth: 'thin' }}>
        <ul className="space-y-1.5">
          {NAV.map((sec) => {
            if (sec.standalone) {
              const active = route === sec.id;
              return (
                <li key={sec.id} className="pt-1.5">
                  {!sec.top && <div className="mb-1.5 h-px bg-white/8" />}
                  <button onClick={() => { setRoute(sec.id); setMobileOpen && setMobileOpen(false); }}
                    className={cx('relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[13px] transition-colors', itemClass(active))}>
                    {active && activeStyle === 'stripe' && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-brand-mint" />}
                    {active && activeStyle === 'glow' && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-brand-mint" style={{ boxShadow: '0 0 10px 1px #45B39D' }} />}
                    <Icon name={sec.icon} className="h-[18px] w-[18px]" />
                    <span className="flex-1 text-left font-medium">{sec[lang]}</span>
                    {sec.badge && <span className={cx('grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[10px] font-bold', active ? 'bg-white/25 text-white' : 'bg-brand-mint text-white')}>{sec.badge}</span>}
                  </button>
                </li>
              );
            }
            const isOpen = sections[sec.id] ?? false;
            const hasActive = sec.items.some((it) => it.id === route);
            return (
              <li key={sec.id}>
                <button onClick={() => toggle(sec.id)}
                  className="group flex w-full items-center gap-2.5 rounded-lg px-3 py-2 transition-colors hover:bg-white/5">
                  <Icon name={sec.icon} className={cx('h-[18px] w-[18px] transition-colors', hasActive ? 'text-brand-mint' : 'text-blue-200/70')} />
                  <span className={cx('flex-1 text-left text-[11px] font-semibold uppercase tracking-[0.13em]', hasActive ? 'text-white' : 'text-blue-200/70')}>{sec[lang]}</span>
                  <Icon name="chevronDown" className={cx('h-3.5 w-3.5 text-blue-200/50 transition-transform', !isOpen && '-rotate-90')} />
                </button>
                {isOpen && (
                  <ul className="mb-1 ml-[18px] mt-0.5 space-y-0.5 border-l border-white/8 pl-3">
                    {sec.items.map((it) => {
                      const active = it.id === route;
                      if (it.soon) {
                        return (
                          <li key={it.id}>
                            <div className="group relative flex cursor-default items-center gap-3 rounded-lg px-3 py-[7px] text-[13px] text-blue-200/40">
                              <Icon name={it.icon} className="h-4 w-4" />
                              <span className="flex-1 truncate italic">{it[lang]}</span>
                              <span className="rounded-full bg-white/10 px-1.5 py-px text-[9px] font-semibold uppercase tracking-wide text-blue-200/70">{STRINGS[lang].comingSoon}</span>
                            </div>
                          </li>
                        );
                      }
                      return (
                        <li key={it.id}>
                          <button onClick={() => { setRoute(it.id); setMobileOpen && setMobileOpen(false); }}
                            className={cx('relative flex w-full items-center gap-3 rounded-lg px-3 py-[7px] text-[13px] transition-colors', itemClass(active))}>
                            {active && activeStyle === 'stripe' && <span className="absolute -left-[15px] top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-brand-mint" />}
                            {active && activeStyle === 'glow' && <span className="absolute -left-[15px] top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-brand-mint" style={{ boxShadow: '0 0 10px 1px #45B39D' }} />}
                            <Icon name={it.icon} className="h-4 w-4" />
                            <span className="flex-1 truncate text-left">{it[lang]}</span>
                            {it.badge && (
                              <span className={cx('grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[10px] font-bold',
                                active ? 'bg-white/25 text-white' : 'bg-brand-mint text-white')}>{it.badge}</span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex items-center gap-2.5 border-t border-white/8 px-4 py-3">
        <Avatar src="assets/user-avatar.svg" name="Admin" size={32} />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-[13px] font-medium text-white">Camille Dubois</p>
          <p className="truncate text-[11px] text-blue-200/60">Ops · admin.mobisoins.com</p>
        </div>
        <button className="grid h-7 w-7 place-items-center rounded-md text-blue-200/60 hover:bg-white/8 hover:text-white">
          <Icon name="logout" className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}

window.Sidebar = Sidebar;
window.NAV = NAV;
