/* Top bar + Command palette (Cmd/Ctrl-K). */

const NOTIFS = [
  { icon: 'alertTriangle', color: '#FF9A01', route: 'livemap', fr: '2 reservations bloquees', en: '2 stuck bookings', dFr: 'Robert Dubois · Pierre Belanger', dEn: 'Robert Dubois · Pierre Belanger', tFr: 'il y a 5 min', tEn: '5 min ago', unread: true },
  { icon: 'fileCheck', color: '#2B4C7E', route: 'verification', fr: '5 verifications en attente', en: '5 pending verifications', dFr: 'Dont 1 signalee', dEn: '1 flagged', tFr: 'il y a 12 min', tEn: '12 min ago', unread: true },
  { icon: 'shieldCheck', color: '#86BD58', route: 'oiiq', fr: 'Licence OIIQ expire bientot', en: 'OIIQ license expiring', dFr: 'G. Fortin · dans 21 jours', dEn: 'G. Fortin · in 21 days', tFr: 'il y a 1 h', tEn: '1 h ago', unread: true },
  { icon: 'siren', color: '#FF183F', route: 'incidents', fr: 'Nouvel incident critique', en: 'New critical incident', dFr: 'INC-204 · Patient ne repond pas', dEn: 'INC-204 · Patient unresponsive', tFr: 'il y a 2 h', tEn: '2 h ago', unread: false },
  { icon: 'banknote', color: '#45B39D', route: 'payouts', fr: 'Versements hebdo prets', en: 'Weekly payouts ready', dFr: '7 infirmieres · 2 296 $', dEn: '7 nurses · $2,296', tFr: 'Lun 9h00', tEn: 'Mon 9:00', unread: false },
];

function NotificationsMenu({ lang, setRoute, onClose }) {
  const [items, setItems] = useState(NOTIFS);
  const unread = items.filter((i) => i.unread).length;
  return (
    <>
      <div className="fixed inset-0 z-30" onClick={onClose} />
      <div className="menu-in absolute right-0 top-11 z-40 w-[340px] overflow-hidden rounded-xl border border-[#DCE1E9] bg-white shadow-[0_16px_44px_rgba(11,30,63,0.18)]">
        <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
          <div className="flex items-center gap-2"><span className="text-[14px] font-semibold text-zinc-900">Notifications</span>{unread > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand-mint px-1.5 text-[11px] font-bold text-white">{unread}</span>}</div>
          <button onClick={() => setItems((s) => s.map((i) => ({ ...i, unread: false })))} className="text-[12px] font-medium text-brand-navy hover:underline">{lang === 'fr' ? 'Tout marquer lu' : 'Mark all read'}</button>
        </div>
        <ul className="max-h-[360px] overflow-y-auto p-1.5">
          {items.map((it, i) => (
            <li key={i}>
              <button onClick={() => { setRoute(it.route); onClose(); }} className="flex w-full items-start gap-3 rounded-lg px-2.5 py-2.5 text-left transition-colors hover:bg-zinc-50">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full" style={{ background: it.color + '1f', color: it.color }}><Icon name={it.icon} className="h-4 w-4" strokeWidth={2} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium leading-snug text-zinc-800">{it[lang]}</p>
                  <p className="truncate text-[11.5px] text-zinc-400">{lang === 'fr' ? it.dFr : it.dEn}</p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">{lang === 'fr' ? it.tFr : it.tEn}</p>
                </div>
                {it.unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-mint" />}
              </button>
            </li>
          ))}
        </ul>
        <button onClick={() => { setRoute('incidents'); onClose(); }} className="block w-full border-t border-zinc-100 py-2.5 text-center text-[12px] font-medium text-brand-navy hover:bg-zinc-50">{lang === 'fr' ? 'Voir le centre d\'alertes' : 'View alert center'}</button>
      </div>
    </>
  );
}

function TopBar({ lang, setLang, onOpenPalette, onMenu, setRoute }) {
  const [notifOpen, setNotifOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-[#DCE1E9] bg-white/85 px-4 backdrop-blur-md md:px-6">
      <button onClick={onMenu} className="grid h-9 w-9 place-items-center rounded-md text-zinc-500 hover:bg-zinc-100 md:hidden">
        <Icon name="panelLeft" className="h-5 w-5" />
      </button>
      <button onClick={onOpenPalette}
        className="group flex h-9 w-full max-w-sm items-center gap-2.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-left text-sm text-zinc-400 transition-colors hover:border-zinc-300 hover:bg-white">
        <Icon name="search" className="h-4 w-4" />
        <span className="flex-1">{STRINGS[lang].search}</span>
        <kbd className="hidden items-center gap-0.5 rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-[11px] font-medium text-zinc-400 sm:inline-flex">
          <span className="text-[13px]">⌘</span>K
        </kbd>
      </button>
      <div className="ml-auto flex items-center gap-1.5">
        <div className="mr-1 hidden items-center gap-2 rounded-full border border-[#DCE1E9] bg-white py-1 pl-2 pr-3 lg:flex" title={lang === 'fr' ? 'Responsable de garde' : 'On-call lead'}>
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-brand-mint opacity-60" style={{ animation: 'mpulse 1.8s infinite' }} /><span className="relative inline-flex h-2 w-2 rounded-full bg-brand-mint" /></span>
          <span className="text-[12px] text-zinc-500">{lang === 'fr' ? 'De garde' : 'On-call'}</span>
          <span className="text-[12px] font-semibold text-zinc-800">Camille D.</span>
          <span className="text-[11px] text-zinc-400">· {lang === 'fr' ? 'fin 18h' : 'till 6pm'}</span>
        </div>
        <PillToggle size="sm" value={lang} onChange={setLang}
          options={[{ value: 'fr', label: 'FR' }, { value: 'en', label: 'EN' }]} />
        <div className="relative">
          <button onClick={() => setNotifOpen((o) => !o)} className={cx('relative grid h-9 w-9 place-items-center rounded-md transition-colors', notifOpen ? 'bg-zinc-100 text-zinc-700' : 'text-zinc-500 hover:bg-zinc-100')}>
            <Icon name="bell" className="h-[18px] w-[18px]" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#FF183F] ring-2 ring-white" />
          </button>
          {notifOpen && <NotificationsMenu lang={lang} setRoute={setRoute} onClose={() => setNotifOpen(false)} />}
        </div>
        <button onClick={() => window.toast && toast({ type: 'info', title: lang === 'fr' ? 'Messagerie' : 'Messages', desc: lang === 'fr' ? 'Aucun nouveau message' : 'No new messages' })} className="grid h-9 w-9 place-items-center rounded-md text-zinc-500 hover:bg-zinc-100">
          <Icon name="messageSquare" className="h-[18px] w-[18px]" />
        </button>
        <div className="ml-1 hidden items-center gap-2 rounded-full border border-zinc-200 bg-white py-1 pl-1 pr-3 sm:flex">
          <Avatar src="assets/user-avatar.svg" name="Camille Dubois" size={26} />
          <span className="text-[13px] font-medium text-zinc-700">Camille</span>
        </div>
      </div>
    </header>
  );
}

const PALETTE_GROUPS = [
  { fr: 'Actions', en: 'Actions', items: [
    { action: 'toggleLang', icon: 'languages', fr: 'Basculer FR / EN', en: 'Toggle FR / EN' },
    { route: 'payouts', icon: 'banknote', fr: 'Lancer les versements', en: 'Run payouts' },
    { action: 'markRead', icon: 'bell', fr: 'Marquer les alertes lues', en: 'Mark alerts read' },
    { route: 'worklist', icon: 'inbox', fr: 'Ouvrir « A traiter »', en: 'Open Action needed' },
  ]},
  { fr: 'Actions rapides', en: 'Quick actions', items: [
    { route: 'verification', icon: 'fileCheck', fr: 'Ouvrir la file de verification', en: 'Open verification queue' },
    { route: 'livemap', icon: 'navigation', fr: 'Voir la carte en direct', en: 'View live map' },
    { route: 'payouts', icon: 'banknote', fr: 'Traiter les versements', en: 'Process payouts' },
  ]},
  { fr: 'Aller a', en: 'Go to', items: [
    { route: 'home', icon: 'layoutDashboard', fr: 'Tableau de bord', en: 'Dashboard' },
    { route: 'nurses', icon: 'stethoscope', fr: 'Infirmieres', en: 'Nurses' },
    { route: 'patients', icon: 'users', fr: 'Patients', en: 'Patients' },
    { route: 'bookings', icon: 'calendarCheck', fr: 'Reservations', en: 'Bookings' },
    { route: 'reviews', icon: 'star', fr: 'Avis', en: 'Reviews' },
    { route: 'audit', icon: 'scrollText', fr: "Journal d'audit", en: 'Audit log' },
    { route: 'spec', icon: 'fileText', fr: 'Specification & remise', en: 'Spec & handoff' },
  ]},
];

function CommandPalette({ open, onClose, lang, setRoute, setLang }) {
  const [q, setQ] = useState('');
  const inputRef = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => { if (open) { setQ(''); setActive(0); setTimeout(() => inputRef.current && inputRef.current.focus(), 30); } }, [open]);

  const run = (sel) => {
    if (!sel) return;
    if (sel.action === 'toggleLang') { setLang(lang === 'fr' ? 'en' : 'fr'); }
    else if (sel.action === 'markRead') { if (window.toast) toast({ type: 'success', title: lang === 'fr' ? 'Alertes marquees lues' : 'Alerts marked read' }); }
    else if (sel.route) { setRoute(sel.route); }
    onClose();
  };

  const flat = useMemo(() => {
    const out = [];
    PALETTE_GROUPS.forEach((g) => g.items.forEach((it) => {
      if (!q.trim() || (it[lang] + (it.route || it.action || '')).toLowerCase().includes(q.toLowerCase())) out.push({ ...g, ...it, group: g[lang] });
    }));
    return out;
  }, [q, lang]);

  useEffect(() => {
    if (!open) return;
    const h = (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, flat.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
      else if (e.key === 'Enter') { e.preventDefault(); run(flat[active]); }
      else if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, flat, active]);

  if (!open) return null;
  let lastGroup = null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]" onClick={onClose}>
      <div className="absolute inset-0 bg-[#0b1e3f]/30 backdrop-blur-[2px]" />
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: '0 24px 64px rgba(13,13,18,0.18)' }}>
        <div className="flex items-center gap-3 border-b border-zinc-100 px-4">
          <Icon name="search" className="h-4 w-4 text-zinc-400" />
          <input ref={inputRef} value={q} onChange={(e) => { setQ(e.target.value); setActive(0); }}
            placeholder={lang === 'fr' ? 'Rechercher une page ou une action…' : 'Search a page or action…'}
            className="h-12 flex-1 bg-transparent text-sm text-zinc-800 outline-none placeholder:text-zinc-400" />
          <kbd className="rounded border border-zinc-200 px-1.5 py-0.5 text-[11px] text-zinc-400">esc</kbd>
        </div>
        <div className="max-h-[52vh] overflow-y-auto p-2">
          {flat.length === 0 && <p className="px-3 py-8 text-center text-sm text-zinc-400">{lang === 'fr' ? 'Aucun resultat' : 'No results'}</p>}
          {flat.map((it, i) => {
            const showGroup = it.group !== lastGroup; lastGroup = it.group;
            return (
              <React.Fragment key={(it.route || it.action) + i}>
                {showGroup && <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-400">{it.group}</p>}
                <button onMouseEnter={() => setActive(i)} onClick={() => run(it)}
                  className={cx('flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors', i === active ? 'bg-brand-skyTint text-zinc-900' : 'text-zinc-600')}>
                  <span className={cx('grid h-7 w-7 place-items-center rounded-md', i === active ? 'bg-white text-brand-navy' : 'bg-zinc-100 text-zinc-500')}>
                    <Icon name={it.icon} className="h-4 w-4" />
                  </span>
                  <span className="flex-1">{it[lang]}</span>
                  {i === active && <Icon name="arrowRight" className="h-4 w-4 text-zinc-400" />}
                </button>
              </React.Fragment>
            );
          })}
        </div>
        <div className="flex items-center gap-4 border-t border-zinc-100 bg-zinc-50 px-4 py-2 text-[11px] text-zinc-400">
          <span className="flex items-center gap-1"><kbd className="rounded border border-zinc-200 bg-white px-1">↑</kbd><kbd className="rounded border border-zinc-200 bg-white px-1">↓</kbd> {lang === 'fr' ? 'naviguer' : 'navigate'}</span>
          <span className="flex items-center gap-1"><kbd className="rounded border border-zinc-200 bg-white px-1">↵</kbd> {lang === 'fr' ? 'ouvrir' : 'open'}</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { TopBar, CommandPalette });
