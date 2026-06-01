/* Shared primitives — Linear/Vercel-grade polish on the MobiSoins palette. Tailwind classes. */
const { useState, useEffect, useRef, useMemo, useCallback } = React;

function cx(...a) { return a.filter(Boolean).join(' '); }

// ---------- Avatar ----------
function Avatar({ src, name, size = 36, ring }) {
  const initials = (name || '').split(' ').map((p) => p[0]).slice(0, 2).join('');
  src = (src && window.__assetMap && window.__assetMap[src]) || src;
  return (
    <span
      className="relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-brand-skyTint text-brand-navy font-semibold uppercase"
      style={{ width: size, height: size, fontSize: size * 0.34, boxShadow: ring ? `0 0 0 2px ${ring}` : undefined }}
    >
      {src ? <img src={src} alt="" className="h-full w-full object-cover" /> : <span>{initials}</span>}
    </span>
  );
}

// ---------- Card ----------
function Card({ className = '', children, ...rest }) {
  return (
    <div className={cx('rounded-xl border border-[#DCE1E9] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-all duration-200 hover:border-[#C7D0DD] hover:shadow-[0_6px_20px_-6px_rgba(16,24,40,0.10)]', className)} {...rest}>
      {children}
    </div>
  );
}

// ---------- Button ----------
const BTN = {
  primary: 'bg-brand-mint text-white shadow-[0_1px_2px_rgba(20,83,72,0.28),inset_0_1px_0_rgba(255,255,255,0.18)] hover:bg-brand-mintPressed',
  navy: 'bg-brand-navy text-white shadow-[0_1px_2px_rgba(11,30,63,0.28),inset_0_1px_0_rgba(255,255,255,0.12)] hover:bg-brand-navyDark',
  outline: 'border border-zinc-200 bg-white text-zinc-700 shadow-[0_1px_2px_rgba(16,24,40,0.04)] hover:bg-zinc-50 hover:border-zinc-300',
  ghost: 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900',
  danger: 'bg-[#FF183F] text-white shadow-[0_1px_2px_rgba(176,16,46,0.3),inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-[#d4102f]',
  dangerSoft: 'border border-[#f5b9c4] bg-[#FCE4E8] text-[#B0102E] hover:bg-[#f9d3da]',
  successSoft: 'border border-[#aee0cd] bg-brand-mintSurface text-[#1F7A4D] hover:bg-[#cfeee2]',
};
const BTN_SIZE = { sm: 'h-8 px-3 text-[13px] gap-1.5', md: 'h-9 px-3.5 text-sm gap-2', lg: 'h-10 px-5 text-sm gap-2' };
function Button({ variant = 'primary', size = 'md', icon, iconRight, className = '', children, ...rest }) {
  return (
    <button
      className={cx('inline-flex items-center justify-center rounded-md font-medium transition-all duration-150 whitespace-nowrap active:translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint/50 disabled:opacity-50 disabled:pointer-events-none', BTN[variant], BTN_SIZE[size], className)}
      {...rest}
    >
      {icon && <Icon name={icon} className="h-4 w-4" />}
      {children}
      {iconRight && <Icon name={iconRight} className="h-4 w-4" />}
    </button>
  );
}

// ---------- Eyebrow / section label ----------
function Eyebrow({ children, className = '' }) {
  return <p className={cx('text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400', className)}>{children}</p>;
}

// ---------- Status badge ----------
function StatusBadge({ status, lang = 'fr', dot = true }) {
  const c = STATUS_COLOR[status]; const label = (STATUS_LABEL[lang] || STATUS_LABEL.fr)[status] || status;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium" style={{ background: c.bg, color: c.text }}>
      {dot && <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.dot }} />}
      {label}
    </span>
  );
}

function VerifBadge({ status, lang = 'fr' }) {
  const map = {
    PENDING: { bg: '#FFF3E0', text: '#B25E00', dot: '#FF9A01', fr: 'En attente', en: 'Pending' },
    APPROVED: { bg: '#DEF2EC', text: '#0E4913', dot: '#45B39D', fr: 'Approuvee', en: 'Approved' },
    REJECTED: { bg: '#FCE4E8', text: '#B0102E', dot: '#FF183F', fr: 'Refusee', en: 'Rejected' },
  };
  const c = map[status];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium" style={{ background: c.bg, color: c.text }}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.dot }} />{c[lang]}
    </span>
  );
}

// ---------- Sparkline ----------
function Sparkline({ data, color = '#45B39D', width = 96, height = 32, fill = true, stretch = false, className = '' }) {
  const min = Math.min(...data), max = Math.max(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => [i / (data.length - 1) * width, height - ((v - min) / span) * (height - 4) - 2]);
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const area = `${line} L${width},${height} L0,${height} Z`;
  const gid = useMemo(() => 'sg' + Math.random().toString(36).slice(2, 8), []);
  return (
    <svg width={stretch ? '100%' : width} height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio={stretch ? 'none' : 'xMidYMid meet'} className={cx('overflow-visible', className)}>
      {fill && (
        <>
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.20" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill={`url(#${gid})`} />
        </>
      )}
      <path d={line} fill="none" stroke={color} strokeWidth={stretch ? 2.2 : 1.75} strokeLinecap="round" strokeLinejoin="round" vectorEffect={stretch ? 'non-scaling-stroke' : undefined} />
      {!stretch && <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="2.2" fill={color} />}
    </svg>
  );
}

// ---------- KPI card ----------
function KpiCard({ label, value, delta, deltaDir = 'up', spark, sparkColor = '#45B39D', accent = '#45B39D' }) {
  return (
    <Card className="group flex flex-col overflow-hidden p-0">
      <div className="flex items-start justify-between gap-3 p-5 pb-2.5">
        <div className="min-w-0">
          <Eyebrow>{label}</Eyebrow>
          <div className="mt-2.5 text-[30px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-zinc-900">{value}</div>
        </div>
        {delta && (
          <span className={cx('inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold', deltaDir === 'up' ? 'bg-brand-mintSurface text-[#1F7A4D]' : 'bg-[#FCE4E8] text-[#B0102E]')}>
            <Icon name={deltaDir === 'up' ? 'trendingUp' : 'trendingDown'} className="h-3 w-3" />{delta}
          </span>
        )}
      </div>
      {spark
        ? <div className="mt-1 -mb-px"><Sparkline data={spark} color={sparkColor} width={400} height={42} stretch fill className="block w-full" /></div>
        : <div className="h-4" />}
    </Card>
  );
}

// ---------- Empty state ----------
function EmptyState({ icon = 'inbox', title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-brand-mintSurface text-brand-mint">
        <Icon name={icon} className="h-6 w-6" strokeWidth={2} />
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-semibold text-zinc-900">{title}</h3>
        {description && <p className="mx-auto max-w-sm text-xs text-zinc-500">{description}</p>}
      </div>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

// ---------- Page header ----------
function PageHeader({ breadcrumbs, title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200/60 pb-5">
      <div className="min-w-0">
        {breadcrumbs && (
          <nav className="mb-2.5 flex flex-wrap items-center gap-1.5 text-[12px] text-zinc-400">
            <Icon name="layoutDashboard" className="h-3.5 w-3.5 text-zinc-300" />
            {breadcrumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <Icon name="chevronRight" className="h-3 w-3 text-zinc-300" />}
                <span className={i === breadcrumbs.length - 1 ? 'font-medium text-zinc-600' : 'text-zinc-400'}>{c}</span>
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-[27px] font-semibold leading-tight tracking-[-0.025em] text-zinc-900">{title}</h1>
        {subtitle && <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-500">{subtitle}</p>}
      </div>
      {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
    </div>
  );
}

// ---------- Pill toggle (segmented) ----------
function PillToggle({ options, value, onChange, size = 'md' }) {
  const h = size === 'sm' ? 'h-7 text-[12px]' : 'h-8 text-[13px]';
  return (
    <div className={cx('inline-flex items-center gap-0.5 rounded-full border border-zinc-200 bg-zinc-50 p-0.5', h)}>
      {options.map((o) => (
        <button key={o.value} onClick={() => onChange(o.value)}
          className={cx('inline-flex h-full items-center gap-1.5 rounded-full px-3 font-medium transition-colors',
            value === o.value ? 'bg-white text-zinc-900 shadow-soft' : 'text-zinc-500 hover:text-zinc-800')}>
          {o.icon && <Icon name={o.icon} className="h-3.5 w-3.5" />}{o.label}
        </button>
      ))}
    </div>
  );
}

// ---------- Switch ----------
function Switch({ checked, onChange }) {
  return (
    <button onClick={() => onChange(!checked)}
      className={cx('relative h-5 w-9 rounded-full transition-colors', checked ? 'bg-brand-mint' : 'bg-zinc-300')}>
      <span className={cx('absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all', checked ? 'left-4' : 'left-0.5')} />
    </button>
  );
}

// ---------- Online dot ----------
function OnlineDot({ online }) {
  return <span className={cx('inline-block h-2.5 w-2.5 rounded-full', online ? 'bg-brand-mint' : 'bg-zinc-300')}
    style={online ? { boxShadow: '0 0 0 3px rgba(69,179,157,0.18)' } : undefined} />;
}

Object.assign(window, { useState, useEffect, useRef, useMemo, useCallback, cx, Avatar, Card, Button, Eyebrow, StatusBadge, VerifBadge, Sparkline, KpiCard, EmptyState, PageHeader, PillToggle, Switch, OnlineDot });
