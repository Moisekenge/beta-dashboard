/* Patient detail — health timeline (vitals), wound-photo timeline behind a Law 25 consent gate,
   linked caregiver accounts, recent visits. Opened from the Patients table. */

const PATIENT_VITALS = {
  labels: ['1 avr', '12 avr', '28 avr', '10 mai', '24 mai', '31 mai'],
  bpSys: [148, 144, 142, 138, 135, 132],
  bpDia: [92, 90, 88, 86, 85, 84],
  glucose: [8.4, 8.1, 7.6, 7.2, 6.9, 6.7],
  weight: [82, 81.4, 81, 80.6, 80.2, 79.8],
};
const WOUND_PHOTOS = [
  { date: '1 avr', label: 'Jour 0', healing: 10 },
  { date: '12 avr', label: 'Jour 11', healing: 35 },
  { date: '28 avr', label: 'Jour 27', healing: 62 },
  { date: '24 mai', label: 'Jour 53', healing: 88 },
];

function VitalCard({ icon, color, label, value, unit, data, lang, good }) {
  const delta = data[data.length - 1] - data[0];
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-[12px] text-zinc-500"><span className="grid h-7 w-7 place-items-center rounded-lg" style={{ background: color + '1f', color }}><Icon name={icon} className="h-4 w-4" /></span>{label}</span>
        <span className={cx('inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold', good ? 'bg-brand-mintSurface text-[#1F7A4D]' : 'bg-[#FCE4E8] text-[#B0102E]')}><Icon name={good ? 'trendingDown' : 'trendingUp'} className="h-3 w-3" />{delta > 0 ? '+' : ''}{delta.toFixed(1)}</span>
      </div>
      <div className="mt-2 flex items-end gap-1"><span className="text-[24px] font-semibold leading-none tabular-nums text-zinc-900">{value}</span><span className="mb-0.5 text-[12px] text-zinc-400">{unit}</span></div>
      <div className="mt-1"><Sparkline data={data} color={color} width={220} height={36} stretch fill className="block w-full" /></div>
    </Card>
  );
}

const PD_PATIENTS = [
  { id: 'p1', name: 'Robert Dubois', city: 'Hochelaga', bookings: 14, spend: 1042, status: 'active', bookedBy: null, plan: 'Suivi chronique' },
  { id: 'p2', name: 'Helene Caron', city: 'Westmount', bookings: 9, spend: 788, status: 'active', bookedBy: 'Sophie Caron (fille)', plan: null },
  { id: 'p5', name: 'Andre Leblanc', city: 'Plateau', bookings: 21, spend: 1890, status: 'active', bookedBy: 'Marc Leblanc (fils)', plan: 'Post-op' },
  { id: 'p9', name: 'Claude Bedard', city: 'Rosemont', bookings: 8, spend: 512, status: 'active', bookedBy: 'CHSLD Marie-Victorin', plan: 'Palliatif' },
];

function PatientDetailScreen({ lang, setRoute, patientId = 'p1' }) {
  const LIST = (window.PATIENTS && window.PATIENTS.length) ? window.PATIENTS : PD_PATIENTS;
  const p = LIST.find((x) => x.id === patientId) || PD_PATIENTS.find((x) => x.id === patientId) || PD_PATIENTS[0];
  const [tab, setTab] = useState('overview');
  const [consent, setConsent] = useState(false);
  const tabs = [
    { value: 'overview', fr: "Vue d'ensemble", en: 'Overview' },
    { value: 'vitals', fr: 'Chronologie de sante', en: 'Health timeline' },
    { value: 'wounds', fr: 'Photos de plaies', en: 'Wound photos' },
    { value: 'linked', fr: 'Comptes lies', en: 'Linked accounts' },
  ];
  if (!p) return null;

  return (
    <div>
      <button onClick={() => setRoute('patients')} className="mb-4 inline-flex items-center gap-1.5 text-[13px] text-zinc-500 hover:text-zinc-800">
        <Icon name="arrowLeft" className="h-3.5 w-3.5" /> {lang === 'fr' ? 'Tous les patients' : 'All patients'}
      </button>

      <Card className="mb-4 overflow-hidden p-0">
        <div className="flex flex-wrap items-center gap-4 p-5">
          <Avatar name={p.name} size={60} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-zinc-900">{p.name}</h1>
              {p.status === 'active' ? <Tag color="#45B39D" dot>{lang === 'fr' ? 'Actif' : 'Active'}</Tag> : <Tag color="#8A96A8" dot>{lang === 'fr' ? 'Inactif' : 'Inactive'}</Tag>}
              {p.plan && <Tag color="#2B4C7E">{p.plan}</Tag>}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-zinc-500">
              <span className="inline-flex items-center gap-1"><Icon name="mapPin" className="h-3.5 w-3.5" />{p.city}</span><span className="text-zinc-300">·</span>
              <span>{p.bookings} {lang === 'fr' ? 'visites' : 'visits'}</span><span className="text-zinc-300">·</span>
              <span>{MoneyCAD(p.spend)} {lang === 'fr' ? 'a vie' : 'lifetime'}</span>
              {p.bookedBy && <><span className="text-zinc-300">·</span><span className="inline-flex items-center gap-1 text-brand-navy"><Icon name="heartPulse" className="h-3.5 w-3.5" />{lang === 'fr' ? 'Reserve par' : 'Booked by'} {p.bookedBy}</span></>}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" icon="messageSquare">{lang === 'fr' ? 'Contacter' : 'Contact'}</Button>
            <Button variant="navy" icon="calendarCheck" onClick={() => setRoute('bookings')}>{lang === 'fr' ? 'Reservations' : 'Bookings'}</Button>
          </div>
        </div>
      </Card>

      <div className="mb-4 flex flex-wrap items-center gap-1 border-b border-zinc-200">
        {tabs.map((t) => (
          <button key={t.value} onClick={() => setTab(t.value)}
            className={cx('relative -mb-px flex items-center gap-1.5 px-3.5 py-2.5 text-[13px] font-medium transition-colors', tab === t.value ? 'text-brand-navy' : 'text-zinc-500 hover:text-zinc-800')}>
            {t[lang]}{t.value === 'wounds' && <Icon name={consent ? 'shieldCheck' : 'shieldAlert'} className={cx('h-3.5 w-3.5', consent ? 'text-brand-mint' : 'text-[#B25E00]')} />}
            {tab === t.value && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand-navy" />}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            <VitalCard lang={lang} icon="heartPulse" color="#FF183F" label={lang === 'fr' ? 'Tension' : 'Blood pressure'} value="132/84" unit="mmHg" data={PATIENT_VITALS.bpSys} good />
            <VitalCard lang={lang} icon="beaker" color="#7EC8E3" label={lang === 'fr' ? 'Glycemie' : 'Glucose'} value="6.7" unit="mmol/L" data={PATIENT_VITALS.glucose} good />
            <VitalCard lang={lang} icon="trendingDown" color="#86BD58" label={lang === 'fr' ? 'Poids' : 'Weight'} value="79.8" unit="kg" data={PATIENT_VITALS.weight} good />
            <VitalCard lang={lang} icon="clipboardList" color="#2B4C7E" label={lang === 'fr' ? 'Adherence' : 'Adherence'} value="94" unit="%" data={[78, 82, 85, 88, 91, 94]} good />
          </div>
          <Card className="p-5">
            <h3 className="mb-2 text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Plan de soins actif' : 'Active care plan'}</h3>
            {p.plan ? (
              <div className="rounded-lg bg-brand-mintSurface/60 p-3 text-[13px] text-[#1F7A4D]"><p className="font-semibold">{p.plan}</p><p className="mt-1 text-[12px]">{lang === 'fr' ? 'Suivi hebdomadaire · prochaine visite 4 juin' : 'Weekly follow-up · next visit Jun 4'}</p></div>
            ) : <p className="text-[13px] text-zinc-400">{lang === 'fr' ? 'Aucun plan actif' : 'No active plan'}</p>}
            <div className="mt-4 rounded-lg border border-[#f3d9c4] bg-[#fdf3ea] p-3 text-[12px] text-[#B25E00]"><p className="flex items-center gap-1.5 font-medium"><Icon name="shieldAlert" className="h-3.5 w-3.5" />{lang === 'fr' ? 'Donnees de sante — Loi 25' : 'Health data — Law 25'}</p><p className="mt-1">{lang === 'fr' ? "L'acces est journalise. Les photos de plaies exigent un consentement explicite." : 'Access is logged. Wound photos require explicit consent.'}</p></div>
          </Card>
        </div>
      )}

      {tab === 'vitals' && (
        <Card className="overflow-hidden p-0">
          <div className="px-5 py-4"><h3 className="text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Releves de signes vitaux' : 'Vital sign readings'}</h3><p className="text-[12px] text-zinc-400">{lang === 'fr' ? 'Lecture seule · saisis lors des visites' : 'Read-only · captured during visits'}</p></div>
          <table className="w-full text-sm">
            <thead><tr className="border-y border-zinc-100 bg-zinc-50/40 text-left text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
              <th className="px-5 py-2.5 font-semibold">Date</th><th className="py-2.5 font-semibold">{lang === 'fr' ? 'Tension' : 'BP'}</th><th className="py-2.5 font-semibold">{lang === 'fr' ? 'Glycemie' : 'Glucose'}</th><th className="px-5 py-2.5 text-right font-semibold">{lang === 'fr' ? 'Poids' : 'Weight'}</th>
            </tr></thead>
            <tbody>
              {PATIENT_VITALS.labels.map((d, i) => (
                <tr key={d} className="border-b border-zinc-50 hover:bg-brand-skyTint/50">
                  <td className="px-5 py-2.5 text-zinc-500">{d}</td>
                  <td className="py-2.5 tabular-nums text-zinc-800">{PATIENT_VITALS.bpSys[i]}/{PATIENT_VITALS.bpDia[i]}</td>
                  <td className="py-2.5 tabular-nums text-zinc-800">{PATIENT_VITALS.glucose[i]} mmol/L</td>
                  <td className="px-5 py-2.5 text-right tabular-nums text-zinc-800">{PATIENT_VITALS.weight[i]} kg</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === 'wounds' && (
        consent ? (
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between"><div><h3 className="text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Chronologie de cicatrisation' : 'Healing timeline'}</h3><p className="text-[12px] text-zinc-400">{lang === 'fr' ? 'Consentement accorde · acces journalise' : 'Consent granted · access logged'}</p></div><Tag color="#45B39D" dot>{lang === 'fr' ? 'Consentement actif' : 'Consent active'}</Tag></div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WOUND_PHOTOS.map((w) => (
                <div key={w.date}>
                  <div className="relative aspect-square overflow-hidden rounded-xl border border-zinc-200" style={{ background: `linear-gradient(135deg, #f1d9c4, #e7b99c)` }}>
                    <div className="absolute inset-0 grid place-items-center"><Icon name="camera" className="h-7 w-7 text-white/60" /></div>
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/45 to-transparent p-2"><span className="rounded-full bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-700">{w.healing}% {lang === 'fr' ? 'gueri' : 'healed'}</span></div>
                  </div>
                  <p className="mt-1.5 text-[12px] font-medium text-zinc-700">{w.label}</p><p className="text-[11px] text-zinc-400">{w.date}</p>
                </div>
              ))}
            </div>
          </Card>
        ) : (
          <Card><EmptyState icon="shieldAlert"
            title={lang === 'fr' ? 'Acces protege — Loi 25' : 'Protected access — Law 25'}
            description={lang === 'fr' ? "Le patient n'a pas accorde de consentement explicite au partage des photos de plaies. Demandez le consentement avant d'y acceder." : 'The patient has not granted explicit consent to share wound photos. Request consent before accessing.'}
            action={<Button variant="primary" icon="shieldCheck" onClick={() => { setConsent(true); if (window.toast) toast({ type: 'success', title: lang === 'fr' ? 'Consentement enregistre' : 'Consent recorded', desc: lang === 'fr' ? 'Acces journalise (Loi 25)' : 'Access logged (Law 25)' }); }}>{lang === 'fr' ? 'Demander le consentement' : 'Request consent'}</Button>} />
          </Card>
        )
      )}

      {tab === 'linked' && (
        <Card className="p-5">
          <h3 className="mb-3 text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Comptes lies' : 'Linked accounts'}</h3>
          {p.bookedBy ? (
            <div className="flex items-center gap-3 rounded-lg border border-zinc-100 bg-zinc-50/60 p-3">
              <Avatar name={p.bookedBy} size={36} />
              <div className="flex-1"><p className="text-[13px] font-medium text-zinc-800">{p.bookedBy}</p><p className="text-[11px] text-zinc-400">{lang === 'fr' ? 'Proche aidant · reçoit recus et notifications' : 'Caregiver · receives receipts & notifications'}</p></div>
              <Tag color="#7EC8E3" dot>{lang === 'fr' ? 'Reserve pour' : 'Books for'} {p.name.split(' ')[0]}</Tag>
            </div>
          ) : <p className="text-[13px] text-zinc-400">{lang === 'fr' ? 'Aucun compte lie' : 'No linked accounts'}</p>}
        </Card>
      )}
    </div>
  );
}

window.PatientDetailScreen = PatientDetailScreen;
