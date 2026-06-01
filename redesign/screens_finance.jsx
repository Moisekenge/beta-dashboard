/* FINANCE section. */

const TXNS = [
  { id: 't1', label: 'Capture — Soin de plaie', who: 'R. Dubois', amt: 78, type: 'in', date: '31 mai 14:02' },
  { id: 't2', label: 'Versement — O. Cote', who: 'Stripe Connect', amt: -482.5, type: 'out', date: '31 mai 09:00' },
  { id: 't3', label: 'Capture — Injection IM', who: 'H. Caron', amt: 112, type: 'in', date: '31 mai 11:20' },
  { id: 't4', label: 'Remboursement — Vaccination', who: 'M. Simard', amt: -45, type: 'refund', date: '30 mai 16:40' },
  { id: 't5', label: 'Frais plateforme', who: 'Stripe', amt: -2.4, type: 'fee', date: '30 mai 16:40' },
  { id: 't6', label: 'Capture — Suivi tension', who: 'S. Gauthier', amt: 40, type: 'in', date: '30 mai 10:15' },
];
function WalletScreen({ lang }) {
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secFinance, lang === 'fr' ? 'Portefeuille' : 'Wallet']}
        title={lang === 'fr' ? 'Portefeuille' : 'Wallet'} subtitle={lang === 'fr' ? 'Solde plateforme et mouvements Stripe.' : 'Platform balance and Stripe movements.'}
        action={<Button variant="outline" icon="externalLink">{lang === 'fr' ? 'Tableau Stripe' : 'Stripe dashboard'}</Button>} />
      <div className="mb-4 grid gap-4 lg:grid-cols-3">
        <Card className="bg-gradient-to-br from-[#0b1e3f] to-[#2B4C7E] p-5 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-200/80">{lang === 'fr' ? 'Solde disponible' : 'Available balance'}</p>
          <p className="mt-3 text-[32px] font-bold leading-none tracking-tight tabular-nums">18 942,50 $</p>
          <div className="mt-4 flex items-center gap-2 text-[12px] text-blue-100/80"><Icon name="trendingUp" className="h-4 w-4" />+8,2% {lang === 'fr' ? 'vs semaine derniere' : 'vs last week'}</div>
        </Card>
        <Card className="p-5"><Eyebrow>{lang === 'fr' ? 'En attente (pre-aut.)' : 'Pending (pre-auth)'}</Eyebrow><p className="mt-3 text-[28px] font-bold tabular-nums text-zinc-900">3 280 $</p><p className="mt-1 text-[12px] text-zinc-400">18 {lang === 'fr' ? 'reservations' : 'bookings'}</p></Card>
        <Card className="p-5"><Eyebrow>{lang === 'fr' ? 'A verser lundi' : 'Paying out Mon'}</Eyebrow><p className="mt-3 text-[28px] font-bold tabular-nums text-zinc-900">2 296 $</p><p className="mt-1 text-[12px] text-zinc-400">7 {lang === 'fr' ? 'infirmieres' : 'nurses'}</p></Card>
      </div>
      <h3 className="mb-3 text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Mouvements recents' : 'Recent movements'}</h3>
      <DataTable columns={[
        { key: 'label', label: lang === 'fr' ? 'Description' : 'Description', render: (t) => <div className="flex items-center gap-3"><span className={cx('grid h-8 w-8 place-items-center rounded-lg', t.amt > 0 ? 'bg-brand-mintSurface text-[#1F7A4D]' : 'bg-zinc-100 text-zinc-500')}><Icon name={t.amt > 0 ? 'trendingUp' : t.type === 'refund' ? 'undo2' : 'banknote'} className="h-4 w-4" /></span><div><p className="font-medium text-zinc-800">{t.label}</p><p className="text-[11px] text-zinc-400">{t.who}</p></div></div> },
        { key: 'date', label: 'Date', render: (t) => <span className="text-zinc-500">{t.date}</span> },
        { key: 'amt', label: lang === 'fr' ? 'Montant' : 'Amount', align: 'right', render: (t) => <span className={cx('font-semibold', t.amt > 0 ? 'text-[#1F7A4D]' : 'text-zinc-800')}>{t.amt > 0 ? '+' : ''}{MoneyCAD(t.amt)}</span> },
      ]} rows={TXNS} />
    </div>
  );
}

const PAYOUTS = [
  { id: 'po1', nurse: 'Olivier Cote', visits: 9, gross: 702, fee: 105, tips: 48, net: 645, avatar: 'assets/nurse-avatar-3.svg' },
  { id: 'po2', nurse: 'Isabelle Morin', visits: 12, gross: 940, fee: 141, tips: 62, net: 861, avatar: 'assets/nurse-avatar-3.svg' },
  { id: 'po3', nurse: 'Genevieve Fortin', visits: 7, gross: 420, fee: 63, tips: 28, net: 385, avatar: 'assets/nurse-avatar-1.svg' },
  { id: 'po4', nurse: 'Lucas Bergeron', visits: 4, gross: 240, fee: 36, tips: 12, net: 216, avatar: 'assets/nurse-avatar-2.svg' },
];
function PayoutsScreen({ lang }) {
  const [confirm, setConfirm] = useState(0); // 0 idle, 1 first, 2 done
  const total = PAYOUTS.reduce((a, p) => a + p.net, 0);
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secFinance, lang === 'fr' ? 'Versements' : 'Payouts']}
        title={lang === 'fr' ? 'Versements hebdomadaires' : 'Weekly payouts'} subtitle={lang === 'fr' ? 'Stripe Connect · semaine du 25-31 mai · double confirmation.' : 'Stripe Connect · week of May 25-31 · double-confirm.'}
        action={confirm === 2
          ? <Tag color="#45B39D" dot>{lang === 'fr' ? 'Versements envoyes' : 'Payouts sent'}</Tag>
          : <Button variant={confirm === 1 ? 'danger' : 'primary'} icon={confirm === 1 ? 'shieldAlert' : 'banknote'} onClick={() => { const next = confirm === 0 ? 1 : 2; setConfirm(next); if (next === 2 && window.toast) toast({ type: 'success', title: lang === 'fr' ? 'Versements envoyes' : 'Payouts sent', desc: `${PAYOUTS.length} ${lang === 'fr' ? 'infirmieres' : 'nurses'} · ${MoneyCAD(total)}` }); }}>
              {confirm === 1 ? (lang === 'fr' ? `Confirmer ${MoneyCAD(total)}` : `Confirm ${MoneyCAD(total)}`) : (lang === 'fr' ? 'Lancer les versements' : 'Run payouts')}
            </Button>} />
      {confirm === 1 && <Card className="mb-4 border-[#f5b9c4] bg-[#fdf3f5] p-4"><p className="flex items-center gap-2 text-[13px] font-medium text-[#B0102E]"><Icon name="shieldAlert" className="h-4 w-4" />{lang === 'fr' ? `Vous etes sur le point de verser ${MoneyCAD(total)} a ${PAYOUTS.length} infirmieres. Cette action est irreversible.` : `You are about to pay ${MoneyCAD(total)} to ${PAYOUTS.length} nurses. This cannot be undone.`}</p></Card>}
      <div className="mb-4"><StatStrip items={[
        { label: lang === 'fr' ? 'Total a verser' : 'Total payout', value: MoneyCAD(total), accent: '#45B39D' },
        { label: lang === 'fr' ? 'Infirmieres' : 'Nurses', value: String(PAYOUTS.length), accent: '#2B4C7E' },
        { label: lang === 'fr' ? 'Pourboires inclus' : 'Tips included', value: MoneyCAD(PAYOUTS.reduce((a, p) => a + p.tips, 0)), accent: '#7EC8E3' },
        { label: lang === 'fr' ? 'Frais plateforme' : 'Platform fees', value: MoneyCAD(PAYOUTS.reduce((a, p) => a + p.fee, 0)), accent: '#86BD58' },
      ]} /></div>
      <DataTable columns={[
        { key: 'nurse', label: lang === 'fr' ? 'Infirmiere' : 'Nurse', render: (p) => <div className="flex items-center gap-3"><Avatar src={p.avatar} name={p.nurse} size={32} /><span className="font-medium text-zinc-800">{p.nurse}</span></div> },
        { key: 'visits', label: lang === 'fr' ? 'Visites' : 'Visits', align: 'right' },
        { key: 'gross', label: lang === 'fr' ? 'Brut' : 'Gross', align: 'right', render: (p) => MoneyCAD(p.gross) },
        { key: 'fee', label: lang === 'fr' ? 'Frais' : 'Fee', align: 'right', render: (p) => <span className="text-zinc-400">-{MoneyCAD(p.fee)}</span> },
        { key: 'tips', label: lang === 'fr' ? 'Pourboires' : 'Tips', align: 'right', render: (p) => <span className="text-[#1F7A4D]">+{MoneyCAD(p.tips)}</span> },
        { key: 'net', label: lang === 'fr' ? 'Net' : 'Net', align: 'right', render: (p) => <span className="font-semibold text-zinc-900">{MoneyCAD(p.net)}</span> },
      ]} rows={PAYOUTS} />
    </div>
  );
}

const INVOICES = [
  { id: 'INV-2041', patient: 'Robert Dubois', date: '31 mai', amt: 78, status: 'paid' },
  { id: 'INV-2040', patient: 'Helene Caron', date: '31 mai', amt: 112, status: 'paid' },
  { id: 'INV-2039', patient: 'Pierre Belanger', date: '31 mai', amt: 45, status: 'pending' },
  { id: 'INV-2037', patient: 'Andre Leblanc', date: '30 mai', amt: 95, status: 'paid' },
  { id: 'INV-2034', patient: 'Michel Simard', date: '29 mai', amt: 45, status: 'void' },
];
function InvoicesScreen({ lang }) {
  const ST = { paid: ['#45B39D', lang === 'fr' ? 'Payee' : 'Paid'], pending: ['#FF9A01', lang === 'fr' ? 'En attente' : 'Pending'], void: ['#8A96A8', lang === 'fr' ? 'Annulee' : 'Void'] };
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secFinance, 'Factures']} title={lang === 'fr' ? 'Factures' : 'Invoices'}
        subtitle={lang === 'fr' ? 'Facturation patient en CAD (fr-CA).' : 'Patient billing in CAD (fr-CA).'}
        action={<Button variant="outline" icon="download">{lang === 'fr' ? 'Exporter' : 'Export'}</Button>} />
      <DataTable onRow={() => {}} columns={[
        { key: 'id', label: '#', mono: true },
        { key: 'patient', label: 'Patient', render: (i) => <span className="font-medium text-zinc-800">{i.patient}</span> },
        { key: 'date', label: 'Date', render: (i) => <span className="text-zinc-500">{i.date}</span> },
        { key: 'status', label: lang === 'fr' ? 'Statut' : 'Status', render: (i) => <Tag color={ST[i.status][0]} dot>{ST[i.status][1]}</Tag> },
        { key: 'amt', label: 'Total', align: 'right', render: (i) => <span className="font-medium text-zinc-800">{MoneyCAD(i.amt)}</span> },
      ]} rows={INVOICES} />
    </div>
  );
}

const REFUNDS = [
  { id: 'rf1', patient: 'Michel Simard', reason: 'Annulation tardive', amt: 45, status: 'pending', date: '31 mai' },
  { id: 'rf2', patient: 'Diane Ouellet', reason: 'Service non rendu', amt: 48, status: 'pending', date: '30 mai' },
  { id: 'rf3', patient: 'Marie Lefebvre', reason: 'Double facturation', amt: 52, status: 'approved', date: '29 mai' },
];
function RefundsScreen({ lang }) {
  const [items, setItems] = useState(REFUNDS);
  const act = (id, st) => { setItems((s) => s.map((x) => x.id === id ? { ...x, status: st } : x)); const r = REFUNDS.find((x) => x.id === id); if (window.toast) toast({ type: st === 'approved' ? 'success' : 'warn', title: st === 'approved' ? (lang === 'fr' ? 'Remboursement approuve' : 'Refund approved') : (lang === 'fr' ? 'Demande refusee' : 'Request denied'), desc: r ? `${r.patient} · ${MoneyCAD(r.amt)}` : '' }); };
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secFinance, lang === 'fr' ? 'Remboursements' : 'Refunds']}
        title={lang === 'fr' ? 'Remboursements' : 'Refunds'} subtitle={lang === 'fr' ? '2 demandes en attente · capture/annulation Stripe.' : '2 requests pending · Stripe capture/void.'} />
      <DataTable columns={[
        { key: 'patient', label: 'Patient', render: (r) => <div><p className="font-medium text-zinc-800">{r.patient}</p><p className="text-[11px] text-zinc-400">{r.reason}</p></div> },
        { key: 'date', label: 'Date', render: (r) => <span className="text-zinc-500">{r.date}</span> },
        { key: 'amt', label: lang === 'fr' ? 'Montant' : 'Amount', align: 'right', render: (r) => <span className="font-medium text-zinc-800">{MoneyCAD(r.amt)}</span> },
        { key: 'status', label: '', align: 'right', render: (r) => r.status === 'pending'
          ? <div className="flex justify-end gap-2"><Button variant="dangerSoft" size="sm" onClick={() => act(r.id, 'rejected')}>{lang === 'fr' ? 'Refuser' : 'Deny'}</Button><Button variant="primary" size="sm" onClick={() => act(r.id, 'approved')}>{lang === 'fr' ? 'Rembourser' : 'Refund'}</Button></div>
          : r.status === 'approved' ? <Tag color="#45B39D" dot>{lang === 'fr' ? 'Rembourse' : 'Refunded'}</Tag> : <Tag color="#8A96A8" dot>{lang === 'fr' ? 'Refuse' : 'Denied'}</Tag> },
      ]} rows={items} />
    </div>
  );
}

const PROMOS = [
  { id: 'pr1', code: 'BIENVENUE15', desc: '15% premiere visite', uses: 342, cap: 1000, status: 'active' },
  { id: 'pr2', code: 'FIDELE10', desc: '10% patients recurrents', uses: 188, cap: 0, status: 'active' },
  { id: 'pr3', code: 'PARRAINAGE25', desc: '25 $ parrainage', uses: 64, cap: 500, status: 'active' },
  { id: 'pr4', code: 'PRINTEMPS26', desc: '20% campagne', uses: 510, cap: 500, status: 'expired' },
];
function PromotionsScreen({ lang }) {
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secFinance, 'Promotions']} title="Promotions"
        subtitle={lang === 'fr' ? 'Codes promo, fidelite et parrainage.' : 'Promo codes, loyalty and referrals.'}
        action={<Button variant="primary" icon="plus">{lang === 'fr' ? 'Nouveau code' : 'New code'}</Button>} />
      <DataTable columns={[
        { key: 'code', label: 'Code', render: (p) => <span className="inline-flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-md bg-brand-navy/8 text-brand-navy"><Icon name="tag" className="h-3.5 w-3.5" /></span><span className="font-mono text-[13px] font-semibold text-zinc-800">{p.code}</span></span> },
        { key: 'desc', label: 'Description', render: (p) => <span className="text-zinc-600">{p.desc}</span> },
        { key: 'uses', label: lang === 'fr' ? 'Utilisations' : 'Uses', align: 'right', render: (p) => <span className="tabular-nums text-zinc-700">{p.uses}{p.cap ? <span className="text-zinc-400"> / {p.cap}</span> : ''}</span> },
        { key: 'status', label: lang === 'fr' ? 'Statut' : 'Status', render: (p) => p.status === 'active' ? <Tag color="#45B39D" dot>{lang === 'fr' ? 'Active' : 'Active'}</Tag> : <Tag color="#8A96A8" dot>{lang === 'fr' ? 'Expire' : 'Expired'}</Tag> },
      ]} rows={PROMOS} />
    </div>
  );
}

function ReportsScreen({ lang }) {
  const reports = [
    { icon: 'fileBarChart', fr: 'Rapport financier mensuel', en: 'Monthly financial report', color: '#2B4C7E' },
    { icon: 'banknote', fr: 'Sommaire des versements', en: 'Payout summary', color: '#45B39D' },
    { icon: 'receipt', fr: 'Taxes (TPS/TVQ)', en: 'Tax (GST/QST)', color: '#7EC8E3' },
    { icon: 'stethoscope', fr: 'Performance des infirmieres', en: 'Nurse performance', color: '#86BD58' },
    { icon: 'users', fr: 'Acquisition de patients', en: 'Patient acquisition', color: '#E79871' },
    { icon: 'undo2', fr: 'Remboursements et litiges', en: 'Refunds & disputes', color: '#FF9A01' },
  ];
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secFinance, 'Rapports']} title={lang === 'fr' ? 'Rapports' : 'Reports'}
        subtitle={lang === 'fr' ? 'Generez et exportez des rapports (CSV, PDF).' : 'Generate and export reports (CSV, PDF).'} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reports.map((r, i) => (
          <Card key={i} className="flex items-center gap-4 p-5">
            <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: r.color + '1f', color: r.color }}><Icon name={r.icon} className="h-5 w-5" /></span>
            <div className="flex-1"><p className="text-[14px] font-semibold text-zinc-900">{r[lang]}</p><p className="text-[11px] text-zinc-400">{lang === 'fr' ? 'Mis a jour quotidiennement' : 'Updated daily'}</p></div>
            <button className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-200 text-zinc-500 hover:bg-zinc-50"><Icon name="download" className="h-4 w-4" /></button>
          </Card>
        ))}
      </div>
    </div>
  );
}

const CLAIMS = [
  { id: 'CLM-118', patient: 'Andre Leblanc', insurer: 'RAMQ', amt: 95, status: 'submitted', date: '31 mai' },
  { id: 'CLM-117', patient: 'Suzanne Gauthier', insurer: 'SSQ (prive)', amt: 120, status: 'approved', date: '30 mai' },
  { id: 'CLM-115', patient: 'Claude Bedard', insurer: 'RAMQ', amt: 110, status: 'eligibility', date: '30 mai' },
  { id: 'CLM-112', patient: 'Helene Caron', insurer: 'Croix Bleue', amt: 78, status: 'rejected', date: '28 mai' },
];
function InsuranceScreen({ lang }) {
  const ST = { submitted: ['#7EC8E3', lang === 'fr' ? 'Soumise' : 'Submitted'], approved: ['#45B39D', lang === 'fr' ? 'Approuvee' : 'Approved'], eligibility: ['#FF9A01', lang === 'fr' ? 'Verif. admissibilite' : 'Eligibility check'], rejected: ['#FF183F', lang === 'fr' ? 'Refusee' : 'Rejected'] };
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secFinance, lang === 'fr' ? 'Reclamations d\'assurance' : 'Insurance claims']}
        title={lang === 'fr' ? 'Reclamations d\'assurance' : 'Insurance claims'} subtitle={lang === 'fr' ? 'RAMQ + assureurs prives · soumission, admissibilite, statut.' : 'RAMQ + private insurers · submission, eligibility, status.'}
        action={<Button variant="primary" icon="plus">{lang === 'fr' ? 'Nouvelle reclamation' : 'New claim'}</Button>} />
      <div className="mb-4"><StatStrip items={[
        { label: lang === 'fr' ? 'Soumises (mois)' : 'Submitted (mo)', value: '64', accent: '#7EC8E3' },
        { label: lang === 'fr' ? 'Approuvees' : 'Approved', value: '48', delta: '75%', accent: '#45B39D' },
        { label: lang === 'fr' ? 'Montant recupere' : 'Recovered', value: '5 240 $', accent: '#2B4C7E' },
        { label: lang === 'fr' ? 'En attente' : 'Pending', value: '12', accent: '#FF9A01' },
      ]} /></div>
      <DataTable onRow={() => {}} columns={[
        { key: 'id', label: '#', mono: true },
        { key: 'patient', label: 'Patient', render: (c) => <span className="font-medium text-zinc-800">{c.patient}</span> },
        { key: 'insurer', label: lang === 'fr' ? 'Assureur' : 'Insurer', render: (c) => <Tag color="#2B4C7E">{c.insurer}</Tag> },
        { key: 'status', label: lang === 'fr' ? 'Statut' : 'Status', render: (c) => <Tag color={ST[c.status][0]} dot>{ST[c.status][1]}</Tag> },
        { key: 'amt', label: lang === 'fr' ? 'Montant' : 'Amount', align: 'right', render: (c) => <span className="font-medium text-zinc-800">{MoneyCAD(c.amt)}</span> },
      ]} rows={CLAIMS} />
    </div>
  );
}

Object.assign(window, { WalletScreen, PayoutsScreen, InvoicesScreen, RefundsScreen, PromotionsScreen, ReportsScreen, InsuranceScreen });
