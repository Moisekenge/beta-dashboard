/* Nurse detail — single scrollable profile: stat row, documents, expertises, recent bookings, ratings.
   Built to absorb future tabs (CE credits, tips, health timeline, linked accounts) without a redesign. */

function StatTile({ icon, label, value, sub, color = '#2B4C7E' }) {
  return (
    <div className="flex items-center gap-3 px-5 py-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg" style={{ background: color + '14', color }}>
        <Icon name={icon} className="h-5 w-5" strokeWidth={2} />
      </span>
      <div className="min-w-0">
        <Eyebrow>{label}</Eyebrow>
        <p className="mt-0.5 text-lg font-bold leading-none tabular-nums text-zinc-900">{value}</p>
        {sub && <p className="mt-1 text-[11px] text-zinc-400">{sub}</p>}
      </div>
    </div>
  );
}

function NurseDetailScreen({ lang, setRoute, nurseId = 'n6' }) {
  const n = NURSES.find((x) => x.id === nurseId) || NURSES.find((x) => x.id === 'n6');
  const [tab, setTab] = useState('overview');
  const tabs = [
    { id: 'overview', fr: "Vue d'ensemble", en: 'Overview' },
    { id: 'documents', fr: 'Documents', en: 'Documents' },
    { id: 'bookings', fr: 'Reservations', en: 'Bookings' },
    { id: 'ratings', fr: 'Avis', en: 'Ratings' },
    { id: 'ce', fr: 'Formation continue', en: 'CE credits', soon: true },
  ];

  return (
    <div>
      <button onClick={() => setRoute('nurses')} className="mb-4 inline-flex items-center gap-1.5 text-[13px] text-zinc-500 hover:text-zinc-800">
        <Icon name="arrowLeft" className="h-3.5 w-3.5" /> {lang === 'fr' ? 'Toutes les infirmieres' : 'All nurses'}
      </button>

      {/* Header */}
      <Card className="mb-4 overflow-hidden p-0">
        <div className="flex flex-wrap items-center gap-4 p-5">
          <Avatar src={n.avatar} name={n.firstName + ' ' + n.lastName} size={64} ring={n.online ? '#45B39D' : undefined} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-zinc-900">{n.firstName} {n.lastName}</h1>
              <VerifBadge status={n.status} lang={lang} />
              {n.online && <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mintSurface px-2 py-0.5 text-[11px] font-medium text-[#1F7A4D]"><OnlineDot online /> {STRINGS[lang].online}</span>}
              {n.flagged && <span className="inline-flex items-center gap-1 rounded-full bg-[#FCE4E8] px-2 py-0.5 text-[11px] font-medium text-[#B0102E]"><Icon name="shieldAlert" className="h-3 w-3" />{n.flagReason}</span>}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-zinc-500">
              <span>OIIQ {n.oiiq}</span><span className="text-zinc-300">·</span>
              <span>{n.exp} {lang === 'fr' ? 'ans d\'experience' : 'yrs experience'}</span><span className="text-zinc-300">·</span>
              <span className="inline-flex items-center gap-1"><Icon name="mapPin" className="h-3.5 w-3.5" />{n.address}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" icon="messageSquare">{lang === 'fr' ? 'Message' : 'Message'}</Button>
            <Button variant="outline" icon="moreHorizontal" className="!px-2.5" />
            {n.flagged
              ? <Button variant="dangerSoft" icon="shieldAlert">{lang === 'fr' ? 'Examiner' : 'Review flag'}</Button>
              : <Button variant="navy" icon="navigation" onClick={() => setRoute('livemap')}>{lang === 'fr' ? 'Voir sur la carte' : 'View on map'}</Button>}
          </div>
        </div>
        {/* stat row */}
        <div className="grid grid-cols-2 divide-x divide-zinc-100 border-t border-zinc-100 sm:grid-cols-4 xl:grid-cols-5">
          <StatTile icon="star" label={STRINGS[lang].rating} value={n.rating ? n.rating.toFixed(1) : '—'} sub={`${NURSE_RATINGS.length} ${lang === 'fr' ? 'avis' : 'reviews'}`} color="#E6A817" />
          <StatTile icon="calendarCheck" label={lang === 'fr' ? 'Visites' : 'Visits'} value={n.visits} sub={lang === 'fr' ? '+12 ce mois' : '+12 this month'} color="#2B4C7E" />
          <StatTile icon="wallet" label={lang === 'fr' ? 'Solde a verser' : 'Payout balance'} value={n.payoutBalance + ' $'} sub={lang === 'fr' ? 'Versement lundi' : 'Pays out Mon'} color="#45B39D" />
          <StatTile icon="gift" label={lang === 'fr' ? 'Pourboires (total)' : 'Tips (lifetime)'} value={n.tips + ' $'} color="#7EC8E3" />
          <StatTile icon="shieldCheck" label={lang === 'fr' ? 'Licence OIIQ' : 'OIIQ license'} value={n.ce === 'A jour' ? (lang === 'fr' ? 'Valide' : 'Valid') : n.ce} sub={lang === 'fr' ? 'Renouvellement 2027' : 'Renews 2027'} color="#86BD58" />
        </div>
      </Card>

      {/* Tabs */}
      <div className="mb-4 flex items-center gap-1 border-b border-zinc-200">
        {tabs.map((t) => (
          <button key={t.id} disabled={t.soon} onClick={() => !t.soon && setTab(t.id)}
            className={cx('relative -mb-px flex items-center gap-1.5 px-3.5 py-2.5 text-[13px] font-medium transition-colors',
              t.soon ? 'cursor-default text-zinc-300' : tab === t.id ? 'text-brand-navy' : 'text-zinc-500 hover:text-zinc-800')}>
            {t[lang]}
            {t.soon && <span className="rounded-full bg-zinc-100 px-1.5 py-px text-[9px] font-semibold uppercase text-zinc-400">{STRINGS[lang].comingSoon}</span>}
            {tab === t.id && !t.soon && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand-navy" />}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <Card className="p-5">
              <h3 className="mb-3 text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Expertises et services' : 'Expertises & services'}</h3>
              <div className="flex flex-wrap gap-2">
                {n.expertises.map((e) => (
                  <span key={e} className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-[13px] font-medium text-zinc-700">
                    <Icon name="sparkles" className="h-3.5 w-3.5 text-brand-mint" />{e}
                  </span>
                ))}
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {[['Injection IM', '48 $', '20 min'], ['Soin de plaie', '78 $', '35 min'], ['Suivi tension', '40 $', '15 min'], ['Vaccination', '45 $', '15 min']].map((s) => (
                  <div key={s[0]} className="flex items-center justify-between rounded-lg border border-zinc-100 bg-zinc-50/60 px-3 py-2.5">
                    <span className="text-[13px] font-medium text-zinc-700">{s[0]}</span>
                    <span className="text-[12px] text-zinc-400">{s[2]} · <span className="font-medium text-zinc-700">{s[1]}</span></span>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="overflow-hidden p-0">
              <div className="flex items-center justify-between px-5 py-4"><h3 className="text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Reservations recentes' : 'Recent bookings'}</h3>
                <button onClick={() => setTab('bookings')} className="text-[13px] font-medium text-brand-navy hover:underline">{STRINGS[lang].viewAll}</button></div>
              <ul className="divide-y divide-zinc-50">
                {NURSE_RECENT.slice(0, 4).map((b) => (
                  <li key={b.id} className="flex items-center justify-between px-5 py-3 hover:bg-brand-skyTint">
                    <div><p className="text-[13px] font-medium text-zinc-800">{b.patient}</p><p className="text-[11px] text-zinc-400">{formatDateFr(b.date, lang)}</p></div>
                    <div className="flex items-center gap-3"><StatusBadge status={b.status} lang={lang} /><span className="w-16 text-right text-[13px] font-medium tabular-nums text-zinc-700">{b.total} $</span></div>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
          <div className="space-y-4">
            <Card className="p-5">
              <h3 className="mb-3 text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Documents verifies' : 'Verified documents'}</h3>
              <div className="grid grid-cols-2 gap-2">
                {DOC_TYPES.map((d) => (
                  <div key={d.id} className="rounded-lg border border-zinc-100 bg-zinc-50/60 p-3">
                    <div className="flex items-center justify-between"><Icon name={d.icon} className="h-4 w-4 text-zinc-400" /><Icon name="check" className="h-3.5 w-3.5 text-brand-mint" strokeWidth={2.5} /></div>
                    <p className="mt-2 text-[11px] font-medium leading-tight text-zinc-600">{d[lang]}</p>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-5">
              <h3 className="mb-2 text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Notes internes' : 'Internal notes'}</h3>
              <p className="rounded-lg bg-brand-mintSurface/60 p-3 text-[12px] text-[#1F7A4D]">{lang === 'fr' ? 'Infirmiere fiable, excellente avec soins de plaies complexes. Recommandee pour visites haute acuite.' : 'Reliable nurse, excellent with complex wound care. Recommended for high-acuity visits.'}</p>
            </Card>
          </div>
        </div>
      )}

      {tab === 'documents' && (
        <Card className="p-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DOC_TYPES.map((d) => (
              <div key={d.id}>
                <div className="aspect-[3/4] overflow-hidden"><DocPlaceholder type={d} lang={lang} /></div>
                <p className="mt-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-600"><Icon name="check" className="h-3.5 w-3.5 text-brand-mint" strokeWidth={2.5} />{d[lang]}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'bookings' && (
        <Card className="overflow-hidden p-0">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-zinc-100 text-left text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
              <th className="px-5 py-3 font-semibold">Patient</th><th className="py-3 font-semibold">Date</th><th className="py-3 font-semibold">{lang === 'fr' ? 'Statut' : 'Status'}</th><th className="px-5 py-3 text-right font-semibold">Total</th>
            </tr></thead>
            <tbody>{NURSE_RECENT.map((b) => (
              <tr key={b.id} className="border-b border-zinc-50 hover:bg-brand-skyTint">
                <td className="px-5 py-3 font-medium text-zinc-800">{b.patient}</td><td className="py-3 text-zinc-500">{formatDateFr(b.date, lang)}</td>
                <td className="py-3"><StatusBadge status={b.status} lang={lang} /></td><td className="px-5 py-3 text-right font-medium tabular-nums text-zinc-800">{b.total} $</td>
              </tr>
            ))}</tbody>
          </table>
        </Card>
      )}

      {tab === 'ratings' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NURSE_RATINGS.map((r, i) => (
            <Card key={i} className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">{[1, 2, 3, 4, 5].map((s) => <Icon key={s} name="star" className={cx('h-4 w-4', s <= r.stars ? 'text-[#E6A817]' : 'text-zinc-200')} fill={s <= r.stars ? '#E6A817' : 'none'} />)}</div>
                <span className="text-[11px] text-zinc-400">{r.date}</span>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-zinc-600">"{r.text}"</p>
              <p className="mt-3 text-[12px] font-medium text-zinc-400">— {r.patient}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function formatDateFr(iso, lang) {
  const d = new Date(iso);
  const months = lang === 'fr' ? ['janv', 'fevr', 'mars', 'avr', 'mai', 'juin', 'juil', 'aout', 'sept', 'oct', 'nov', 'dec'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const hh = String(d.getHours()).padStart(2, '0'), mm = String(d.getMinutes()).padStart(2, '0');
  return `${d.getDate()} ${months[d.getMonth()]} · ${hh}:${mm}`;
}

window.NurseDetailScreen = NurseDetailScreen;
