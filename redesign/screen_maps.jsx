/* Unified "Cartes" hub — one area, three switchable maps. Each view brings its own sub-controls. */

function MapsScreen({ lang, setRoute, initialView }) {
  const [view, setView] = useState(() => { try { return initialView || localStorage.getItem('mobi.redesign.mapview') || 'live'; } catch { return initialView || 'live'; } });
  useEffect(() => { if (initialView) { setView(initialView); try { localStorage.setItem('mobi.redesign.mapview', initialView); } catch (e) {} } }, [initialView]);
  const set = (v) => { setView(v); try { localStorage.setItem('mobi.redesign.mapview', v); } catch (e) {} };
  const tabs = [
    { value: 'live', icon: 'navigation', fr: 'Carte en direct', en: 'Live map', badge: 4 },
    { value: 'demand', icon: 'map', fr: 'Carte de demande', en: 'Demand heatmap' },
    { value: 'coverage', icon: 'mapPin', fr: 'Zones de couverture', en: 'Coverage zones' },
  ];
  const cur = tabs.find((t) => t.value === view);
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', lang === 'fr' ? 'Cartes' : 'Maps', cur[lang]]} title={lang === 'fr' ? 'Cartes' : 'Maps'} />
      <div className="mb-4 inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-white p-1 shadow-soft">
        {tabs.map((t) => (
          <button key={t.value} onClick={() => set(t.value)}
            className={cx('inline-flex items-center gap-2 rounded-lg px-4 py-2 text-[13px] font-medium transition-colors', view === t.value ? 'bg-brand-navy text-white shadow-soft' : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800')}>
            <Icon name={t.icon} className="h-4 w-4" />{t[lang]}
            {t.badge && <span className={cx('grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] font-bold', view === t.value ? 'bg-white/25 text-white' : 'bg-brand-mint text-white')}>{t.badge}</span>}
          </button>
        ))}
      </div>
      {view === 'live' && <LiveMapView lang={lang} setRoute={setRoute} />}
      {view === 'demand' && <DemandView lang={lang} />}
      {view === 'coverage' && <CoverageView lang={lang} />}
    </div>
  );
}

window.MapsScreen = MapsScreen;
