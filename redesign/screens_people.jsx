/* PEOPLE section — Patients, Admins, Growth analytics, Family caregivers, B2B clients. */

const PATIENTS = [
  { id: 'p1', name: 'Robert Dubois', city: 'Hochelaga', bookings: 14, last: '31 mai', spend: 1042, status: 'active', bookedBy: null, plan: 'Suivi chronique' },
  { id: 'p2', name: 'Helene Caron', city: 'Westmount', bookings: 9, last: '31 mai', spend: 788, status: 'active', bookedBy: 'Sophie Caron (fille)', plan: null },
  { id: 'p3', name: 'Pierre Belanger', city: 'Verdun', bookings: 3, last: '31 mai', spend: 210, status: 'active', bookedBy: null, plan: null },
  { id: 'p4', name: 'Nicole Pelletier', city: 'Verdun', bookings: 6, last: '31 mai', spend: 432, status: 'active', bookedBy: null, plan: null },
  { id: 'p5', name: 'Andre Leblanc', city: 'Plateau', bookings: 21, last: '30 mai', spend: 1890, status: 'active', bookedBy: 'Marc Leblanc (fils)', plan: 'Post-op' },
  { id: 'p6', name: 'Suzanne Gauthier', city: 'Plateau', bookings: 11, last: '30 mai', spend: 640, status: 'active', bookedBy: null, plan: 'Diabete' },
  { id: 'p7', name: 'Michel Simard', city: 'Brossard', bookings: 2, last: '24 mai', spend: 90, status: 'inactive', bookedBy: null, plan: null },
  { id: 'p8', name: 'Diane Ouellet', city: 'Verdun', bookings: 5, last: '31 mai', spend: 288, status: 'active', bookedBy: null, plan: null },
  { id: 'p9', name: 'Claude Bedard', city: 'Rosemont', bookings: 8, last: '29 mai', spend: 512, status: 'active', bookedBy: 'CHSLD Marie-Victorin', plan: 'Palliatif' },
  { id: 'p10', name: 'Marie Lefebvre', city: 'Outremont', bookings: 4, last: '28 mai', spend: 240, status: 'active', bookedBy: null, plan: null },
];

function PatientsScreen({ lang, openPatient }) {
  const [q, setQ] = useState(''); const [f, setF] = useState('ALL'); const [sel, setSel] = useState([]);
  const rows = PATIENTS.filter((p) => (f === 'ALL' || (f === 'caregiver' ? p.bookedBy : f === 'plan' ? p.plan : p.status === f)) && p.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secPeople, 'Patients']} title="Patients"
        subtitle={lang === 'fr' ? 'CRM derive des reservations · 1 284 patients · 9 lies a un proche aidant' : 'CRM derived from bookings · 1,284 patients · 9 linked to a caregiver'}
        action={<Button variant="outline" icon="download">{lang === 'fr' ? 'Exporter' : 'Export'}</Button>} />
      <div className="mb-4"><StatStrip items={[
        { label: lang === 'fr' ? 'Patients actifs' : 'Active patients', value: '1 187', delta: '+4%', accent: '#2B4C7E', spark: SPARK.bookings },
        { label: lang === 'fr' ? 'Nouveaux (30j)' : 'New (30d)', value: '96', delta: '+18%', accent: '#45B39D', spark: SPARK.revenue },
        { label: lang === 'fr' ? 'Depense moyenne' : 'Avg lifetime spend', value: '612 $', delta: '+6%', accent: '#7EC8E3', spark: SPARK.gmv },
        { label: lang === 'fr' ? 'Avec plan de soins' : 'On a care plan', value: '214', delta: '+11%', accent: '#86BD58', spark: SPARK.completion },
      ]} /></div>
      <Card className="mb-4 p-0"><div className="flex flex-wrap items-center gap-3 p-3">
        <SearchInput value={q} onChange={setQ} placeholder={lang === 'fr' ? 'Rechercher un patient…' : 'Search patient…'} />
        <FilterPills value={f} onChange={setF} options={[
          { value: 'ALL', label: lang === 'fr' ? 'Tous' : 'All' }, { value: 'active', label: lang === 'fr' ? 'Actifs' : 'Active' },
          { value: 'caregiver', label: lang === 'fr' ? 'Proche aidant' : 'Caregiver' }, { value: 'plan', label: lang === 'fr' ? 'Plan de soins' : 'Care plan' },
        ]} />
      </div></Card>
      <DataTable selectable sel={sel} setSel={setSel} onRow={(p) => openPatient && openPatient(p.id)} columns={[
        { key: 'name', label: lang === 'fr' ? 'Patient' : 'Patient', render: (p) => (
          <div className="flex items-center gap-3"><Avatar name={p.name} size={32} /><div><p className="font-medium text-zinc-800">{p.name}</p><p className="text-[11px] text-zinc-400">{p.city}</p></div></div>) },
        { key: 'bookedBy', label: lang === 'fr' ? 'Reserve par' : 'Booked by', render: (p) => p.bookedBy ? <Tag color="#7EC8E3" dot>{p.bookedBy}</Tag> : <span className="text-[12px] text-zinc-400">{lang === 'fr' ? 'Lui-meme' : 'Self'}</span> },
        { key: 'plan', label: lang === 'fr' ? 'Plan' : 'Plan', render: (p) => p.plan ? <Tag color="#45B39D">{p.plan}</Tag> : <span className="text-zinc-300">—</span> },
        { key: 'bookings', label: lang === 'fr' ? 'Visites' : 'Visits', align: 'right' },
        { key: 'last', label: lang === 'fr' ? 'Derniere' : 'Last visit', render: (p) => <span className="text-zinc-500">{p.last}</span> },
        { key: 'spend', label: lang === 'fr' ? 'Total' : 'Lifetime', align: 'right', render: (p) => <span className="font-medium text-zinc-800">{MoneyCAD(p.spend)}</span> },
        { key: 'status', label: lang === 'fr' ? 'Statut' : 'Status', render: (p) => p.status === 'active' ? <Tag color="#45B39D" dot>{lang === 'fr' ? 'Actif' : 'Active'}</Tag> : <Tag color="#8A96A8" dot>{lang === 'fr' ? 'Inactif' : 'Inactive'}</Tag> },
      ]} rows={rows} />
      <p className="mt-3 flex items-center gap-1.5 text-[12px] text-zinc-400"><Icon name="heartPulse" className="h-3.5 w-3.5" />{lang === 'fr' ? 'La colonne « Reserve par » prepare l\'acces proche aidant ; l\'onglet detail patient accueillera la chronologie de sante et les photos de plaies (sous consentement Loi 25).' : '"Booked by" pre-wires family-caregiver access; the patient-detail tab will host the health timeline and wound photos (Law 25 consent-gated).'}</p>
    </div>
  );
}

const ADMINS = [
  { id: 'a1', name: 'Camille Dubois', email: 'camille@mobisoins.com', role: 'Super admin', last: 'En ligne', mfa: true, status: 'active' },
  { id: 'a2', name: 'Yanick Tremblay', email: 'yanick@mobisoins.com', role: 'Ops', last: 'il y a 5 min', mfa: true, status: 'active' },
  { id: 'a3', name: 'Priya Nair', email: 'priya@mobisoins.com', role: 'Finance', last: 'il y a 2 h', mfa: true, status: 'active' },
  { id: 'a4', name: 'Marc-Andre Roy', email: 'marc@mobisoins.com', role: 'Support', last: 'il y a 1 j', mfa: false, status: 'active' },
  { id: 'a5', name: 'Lea Fontaine', email: 'lea@mobisoins.com', role: 'Conformite', last: 'il y a 3 j', mfa: true, status: 'active' },
  { id: 'a6', name: 'David Cohen', email: 'david@mobisoins.com', role: 'Ops', last: '—', mfa: false, status: 'disabled' },
];
const ROLE_COLOR = { 'Super admin': '#2B4C7E', Ops: '#45B39D', Finance: '#7EC8E3', Support: '#86BD58', Conformite: '#E79871' };

function AdminsScreen({ lang }) {
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secPeople, 'Admins']} title="Admins"
        subtitle={lang === 'fr' ? '6 comptes · 4 avec MFA actif · roles et permissions' : '6 accounts · 4 with MFA on · roles and permissions'}
        action={<Button variant="primary" icon="plus">{lang === 'fr' ? 'Inviter un admin' : 'Invite admin'}</Button>} />
      <DataTable columns={[
        { key: 'name', label: 'Admin', render: (a) => <div className="flex items-center gap-3"><Avatar name={a.name} size={32} /><div><p className="font-medium text-zinc-800">{a.name}</p><p className="text-[11px] text-zinc-400">{a.email}</p></div></div> },
        { key: 'role', label: lang === 'fr' ? 'Role' : 'Role', render: (a) => <Tag color={ROLE_COLOR[a.role]} dot>{a.role}</Tag> },
        { key: 'mfa', label: 'MFA', render: (a) => a.mfa ? <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#1F7A4D]"><Icon name="shieldCheck" className="h-3.5 w-3.5" />{lang === 'fr' ? 'Actif' : 'On'}</span> : <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#B25E00]"><Icon name="alertTriangle" className="h-3.5 w-3.5" />{lang === 'fr' ? 'Inactif' : 'Off'}</span> },
        { key: 'last', label: lang === 'fr' ? 'Activite' : 'Last active', render: (a) => <span className={cx('text-[12px]', a.last === 'En ligne' ? 'font-medium text-[#1F7A4D]' : 'text-zinc-500')}>{a.last}</span> },
        { key: 'status', label: lang === 'fr' ? 'Statut' : 'Status', render: (a) => a.status === 'active' ? <Tag color="#45B39D" dot>{lang === 'fr' ? 'Actif' : 'Active'}</Tag> : <Tag color="#8A96A8" dot>{lang === 'fr' ? 'Desactive' : 'Disabled'}</Tag> },
        { key: 'act', label: '', align: 'right', render: () => <button className="grid h-7 w-7 place-items-center rounded-md text-zinc-400 hover:bg-zinc-100"><Icon name="moreHorizontal" className="h-4 w-4" /></button> },
      ]} rows={ADMINS} />
    </div>
  );
}

function AnalyticsScreen({ lang }) {
  const months = ['Déc', 'Jan', 'Fév', 'Mar', 'Avr', 'Mai'];
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secOverview, lang === 'fr' ? 'Analytique de croissance' : 'Growth analytics']}
        title={lang === 'fr' ? 'Analytique de croissance' : 'Growth analytics'}
        subtitle={lang === 'fr' ? 'Tendances du reseau, cohortes et mix de services.' : 'Network trends, cohorts and service mix.'}
        action={<PillToggle size="sm" value="6m" onChange={() => {}} options={[{ value: '3m', label: '3m' }, { value: '6m', label: '6m' }, { value: '12m', label: '12m' }]} />} />
      <div className="mb-4"><StatStrip items={[
        { label: 'GMV (6 mois)', value: '248 k$', delta: '+32%', accent: '#45B39D', spark: SPARK.gmv },
        { label: lang === 'fr' ? 'Reservations' : 'Bookings', value: '4 218', delta: '+27%', accent: '#2B4C7E', spark: SPARK.bookings },
        { label: lang === 'fr' ? 'Retention 90j' : '90d retention', value: '68%', delta: '+5 pts', accent: '#7EC8E3', spark: SPARK.completion },
        { label: lang === 'fr' ? 'Nouv. infirmieres' : 'New nurses', value: '38', delta: '+12', accent: '#86BD58', spark: SPARK.revenue },
      ]} /></div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between"><div><h3 className="text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Reservations par mois' : 'Bookings per month'}</h3><p className="text-[13px] text-zinc-500">{lang === 'fr' ? 'Terminees vs annulees' : 'Completed vs cancelled'}</p></div>
            <div className="flex gap-3 text-[11px]"><span className="flex items-center gap-1.5 text-zinc-500"><span className="h-2 w-2 rounded-full bg-brand-mint" />{lang === 'fr' ? 'Terminees' : 'Completed'}</span><span className="flex items-center gap-1.5 text-zinc-500"><span className="h-2 w-2 rounded-full bg-brand-peach" />{lang === 'fr' ? 'Annulees' : 'Cancelled'}</span></div></div>
          <AreaGradient lang={lang} height={224} stacked labels={months}
            series={[
              { name: { fr: 'Terminees', en: 'Completed' }, color: '#45B39D', data: [400, 480, 520, 600, 680, 820] },
              { name: { fr: 'Annulees', en: 'Cancelled' }, color: '#E79871', data: [20, 30, 40, 40, 40, 48] },
            ]} />
        </Card>
        <Card className="flex flex-col items-center p-5">
          <h3 className="mb-4 self-start text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Mix de services' : 'Service mix'}</h3>
          <InteractiveDonut lang={lang} segments={[
            { fr: 'Soins infirmiers', en: 'Nursing care', value: 34, color: '#2B4C7E' },
            { fr: 'Vaccination', en: 'Vaccination', value: 26, color: '#45B39D' },
            { fr: 'Prelevements', en: 'Lab sampling', value: 22, color: '#7EC8E3' },
            { fr: 'Soins de plaies', en: 'Wound care', value: 18, color: '#86BD58' },
          ]} />
        </Card>
      </div>
      <Card className="mt-4 p-5">
        <h3 className="mb-3 text-[15px] font-semibold text-zinc-900">{lang === 'fr' ? 'Demande par region' : 'Demand by region'}</h3>
        <div className="space-y-2.5">
          {[['Montreal', 62, '#2B4C7E'], ['Laval', 14, '#45B39D'], ['Longueuil', 12, '#7EC8E3'], ['Rive-Sud', 8, '#86BD58'], ['Gatineau', 4, '#E79871']].map((r) => (
            <div key={r[0]} className="flex items-center gap-3"><span className="w-24 text-[13px] text-zinc-600">{r[0]}</span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-zinc-100"><div className="h-full rounded-full" style={{ width: r[1] + '%', background: r[2] }} /></div>
              <span className="w-10 text-right text-[12px] font-medium tabular-nums text-zinc-600">{r[1]}%</span></div>
          ))}
        </div>
      </Card>
    </div>
  );
}

const CAREGIVERS = [
  { id: 'c1', caregiver: 'Sophie Caron', rel: 'Fille', patient: 'Helene Caron', since: 'Mars 2026', receipts: true },
  { id: 'c2', caregiver: 'Marc Leblanc', rel: 'Fils', patient: 'Andre Leblanc', since: 'Janv 2026', receipts: true },
  { id: 'c3', caregiver: 'Julie Bedard', rel: 'Niece', patient: 'Claude Bedard', since: 'Avr 2026', receipts: false },
];
function CaregiversScreen({ lang }) {
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secPeople, lang === 'fr' ? 'Proches aidants' : 'Family caregivers']}
        title={lang === 'fr' ? 'Proches aidants' : 'Family caregivers'}
        subtitle={lang === 'fr' ? 'Comptes lies « reserve par / pour » · recus et notifications.' : 'Linked "booked by / for" accounts · receipts and notifications.'} />
      <DataTable columns={[
        { key: 'caregiver', label: lang === 'fr' ? 'Proche aidant' : 'Caregiver', render: (c) => <div className="flex items-center gap-3"><Avatar name={c.caregiver} size={32} /><div><p className="font-medium text-zinc-800">{c.caregiver}</p><p className="text-[11px] text-zinc-400">{c.rel}</p></div></div> },
        { key: 'patient', label: lang === 'fr' ? 'Reserve pour' : 'Books for', render: (c) => <Tag color="#7EC8E3" dot>{c.patient}</Tag> },
        { key: 'since', label: lang === 'fr' ? 'Depuis' : 'Since', render: (c) => <span className="text-zinc-500">{c.since}</span> },
        { key: 'receipts', label: lang === 'fr' ? 'Recus' : 'Receipts', render: (c) => c.receipts ? <Icon name="check" className="h-4 w-4 text-brand-mint" strokeWidth={2.5} /> : <span className="text-zinc-300">—</span> },
      ]} rows={CAREGIVERS} />
    </div>
  );
}

const B2B = [
  { id: 'cl1', name: 'CHSLD Marie-Victorin', type: 'CHSLD', residents: 84, monthly: 12400, status: 'active' },
  { id: 'cl2', name: 'Clinique Privee Rosemont', type: 'Clinique', residents: 0, monthly: 5200, status: 'active' },
  { id: 'cl3', name: 'Residence Le Bellevue', type: 'Residence', residents: 132, monthly: 18600, status: 'active' },
  { id: 'cl4', name: 'Groupe Sante Verdun', type: 'Clinique', residents: 0, monthly: 0, status: 'pending' },
];
function B2BScreen({ lang }) {
  return (
    <div>
      <PageHeader breadcrumbs={['MobiSoins', STRINGS[lang].secPeople, lang === 'fr' ? 'Clients B2B' : 'B2B clients']}
        title={lang === 'fr' ? 'Clients B2B' : 'B2B clients'}
        subtitle={lang === 'fr' ? 'Cliniques et CHSLD qui reservent en lot · facturation consolidee.' : 'Clinics and care facilities booking in bulk · consolidated billing.'}
        action={<Button variant="primary" icon="plus">{lang === 'fr' ? 'Nouveau client' : 'New client'}</Button>} />
      <div className="mb-4"><StatStrip items={[
        { label: lang === 'fr' ? 'Clients actifs' : 'Active clients', value: '3', accent: '#2B4C7E' },
        { label: lang === 'fr' ? 'Residents couverts' : 'Residents covered', value: '216', accent: '#45B39D' },
        { label: lang === 'fr' ? 'Revenu mensuel' : 'Monthly revenue', value: '36,2 k$', delta: '+9%', accent: '#7EC8E3' },
        { label: lang === 'fr' ? 'En attente' : 'Pending', value: '1', accent: '#FF9A01' },
      ]} /></div>
      <DataTable onRow={() => {}} columns={[
        { key: 'name', label: 'Client', render: (c) => <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-navy/8 text-brand-navy"><Icon name="building" className="h-4 w-4" /></span><div><p className="font-medium text-zinc-800">{c.name}</p><p className="text-[11px] text-zinc-400">{c.type}</p></div></div> },
        { key: 'residents', label: lang === 'fr' ? 'Residents' : 'Residents', align: 'right', render: (c) => c.residents || '—' },
        { key: 'monthly', label: lang === 'fr' ? 'Revenu / mois' : 'Revenue / mo', align: 'right', render: (c) => <span className="font-medium text-zinc-800">{c.monthly ? MoneyCAD(c.monthly) : '—'}</span> },
        { key: 'status', label: lang === 'fr' ? 'Statut' : 'Status', render: (c) => c.status === 'active' ? <Tag color="#45B39D" dot>{lang === 'fr' ? 'Actif' : 'Active'}</Tag> : <Tag color="#FF9A01" dot>{lang === 'fr' ? 'En attente' : 'Pending'}</Tag> },
      ]} rows={B2B} />
    </div>
  );
}

window.PATIENTS = PATIENTS;
Object.assign(window, { PatientsScreen, AdminsScreen, AnalyticsScreen, CaregiversScreen, B2BScreen });
