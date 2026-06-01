/* Overview — dashboard home: KPIs w/ sparklines, stuck-booking triage, activity heatmap,
   verification mini-queue, latest bookings, announcements. */

function StuckBanner({ lang, setRoute }) {
  return (
    <Card className="mb-5 border-[#f3d9c4] bg-gradient-to-r from-[#fdf3ea] to-white p-0">
      <div className="flex flex-wrap items-center gap-4 p-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FFF3E0] text-[#B25E00]">
          <Icon name="alertTriangle" className="h-5 w-5" strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-zinc-900">{lang === 'fr' ? '2 reservations bloquees demandent votre attention' : '2 stuck bookings need attention'}</p>
          <p className="mt-0.5 text-[13px] text-zinc-500">
            {lang === 'fr' ? 'Robert Dubois — EN_ROUTE 38 min · Pierre Belanger — PRE_AUTHORIZED 18 min, non assigne' : 'Robert Dubois — EN_ROUTE 38 min · Pierre Belanger — PRE_AUTHORIZED 18 min, unassigned'}
          </p>
        </div>
        <Button variant="navy" size="sm" iconRight="arrowRight" onClick={() => setRoute('livemap')}>{lang === 'fr' ? 'Trier' : 'Triage'}</Button>
      </div>
    </Card>
  );
}

function HeatCell({ v }) {
  const colors = ['#F1F4F8', '#D6ECE4', '#9FD9C6', '#6BC6AB', '#45B39D'];
  return <div className="h-full w-full rounded-[3px]" style={{ background: colors[v] }} title={`Intensite ${v}`} />;
}

function ActivityHeatmap({ lang }) {
  const labels = ['0', '2', '4', '6', '8', '10', '12', '14', '16', '18', '20', '22'];
  const series = [
    { name: { fr: 'Cette semaine', en: 'This week' }, color: '#2B4C7E', data: [8, 5, 4, 12, 22, 28, 31, 26, 30, 24, 15, 9] },
    { name: { fr: 'Semaine derniere', en: 'Last week' }, color: '#7EC8E3', data: [6, 4, 3, 9, 18, 24, 27, 22, 26, 20, 12, 7] },
  ];
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? "Activite par heure" : 'Activity by hour'}</h3>
          <p className="mt-0.5 text-[13px] text-zinc-500">{lang === 'fr' ? 'Reservations · 7 derniers jours' : 'Bookings · last 7 days'}</p>
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          {series.map((s) => <span key={s.color} className="flex items-center gap-1.5 text-zinc-500"><span className="h-2 w-2 rounded-full" style={{ background: s.color }} />{s.name[lang]}</span>)}
        </div>
      </div>
      <AreaGradient labels={labels} series={series} height={244} lang={lang} />
    </Card>
  );
}

function MiniVerification({ lang, setRoute }) {
  const pending = NURSES.filter((n) => n.status === 'PENDING').slice(0, 4);
  return (
    <Card className="flex flex-col p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'File de verification' : 'Verification queue'}</h3>
          <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand-mint px-1.5 text-[11px] font-bold text-white">5</span>
        </div>
        <button onClick={() => setRoute('verification')} className="text-[13px] font-medium text-brand-navy hover:underline">{STRINGS[lang].viewAll}</button>
      </div>
      <ul className="flex-1 space-y-1">
        {pending.map((n) => (
          <li key={n.id}>
            <button onClick={() => setRoute('verification')} className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-brand-skyTint">
              <Avatar src={n.avatar} name={n.firstName + ' ' + n.lastName} size={34} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-zinc-800">{n.firstName} {n.lastName}</p>
                <p className="truncate text-[11px] text-zinc-400">OIIQ {n.oiiq} · {n.exp} {lang === 'fr' ? 'ans' : 'yrs'}</p>
              </div>
              {n.flagged ? <span className="rounded-full bg-[#FCE4E8] px-2 py-0.5 text-[10px] font-medium text-[#B0102E]">⚑</span>
                : <Icon name="chevronRight" className="h-4 w-4 text-zinc-300" />}
            </button>
          </li>
        ))}
      </ul>
      <Button variant="outline" size="sm" className="mt-3 w-full" icon="fileCheck" onClick={() => setRoute('verification')}>
        {lang === 'fr' ? 'Ouvrir la file' : 'Open queue'}
      </Button>
    </Card>
  );
}

function LatestBookings({ lang, setRoute }) {
  const rows = BOOKINGS.slice(0, 6);
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4">
        <h3 className="text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Dernieres reservations' : 'Latest bookings'}</h3>
        <button onClick={() => setRoute('bookings')} className="text-[13px] font-medium text-brand-navy hover:underline">{STRINGS[lang].viewAll}</button>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-y border-zinc-100 text-left text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
            <th className="px-5 py-2 font-semibold">{lang === 'fr' ? 'Patient' : 'Patient'}</th>
            <th className="py-2 font-semibold">{lang === 'fr' ? 'Infirmiere' : 'Nurse'}</th>
            <th className="py-2 font-semibold">{lang === 'fr' ? 'Statut' : 'Status'}</th>
            <th className="px-5 py-2 text-right font-semibold">Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((b) => (
            <tr key={b.id} className="cursor-pointer border-b border-zinc-50 transition-colors hover:bg-brand-skyTint" onClick={() => setRoute('bookings')}>
              <td className="px-5 py-2.5 font-medium text-zinc-800">{b.patient}</td>
              <td className="py-2.5 text-zinc-500">{b.nurse || <span className="text-zinc-400">{lang === 'fr' ? 'Non assigne' : 'Unassigned'}</span>}</td>
              <td className="py-2.5"><StatusBadge status={b.status} lang={lang} /></td>
              <td className="px-5 py-2.5 text-right font-medium tabular-nums text-zinc-800">{b.total} $</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function Announcements({ lang }) {
  const items = [
    { icon: 'banknote', color: '#45B39D', fr: 'Versements hebdo prets', en: 'Weekly payouts ready', metaFr: 'Lundi 9h00 · 7 infirmieres · 2 296 $', metaEn: 'Mon 9:00 · 7 nurses · $2,296' },
    { icon: 'shieldCheck', color: '#FF9A01', fr: 'Licence OIIQ expire bientot', en: 'OIIQ license expiring', metaFr: 'G. Fortin · dans 21 jours', metaEn: 'G. Fortin · in 21 days' },
    { icon: 'star', color: '#7EC8E3', fr: 'Nouvel avis 5 etoiles', en: 'New 5-star review', metaFr: 'I. Morin · il y a 12 min', metaEn: 'I. Morin · 12 min ago' },
    { icon: 'siren', color: '#FF183F', fr: 'Plainte ouverte', en: 'Complaint opened', metaFr: 'L. Bergeron · 2 ce mois-ci', metaEn: 'L. Bergeron · 2 this month' },
  ];
  return (
    <Card className="p-5">
      <h3 className="mb-3 text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Annonces et activite' : 'Announcements & activity'}</h3>
      <ul className="space-y-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-start gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-zinc-50">
            <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full" style={{ background: it.color + '22', color: it.color }}>
              <Icon name={it.icon} className="h-4 w-4" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-zinc-800">{it[lang]}</p>
              <p className="text-[11px] text-zinc-400">{lang === 'fr' ? it.metaFr : it.metaEn}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function OverviewScreen({ lang, setRoute }) {
  return (
    <div>
      <PageHeader
        breadcrumbs={['MobiSoins', STRINGS[lang].secOverview]}
        title={lang === 'fr' ? 'Bonjour, Camille' : 'Good morning, Camille'}
        subtitle={lang === 'fr' ? 'Dimanche 31 mai 2026 · Voici l\'etat du reseau aujourd\'hui.' : 'Sunday May 31, 2026 · Here is the network at a glance.'}
        action={<><PillToggle size="sm" value="7d" onChange={() => {}} options={[{ value: '24h', label: '24h' }, { value: '7d', label: '7j' }, { value: '30d', label: '30j' }]} /><Button variant="outline" size="md" icon="download">{lang === 'fr' ? 'Exporter' : 'Export'}</Button></>}
      />

      <StuckBanner lang={lang} setRoute={setRoute} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label={lang === 'fr' ? "Reservations aujourd'hui" : 'Bookings today'} value="34" delta="+21%" spark={SPARK.bookings} accent="#2B4C7E" sparkColor="#2B4C7E" />
        <KpiCard label={lang === 'fr' ? 'GMV du jour' : 'GMV today'} value="1 640 $" delta="+14%" spark={SPARK.gmv} accent="#45B39D" sparkColor="#45B39D" />
        <KpiCard label={lang === 'fr' ? 'Revenu plateforme' : 'Platform revenue'} value="252 $" delta="+13%" spark={SPARK.revenue} accent="#7EC8E3" sparkColor="#7EC8E3" />
        <KpiCard label={lang === 'fr' ? 'Taux de completion 7j' : 'Completion rate 7d'} value="97%" delta="+2 pts" spark={SPARK.completion} accent="#86BD58" sparkColor="#86BD58" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2"><ActivityHeatmap lang={lang} /></div>
        <MiniVerification lang={lang} setRoute={setRoute} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2"><LatestBookings lang={lang} setRoute={setRoute} /></div>
        <Announcements lang={lang} />
      </div>
    </div>
  );
}

window.OverviewScreen = OverviewScreen;
