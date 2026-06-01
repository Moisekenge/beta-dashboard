/* Verification queue — the #1 admin workflow.
   Split: pending list (left) + document viewer & approve/reject (right). Fully keyboard-driven. */

const DOC_TYPES = [
  { id: 'idFront', icon: 'idCard', fr: "Piece d'identite — recto", en: 'ID — front' },
  { id: 'idBack', icon: 'idCard', fr: "Piece d'identite — verso", en: 'ID — back' },
  { id: 'oiiq', icon: 'fileCheck', fr: 'Diplome OIIQ', en: 'OIIQ diploma' },
  { id: 'selfie', icon: 'camera', fr: 'Selfie de verification', en: 'Verification selfie' },
];

function DocPlaceholder({ type, lang, flagged }) {
  // A stylized scanned-document placeholder (no real PII available).
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-[#f4f6f9]"
      style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(11,30,63,0.05) 1px, transparent 0)', backgroundSize: '22px 22px' }}>
      <div className="w-[78%] max-w-md rotate-[-1deg] rounded-lg border border-zinc-200 bg-white p-5 shadow-card">
        <div className="flex items-center gap-3 border-b border-zinc-100 pb-3">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-brand-navy/8 text-brand-navy"><Icon name={type.icon} className="h-5 w-5" /></span>
          <div className="flex-1">
            <p className="text-[13px] font-semibold text-zinc-800">{type[lang]}</p>
            <p className="text-[11px] text-zinc-400">{lang === 'fr' ? 'Document televerse · 30 mai 2026' : 'Uploaded · May 30, 2026'}</p>
          </div>
          <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-zinc-400">JPEG</span>
        </div>
        <div className="space-y-2 py-4">
          {[88, 64, 75, 52].map((w, i) => <div key={i} className="h-2.5 rounded-full bg-zinc-100" style={{ width: w + '%' }} />)}
        </div>
        <div className="flex items-end justify-between">
          <div className="space-y-1.5">
            <div className="h-2 w-24 rounded-full bg-zinc-100" />
            <div className="h-2 w-16 rounded-full bg-zinc-100" />
          </div>
          {type.id === 'selfie'
            ? <div className="h-16 w-16 rounded-full bg-gradient-to-br from-brand-skyTint to-brand-mintSurface" />
            : <div className="grid h-12 w-12 place-items-center rounded bg-zinc-100"><Icon name="idCard" className="h-6 w-6 text-zinc-300" /></div>}
        </div>
      </div>
      {flagged && type.id === 'oiiq' && (
        <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-[#FCE4E8] px-2.5 py-1 text-[11px] font-medium text-[#B0102E] shadow-soft">
          <Icon name="alertTriangle" className="h-3.5 w-3.5" />{lang === 'fr' ? 'Signale : illisible' : 'Flagged: illegible'}
        </div>
      )}
    </div>
  );
}

function VerificationScreen({ lang }) {
  const initial = NURSES.filter((n) => n.status === 'PENDING');
  const [queue, setQueue] = useState(initial.map((n) => n.id));
  const [decided, setDecided] = useState({}); // id -> 'APPROVED'|'REJECTED'
  const [sel, setSel] = useState(initial[0]?.id);
  const [doc, setDoc] = useState('idFront');
  const [rejectOpen, setRejectOpen] = useState(false);

  const list = queue.map((id) => NURSES.find((n) => n.id === id));
  const nurse = NURSES.find((n) => n.id === sel);
  const idx = queue.indexOf(sel);

  const move = useCallback((dir) => {
    if (!queue.length) return;
    const ni = Math.max(0, Math.min(queue.length - 1, idx + dir));
    setSel(queue[ni]); setDoc('idFront');
  }, [idx, queue]);

  const decide = useCallback((verdict) => {
    if (!sel) return;
    const n = NURSES.find((x) => x.id === sel);
    if (window.toast) toast({ type: verdict === 'APPROVED' ? 'success' : 'warn', title: (n ? n.firstName + ' ' + n.lastName + ' ' : '') + (verdict === 'APPROVED' ? (lang === 'fr' ? 'approuvee' : 'approved') : (lang === 'fr' ? 'refusee' : 'rejected')), desc: lang === 'fr' ? 'Action auditee (Loi 25)' : 'Action audit-logged (Law 25)' });
    setDecided((d) => ({ ...d, [sel]: verdict }));
    setQueue((q) => {
      const ni = q.indexOf(sel);
      const next = q.filter((x) => x !== sel);
      const newSel = next[Math.min(ni, next.length - 1)];
      setSel(newSel); setDoc('idFront');
      return next;
    });
    setRejectOpen(false);
  }, [sel]);

  useEffect(() => {
    const h = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowDown' || e.key === 'j') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp' || e.key === 'k') { e.preventDefault(); move(-1); }
      else if (e.key === 'a') { e.preventDefault(); decide('APPROVED'); }
      else if (e.key === 'r') { e.preventDefault(); setRejectOpen(true); }
      else if (['1', '2', '3', '4'].includes(e.key)) { setDoc(DOC_TYPES[+e.key - 1].id); }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [move, decide]);

  const docType = DOC_TYPES.find((d) => d.id === doc);

  return (
    <div>
      <PageHeader
        breadcrumbs={['MobiSoins', STRINGS[lang].secPeople, lang === 'fr' ? 'File de verification' : 'Verification queue']}
        title={lang === 'fr' ? 'File de verification' : 'Verification queue'}
        subtitle={lang === 'fr' ? 'Examinez les documents et la licence OIIQ, puis approuvez ou refusez.' : 'Review documents and OIIQ license, then approve or reject.'}
        action={<div className="hidden items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-[12px] text-zinc-500 lg:flex">
          <Icon name="keyboard" className="h-4 w-4 text-zinc-400" />
          <Kbd>J</Kbd><Kbd>K</Kbd> {lang === 'fr' ? 'naviguer' : 'navigate'} <span className="mx-1 text-zinc-300">·</span> <Kbd>A</Kbd> {lang === 'fr' ? 'approuver' : 'approve'} <span className="mx-1 text-zinc-300">·</span> <Kbd>R</Kbd> {lang === 'fr' ? 'refuser' : 'reject'}
        </div>}
      />

      <div className="vq-split">
        {/* LEFT — queue list */}
        <Card className="flex flex-col overflow-hidden p-0" style={{ maxHeight: 'calc(100vh - 220px)' }}>
          <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-semibold text-zinc-700">{lang === 'fr' ? 'En attente' : 'Pending'}</span>
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand-mint px-1.5 text-[11px] font-bold text-white">{queue.length}</span>
            </div>
            <button className="grid h-7 w-7 place-items-center rounded-md text-zinc-400 hover:bg-zinc-100"><Icon name="filter" className="h-4 w-4" /></button>
          </div>
          <ul className="flex-1 overflow-y-auto p-2">
            {list.length === 0 && <EmptyState icon="checkCheck" title={lang === 'fr' ? 'File vide' : 'Queue cleared'} description={lang === 'fr' ? 'Toutes les verifications sont traitees.' : 'All verifications processed.'} />}
            {list.map((n) => {
              const active = n.id === sel;
              return (
                <li key={n.id}>
                  <button onClick={() => { setSel(n.id); setDoc('idFront'); }}
                    className={cx('relative flex w-full items-center gap-3 rounded-lg px-2.5 py-2.5 text-left transition-colors', active ? 'bg-brand-skyTint' : 'hover:bg-zinc-50')}>
                    {active && <span className="absolute left-0 top-1/2 h-7 w-[3px] -translate-y-1/2 rounded-full bg-brand-navy" />}
                    <Avatar src={n.avatar} name={n.firstName + ' ' + n.lastName} size={38} ring={n.flagged ? '#FF183F' : undefined} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium text-zinc-800">{n.firstName} {n.lastName}</p>
                      <p className="truncate text-[11px] text-zinc-400">OIIQ {n.oiiq} · {n.exp} {lang === 'fr' ? 'ans exp.' : 'yrs exp.'}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[10px] text-zinc-400">{n.id === 'n1' ? '2h' : n.id === 'n2' ? '4h' : '1j'}</span>
                      {n.flagged && <Icon name="alertTriangle" className="h-3.5 w-3.5 text-[#FF183F]" />}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>

        {/* RIGHT — document viewer + controls */}
        {nurse ? (
          <div className="flex min-w-0 flex-col gap-4">
            <Card className="p-5">
              <div className="flex flex-wrap items-center gap-4">
                <Avatar src={nurse.avatar} name={nurse.firstName + ' ' + nurse.lastName} size={56} ring={nurse.flagged ? '#FF183F' : undefined} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold text-zinc-900">{nurse.firstName} {nurse.lastName}</h2>
                    <VerifBadge status="PENDING" lang={lang} />
                    {nurse.flagged && <span className="inline-flex items-center gap-1 rounded-full bg-[#FCE4E8] px-2 py-0.5 text-[11px] font-medium text-[#B0102E]"><Icon name="shieldAlert" className="h-3 w-3" />{nurse.flagReason}</span>}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-zinc-500">
                    <span>OIIQ {nurse.oiiq}</span><span className="text-zinc-300">·</span>
                    <span>{nurse.exp} {lang === 'fr' ? 'ans d\'experience' : 'yrs experience'}</span><span className="text-zinc-300">·</span>
                    <span>{nurse.address}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {nurse.expertises.map((e) => <span key={e} className="rounded-full bg-brand-skyTint px-2 py-0.5 text-[11px] font-medium text-brand-navy">{e}</span>)}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="dangerSoft" size="lg" icon="x" onClick={() => setRejectOpen(true)}>{STRINGS[lang].reject} <Kbd dark>R</Kbd></Button>
                  <Button variant="primary" size="lg" icon="check" onClick={() => decide('APPROVED')}>{STRINGS[lang].approve} <Kbd dark>A</Kbd></Button>
                </div>
              </div>
            </Card>

            <div className="vq-docs">
              <Card className="flex min-w-0 flex-col p-3">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex flex-wrap gap-1">
                    {DOC_TYPES.map((d, i) => (
                      <button key={d.id} onClick={() => setDoc(d.id)}
                        className={cx('inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12px] font-medium transition-colors', doc === d.id ? 'bg-brand-navy text-white' : 'text-zinc-500 hover:bg-zinc-100')}>
                        <Icon name={d.icon} className="h-3.5 w-3.5" />{d[lang]}<span className={cx('ml-0.5 rounded px-1 text-[10px]', doc === d.id ? 'bg-white/20' : 'bg-zinc-100')}>{i + 1}</span>
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="grid h-7 w-7 place-items-center rounded-md text-zinc-400 hover:bg-zinc-100"><Icon name="zoomIn" className="h-4 w-4" /></button>
                    <button className="grid h-7 w-7 place-items-center rounded-md text-zinc-400 hover:bg-zinc-100"><Icon name="rotateCw" className="h-4 w-4" /></button>
                    <button className="grid h-7 w-7 place-items-center rounded-md text-zinc-400 hover:bg-zinc-100"><Icon name="externalLink" className="h-4 w-4" /></button>
                  </div>
                </div>
                <div className="min-h-[360px] flex-1"><DocPlaceholder type={docType} lang={lang} flagged={nurse.flagged} /></div>
              </Card>

              <Card className="p-4">
                <h4 className="mb-3 text-[13px] font-semibold text-zinc-700">{lang === 'fr' ? 'Liste de controle' : 'Checklist'}</h4>
                <ul className="space-y-2.5">
                  {[
                    { fr: 'Identite lisible et valide', en: 'ID legible & valid', ok: true },
                    { fr: 'Nom = licence OIIQ', en: 'Name matches OIIQ', ok: true },
                    { fr: 'Licence OIIQ active', en: 'OIIQ license active', ok: !nurse.flagged },
                    { fr: 'Selfie = piece d\'identite', en: 'Selfie matches ID', ok: true },
                    { fr: 'Aucun antecedent', en: 'No prior flags', ok: !nurse.flagged },
                  ].map((c, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-[13px]">
                      <span className={cx('grid h-5 w-5 place-items-center rounded-full', c.ok ? 'bg-brand-mintSurface text-brand-mint' : 'bg-[#FCE4E8] text-[#B0102E]')}>
                        <Icon name={c.ok ? 'check' : 'x'} className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                      <span className={c.ok ? 'text-zinc-700' : 'text-[#B0102E]'}>{c[lang]}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 rounded-lg bg-zinc-50 p-3 text-[12px] text-zinc-500">
                  <p className="font-medium text-zinc-600">{lang === 'fr' ? 'Verification automatique' : 'Auto-check'}</p>
                  <p className="mt-1">{lang === 'fr' ? 'Licence validee via le registre OIIQ.' : 'License validated against OIIQ registry.'}</p>
                </div>
              </Card>
            </div>
          </div>
        ) : (
          <Card><EmptyState icon="checkCheck" title={lang === 'fr' ? 'File vide' : 'Queue cleared'} description={lang === 'fr' ? 'Toutes les verifications du jour sont traitees. Beau travail.' : 'All verifications processed. Nice work.'} /></Card>
        )}
      </div>

      {/* Reject dialog */}
      {rejectOpen && nurse && (
        <RejectDialog lang={lang} nurse={nurse} onClose={() => setRejectOpen(false)} onConfirm={() => decide('REJECTED')} />
      )}
    </div>
  );
}

function Kbd({ children, dark }) {
  return <kbd className={cx('inline-grid h-[18px] min-w-[18px] place-items-center rounded border px-1 text-[10px] font-semibold', dark ? 'border-white/30 bg-white/15 text-white' : 'border-zinc-200 bg-zinc-50 text-zinc-500')}>{children}</kbd>;
}

function RejectDialog({ lang, nurse, onClose, onConfirm }) {
  const [reason, setReason] = useState('');
  const reasons = lang === 'fr'
    ? ['Licence OIIQ non valide', 'Documents illisibles', 'Identite non confirmee', 'Selfie ne correspond pas', 'Autre']
    : ['OIIQ license invalid', 'Documents illegible', 'Identity not confirmed', 'Selfie mismatch', 'Other'];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" onClick={onClose}>
      <div className="absolute inset-0 bg-[#0b1e3f]/30 backdrop-blur-[2px]" />
      <Card className="relative w-full max-w-md p-5" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-base font-semibold text-zinc-900">{lang === 'fr' ? 'Refuser' : 'Reject'} {nurse.firstName} {nurse.lastName}</h3>
        <p className="mt-1 text-[13px] text-zinc-500">{lang === 'fr' ? "L'infirmiere recevra le motif par courriel. Action auditee (Loi 25)." : 'The nurse will receive the reason by email. Action is audit-logged (Law 25).'}</p>
        <div className="mt-4 space-y-1.5">
          {reasons.map((r) => (
            <button key={r} onClick={() => setReason(r)} className={cx('flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-[13px] transition-colors', reason === r ? 'border-brand-navy bg-brand-skyTint text-zinc-900' : 'border-zinc-200 text-zinc-600 hover:bg-zinc-50')}>
              <span className={cx('grid h-4 w-4 place-items-center rounded-full border', reason === r ? 'border-brand-navy bg-brand-navy' : 'border-zinc-300')}>{reason === r && <span className="h-1.5 w-1.5 rounded-full bg-white" />}</span>
              {r}
            </button>
          ))}
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>{lang === 'fr' ? 'Annuler' : 'Cancel'}</Button>
          <Button variant="danger" icon="x" disabled={!reason} onClick={onConfirm}>{lang === 'fr' ? 'Confirmer le refus' : 'Confirm reject'}</Button>
        </div>
      </Card>
    </div>
  );
}

Object.assign(window, { VerificationScreen, Kbd });
