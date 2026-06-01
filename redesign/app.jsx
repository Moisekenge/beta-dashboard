/* App shell — routing, language, tweaks, command palette. */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "activeStyle": "stripe",
  "density": "comfortable",
  "lang": "fr"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const lang = t.lang;
  const setLang = (v) => setTweak('lang', v);

  const [route, setRouteRaw] = useState(() => {
    const h = (location.hash || '').replace('#', '');
    return h || localStorage.getItem('mobi.redesign.route') || 'home';
  });
  const [nurseId, setNurseId] = useState('n6');
  const [patientId, setPatientId] = useState('p1');
  const setRoute = useCallback((r) => {
    setRouteRaw(r);
    try { localStorage.setItem('mobi.redesign.route', r); location.hash = r; } catch {}
    document.querySelector('#scrollmain') && (document.querySelector('#scrollmain').scrollTop = 0);
  }, []);
  const openNurse = useCallback((id) => { setNurseId(id); setRoute('nursedetail'); }, [setRoute]);
  const openPatient = useCallback((id) => { setPatientId(id); setRoute('patientdetail'); }, [setRoute]);

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Cmd/Ctrl-K
  useEffect(() => {
    const h = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPaletteOpen((o) => !o); }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  const dense = t.density === 'compact';

  const renderScreen = () => {
    switch (route) {
      case 'home': return <OverviewScreen lang={lang} setRoute={setRoute} />;
      case 'worklist': return <WorklistScreen lang={lang} setRoute={setRoute} />;
      case 'verification': return <VerificationScreen lang={lang} />;
      case 'nurses': return <NursesScreen lang={lang} setRoute={setRoute} openNurse={openNurse} />;
      case 'nursedetail': return <NurseDetailScreen lang={lang} setRoute={setRoute} nurseId={nurseId} />;
      case 'bookings': return <BookingsScreen lang={lang} />;
      // Maps hub (live / demand / coverage)
      case 'maps': return <MapsScreen lang={lang} setRoute={setRoute} />;
      case 'livemap': return <MapsScreen lang={lang} setRoute={setRoute} initialView="live" />;
      case 'coverage': return <MapsScreen lang={lang} setRoute={setRoute} initialView="coverage" />;
      case 'demandmap': return <MapsScreen lang={lang} setRoute={setRoute} initialView="demand" />;
      case 'spec': return <SpecScreen lang={lang} />;
      // People
      case 'patients': return <PatientsScreen lang={lang} openPatient={openPatient} />;
      case 'patientdetail': return <PatientDetailScreen lang={lang} setRoute={setRoute} patientId={patientId} />;
      case 'admins': return <AdminsScreen lang={lang} />;
      case 'analytics': return <AnalyticsScreen lang={lang} />;
      case 'caregivers': return <CaregiversScreen lang={lang} />;
      case 'b2b': return <B2BScreen lang={lang} />;
      // Operations
      case 'services': return <ServicesScreen lang={lang} />;
      case 'calendar': return <CalendarScreen lang={lang} />;
      case 'reviews': return <ReviewsScreen lang={lang} />;
      case 'support': return <SupportScreen lang={lang} />;
      case 'incidents': return <IncidentsScreen lang={lang} />;
      case 'careplans': return <CarePlansScreen lang={lang} />;
      case 'recurring': return <RecurringScreen lang={lang} />;
      // Finance
      case 'wallet': return <WalletScreen lang={lang} />;
      case 'payouts': return <PayoutsScreen lang={lang} />;
      case 'invoices': return <InvoicesScreen lang={lang} />;
      case 'refunds': return <RefundsScreen lang={lang} />;
      case 'promotions': return <PromotionsScreen lang={lang} />;
      case 'reports': return <ReportsScreen lang={lang} />;
      case 'insurance': return <InsuranceScreen lang={lang} />;
      // Governance + Overview extras
      case 'audit': return <AuditScreen lang={lang} />;
      case 'oiiq': return <OiiqScreen lang={lang} />;
      case 'consents': return <ConsentsScreen lang={lang} />;
      case 'datareq': return <DataRequestsScreen lang={lang} />;
      case 'templates': return <TemplatesScreen lang={lang} />;
      case 'apikeys': return <ApiKeysScreen lang={lang} />;
      case 'settings': return <SettingsScreen lang={lang} />;
      case 'integrations': return <IntegrationsScreen lang={lang} />;
      case 'campaigns': return <CampaignsScreen lang={lang} />;
      default: return <PlaceholderScreen route={route} lang={lang} setRoute={setRoute} />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-canvas text-ink" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* mobile overlay */}
      {mobileOpen && <div className="fixed inset-0 z-20 bg-black/40 md:hidden" onClick={() => setMobileOpen(false)} />}
      <div className={cx('fixed inset-y-0 left-0 z-30 md:relative md:z-auto', mobileOpen ? 'block' : 'hidden md:block')}>
        <Sidebar route={route} setRoute={setRoute} lang={lang} activeStyle={t.activeStyle} open={true} setMobileOpen={setMobileOpen} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar lang={lang} setLang={setLang} onOpenPalette={() => setPaletteOpen(true)} onMenu={() => setMobileOpen(true)} setRoute={setRoute} />
        <main id="scrollmain" className={cx('app-canvas relative flex-1 overflow-y-auto', dense ? 'px-4 py-4 md:px-6' : 'px-5 py-6 md:px-8')}>
          <div key={route} className="nav-progress" />
          <div key={'f' + route} className="route-fade mx-auto max-w-[1320px]">{renderScreen()}</div>
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} lang={lang} setRoute={setRoute} setLang={setLang} />
      <ToastHost />

      <TweaksPanel title="Tweaks">
        <TweakSection label={lang === 'fr' ? 'Barre laterale' : 'Sidebar'} />
        <TweakRadio label={lang === 'fr' ? 'Etat actif' : 'Active state'} value={t.activeStyle}
          options={[{ value: 'stripe', label: lang === 'fr' ? 'Bande' : 'Stripe' }, { value: 'glow', label: lang === 'fr' ? 'Lueur' : 'Glow' }, { value: 'solid', label: lang === 'fr' ? 'Plein' : 'Solid' }]}
          onChange={(v) => setTweak('activeStyle', v)} />
        <TweakSection label={lang === 'fr' ? 'Mise en page' : 'Layout'} />
        <TweakRadio label={lang === 'fr' ? 'Densite' : 'Density'} value={t.density}
          options={[{ value: 'comfortable', label: lang === 'fr' ? 'Confort' : 'Comfortable' }, { value: 'compact', label: 'Compact' }]}
          onChange={(v) => setTweak('density', v)} />
        <TweakRadio label={lang === 'fr' ? 'Langue' : 'Language'} value={t.lang}
          options={[{ value: 'fr', label: 'FR' }, { value: 'en', label: 'EN' }]}
          onChange={(v) => setTweak('lang', v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
