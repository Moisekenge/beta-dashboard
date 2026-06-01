/* Active bookings map — split: live Mapbox map (pins) left, filterable booking list right. */

const ACTIVE_STATUSES = ['PRE_AUTHORIZED', 'EN_ROUTE', 'IN_PROGRESS'];
// Mapbox publishable token. Get a free one at https://account.mapbox.com/access-tokens/
// and (recommended) restrict it by URL. Replace the placeholder below to enable the maps.
const MAPBOX_TOKEN = 'pk.REPLACE_WITH_YOUR_MAPBOX_TOKEN';

// Real Montreal coordinates [lng, lat] matching each address.
const GEO = {
  b1: [-73.546, 45.553], b2: [-73.588, 45.488], b3: [-73.567, 45.458], b4: [-73.573, 45.462],
  b5: [-73.568, 45.519], b6: [-73.579, 45.524], b7: [-73.465, 45.461], b8: [-73.570, 45.460],
  n6: [-73.582, 45.522], n7: [-73.566, 45.459], n9: [-73.598, 45.487],
};

function bookingMarkerEl(b, active, onSelect) {
  const c = STATUS_COLOR[b.status];
  const live = b.status !== 'COMPLETED' && b.status !== 'CANCELLED';
  const size = active ? 36 : 28;
  const el = document.createElement('div');
  el.style.cssText = 'cursor:pointer;will-change:transform;';
  el.innerHTML =
    '<div style="position:relative;display:grid;place-items:center;">' +
    (live ? '<span style="position:absolute;width:28px;height:28px;border-radius:9999px;background:' + c.dot + ';opacity:.28;animation:mpulse 1.8s ease-out infinite;"></span>' : '') +
    '<span style="position:relative;display:grid;place-items:center;width:' + size + 'px;height:' + size + 'px;border-radius:9999px;background:' + c.dot + ';border:2.5px solid #fff;box-shadow:' + (active ? '0 4px 14px rgba(11,30,63,.4)' : '0 2px 7px rgba(11,30,63,.28)') + ';transition:all .15s;">' +
    '<svg width="' + (active ? 18 : 15) + '" height="' + (active ? 18 : 15) + '" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">' + ICON_PATHS.mapPin + '</svg>' +
    '</span></div>';
  el.addEventListener('click', (e) => { e.stopPropagation(); onSelect(b.id); });
  return el;
}

function nurseMarkerEl(n) {
  const el = document.createElement('div');
  el.title = n.firstName + ' ' + n.lastName;
  el.style.cssText = 'cursor:pointer;';
  const _av = (window.__assetMap && window.__assetMap[n.avatar]) || n.avatar;
  el.innerHTML = '<span style="display:block;width:32px;height:32px;border-radius:9999px;overflow:hidden;border:2px solid #fff;outline:2px solid #2B4C7E;box-shadow:0 2px 8px rgba(11,30,63,.28);background:#fff;"><img src="' + _av + '" style="width:100%;height:100%;object-fit:cover;"/></span>';
  return el;
}

function popupHTML(b, lang) {
  const c = STATUS_COLOR[b.status];
  const label = (STATUS_LABEL[lang] || STATUS_LABEL.fr)[b.status];
  const stuckTxt = lang === 'fr' ? 'Bloque' : 'Stuck';
  const unassigned = lang === 'fr' ? 'Non assigne' : 'Unassigned';
  return '<div style="font-family:Inter,sans-serif;width:206px;">' +
    '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
    '<span style="display:inline-flex;align-items:center;gap:5px;background:' + c.bg + ';color:' + c.text + ';border-radius:9999px;padding:2px 8px;font-size:11px;font-weight:500;"><span style="width:6px;height:6px;border-radius:9999px;background:' + c.dot + ';"></span>' + label + '</span>' +
    (b.stuck ? '<span style="background:#FFF3E0;color:#B25E00;border-radius:9999px;padding:2px 7px;font-size:10px;font-weight:500;">' + stuckTxt + '</span>' : '') +
    '</div>' +
    '<p style="margin:8px 0 0;font-size:13px;font-weight:600;color:#18181b;">' + b.patient + '</p>' +
    '<p style="margin:1px 0 0;font-size:11px;color:#a1a1aa;">' + b.addr + '</p>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid #f4f4f5;margin-top:8px;padding-top:8px;font-size:12px;">' +
    '<span style="color:#71717a;">' + (b.nurse || unassigned) + '</span><span style="font-weight:600;color:#27272a;">' + b.total + ' $</span></div></div>';
}

function MapCanvas({ bookings, nurses, selected, onSelect, lang }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const popupRef = useRef(null);
  const bMarkers = useRef([]);
  const nMarkers = useRef([]);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  // init map (poll for mapboxgl in case the CDN is still loading)
  useEffect(() => {
    let cancelled = false;
    let tries = 0;
    function init() {
      if (cancelled) return;
      if (!window.mapboxgl) {
        if (tries++ > 40) { setFailed(true); return; }
        return void setTimeout(init, 150);
      }
      mapboxgl.accessToken = MAPBOX_TOKEN;
      const map = new mapboxgl.Map({
        container: containerRef.current,
        style: 'mapbox://styles/mapbox/light-v11',
        center: [-73.572, 45.5], zoom: 11, attributionControl: false, preserveDrawingBuffer: true, cooperativeGestures: false,
      });
      mapRef.current = map;
      map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-right');
      map.on('load', () => {
        if (cancelled) return;
        map.addSource('route', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
        map.addLayer({ id: 'route', type: 'line', source: 'route', layout: { 'line-cap': 'round' }, paint: { 'line-color': '#2176D2', 'line-width': 2.5, 'line-dasharray': [1.5, 1.8], 'line-opacity': 0.85 } });
        setReady(true);
        // guard against a 0-size init while the grid track was still resolving
        setTimeout(() => { try { map.resize(); } catch (e) {} }, 120);
        setTimeout(() => { try { map.resize(); } catch (e) {} }, 600);
      });
      map.on('error', (e) => { if ((e.error && /access token|401|403/i.test(String(e.error.message || e.error))) ) setFailed(true); });
    }
    init();
    return () => { cancelled = true; if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; } };
  }, []);

  // nurse markers (static)
  useEffect(() => {
    if (!ready) return;
    nMarkers.current.forEach((m) => m.remove());
    nMarkers.current = nurses.filter((n) => GEO[n.id]).map((n) =>
      new mapboxgl.Marker({ element: nurseMarkerEl(n) }).setLngLat(GEO[n.id]).addTo(mapRef.current));
  }, [ready, nurses]);

  // booking markers + route + popup + recenter on selection
  useEffect(() => {
    if (!ready) return;
    const map = mapRef.current;
    bMarkers.current.forEach((m) => m.remove());
    bMarkers.current = bookings.filter((b) => GEO[b.id]).map((b) =>
      new mapboxgl.Marker({ element: bookingMarkerEl(b, b.id === selected, onSelect), anchor: 'center' }).setLngLat(GEO[b.id]).addTo(map));

    const sel = bookings.find((b) => b.id === selected);
    if (popupRef.current) { popupRef.current.remove(); popupRef.current = null; }
    if (map.getSource('route')) {
      let feats = [];
      if (sel && sel.nurseId && GEO[sel.nurseId] && GEO[sel.id]) {
        feats = [{ type: 'Feature', geometry: { type: 'LineString', coordinates: [GEO[sel.nurseId], GEO[sel.id]] } }];
      }
      map.getSource('route').setData({ type: 'FeatureCollection', features: feats });
    }
    if (sel && GEO[sel.id]) {
      popupRef.current = new mapboxgl.Popup({ offset: 22, closeButton: false, closeOnClick: false, anchor: 'bottom' })
        .setLngLat(GEO[sel.id]).setHTML(popupHTML(sel, lang)).addTo(map);
      map.easeTo({ center: GEO[sel.id], duration: 650, padding: { bottom: 80 } });
    }
  }, [ready, selected, bookings, lang]);

  return (
    <div className="mb-canvas relative h-full w-full overflow-hidden rounded-xl border border-zinc-200" style={{ background: '#eef1f5' }}>
      <div ref={containerRef} className="h-full w-full" />
      {failed && (
        <div className="absolute inset-0 grid place-items-center bg-[#eef1f5] p-6 text-center">
          <div>
            <Icon name="map" className="mx-auto h-8 w-8 text-zinc-300" />
            <p className="mt-2 text-sm font-medium text-zinc-500">{lang === 'fr' ? 'Carte indisponible' : 'Map unavailable'}</p>
            <p className="text-xs text-zinc-400">{lang === 'fr' ? 'Verifiez le jeton Mapbox / la connexion.' : 'Check the Mapbox token / connection.'}</p>
          </div>
        </div>
      )}
      {/* legend */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-10 flex flex-col gap-1.5 rounded-lg border border-zinc-200 bg-white/92 p-2.5 text-[11px] shadow-soft backdrop-blur-sm">
        <span className="flex items-center gap-2"><span className="h-3.5 w-3.5 overflow-hidden rounded-full border border-white" style={{ outline: '1.5px solid #2B4C7E' }}><img src={(window.__assetMap && window.__assetMap['assets/nurse-avatar-1.svg']) || 'assets/nurse-avatar-1.svg'} className="h-full w-full" /></span><span className="text-zinc-600">{lang === 'fr' ? 'Infirmiere en ligne' : 'Online nurse'}</span></span>
        <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: '#2B4C7E' }} /><span className="text-zinc-600">{lang === 'fr' ? 'Reservation active' : 'Active booking'}</span></span>
      </div>
    </div>
  );
}

function LiveMapView({ lang, setRoute }) {
  const [filter, setFilter] = useState('ALL');
  const [selected, setSelected] = useState('b1');
  const nurses = NURSES.filter((n) => n.online);
  const all = BOOKINGS.filter((b) => ACTIVE_STATUSES.includes(b.status) || b.stuck);
  const rows = filter === 'ALL' ? all : filter === 'STUCK' ? all.filter((b) => b.stuck) : all.filter((b) => b.status === filter);

  const filters = [
    { value: 'ALL', fr: 'Toutes', en: 'All', n: all.length },
    { value: 'STUCK', fr: 'Bloquees', en: 'Stuck', n: all.filter((b) => b.stuck).length },
    { value: 'PRE_AUTHORIZED', fr: 'Pre-aut.', en: 'Pre-auth', n: all.filter((b) => b.status === 'PRE_AUTHORIZED').length },
    { value: 'EN_ROUTE', fr: 'En route', en: 'En route', n: all.filter((b) => b.status === 'EN_ROUTE').length },
    { value: 'IN_PROGRESS', fr: 'En cours', en: 'In progress', n: all.filter((b) => b.status === 'IN_PROGRESS').length },
  ];

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] text-zinc-500">{lang === 'fr' ? 'Suivez les infirmieres et les reservations en temps reel. Reperez les courses bloquees.' : 'Track nurses and bookings in real time. Spot stuck visits.'}</p>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full bg-brand-mintSurface px-2.5 py-1 text-[12px] font-medium text-[#1F7A4D] sm:inline-flex"><span className="h-1.5 w-1.5 rounded-full bg-brand-mint" style={{ animation: 'mpulse 1.8s infinite' }} />{nurses.length} {lang === 'fr' ? 'en ligne' : 'online'}</span>
          <Button variant="outline" icon="rotateCw">{lang === 'fr' ? 'Actualiser' : 'Refresh'}</Button>
        </div>
      </div>

      <div className="bm-split" style={{ height: 'calc(100vh - 252px)', minHeight: 460 }}>
        <MapCanvas bookings={all} nurses={nurses} selected={selected} onSelect={setSelected} lang={lang} />

        <Card className="flex flex-col overflow-hidden p-0">
          <div className="border-b border-zinc-100 p-3">
            <div className="flex flex-wrap gap-1.5">
              {filters.map((f) => (
                <button key={f.value} onClick={() => setFilter(f.value)}
                  className={cx('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors', filter === f.value ? 'bg-brand-navy text-white' : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200')}>
                  {f[lang]}<span className={cx('rounded-full px-1 text-[10px]', filter === f.value ? 'bg-white/20' : 'bg-white')}>{f.n}</span>
                </button>
              ))}
            </div>
          </div>
          <ul className="flex-1 overflow-y-auto p-2">
            {rows.map((b) => {
              const active = b.id === selected;
              const nurse = b.nurseId ? NURSES.find((n) => n.id === b.nurseId) : null;
              return (
                <li key={b.id}>
                  <button onClick={() => setSelected(b.id)}
                    className={cx('relative w-full rounded-lg border px-3 py-2.5 text-left transition-colors mb-1.5', active ? 'border-brand-navy bg-brand-skyTint' : 'border-transparent hover:bg-zinc-50')}>
                    <div className="flex items-center justify-between gap-2">
                      <StatusBadge status={b.status} lang={lang} />
                      {b.stuck && <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3E0] px-1.5 py-0.5 text-[10px] font-medium text-[#B25E00]"><Icon name="clock" className="h-3 w-3" />{lang === 'fr' ? 'Bloque' : 'Stuck'}</span>}
                      {b.risk === 'high' && <span className="rounded-full bg-[#FCE4E8] px-1.5 py-0.5 text-[10px] font-medium text-[#B0102E]">{lang === 'fr' ? 'Risque' : 'Risk'}</span>}
                    </div>
                    <p className="mt-1.5 text-[13px] font-semibold text-zinc-900">{b.patient}</p>
                    <p className="flex items-center gap-1 text-[11px] text-zinc-400"><Icon name="mapPin" className="h-3 w-3" />{b.addr}</p>
                    <div className="mt-1.5 flex items-center justify-between text-[12px]">
                      <span className="flex items-center gap-1.5 text-zinc-500">
                        {nurse ? <><Avatar src={nurse.avatar} name={nurse.firstName} size={18} />{nurse.firstName} {nurse.lastName}</> : <span className="text-zinc-400">{lang === 'fr' ? 'Non assigne' : 'Unassigned'}</span>}
                      </span>
                      <span className="font-medium tabular-nums text-zinc-700">{b.total} $</span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </>
  );
}

window.LiveMapView = LiveMapView;
