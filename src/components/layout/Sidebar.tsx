'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  Activity,
  AlertTriangle,
  Bell,
  BellRing,
  Briefcase,
  CalendarCheck,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  FileBarChart,
  FileText,
  FileWarning,
  Folder,
  Inbox,
  Key,
  LayoutDashboard,
  LifeBuoy,
  Map,
  MessageSquare,
  Receipt,
  ScrollText,
  Settings,
  ShieldCheck,
  Star,
  Stethoscope,
  Sparkles,
  Tag,
  Undo2,
  Users,
  UserCog,
  Wallet,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Leaf {
  type: 'leaf';
  href: string;
  label: string;
  Icon?: React.ComponentType<{ className?: string }>;
}

interface Group {
  type: 'group';
  id: string;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  children: Leaf[];
}

interface SectionTitle {
  type: 'title';
  id: string;
  label: string;
}

type Item = Leaf | Group | SectionTitle;

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

function useNavItems(): Item[] {
  const tNav = useTranslations('nav');

  return [
    { type: 'title', id: 'menu', label: tNav('sectionMenu') },
    {
      type: 'group',
      id: 'dashboards',
      label: tNav('dashboards'),
      Icon: LayoutDashboard,
      children: [
        { type: 'leaf', href: '/', label: tNav('dashOverview') },
        { type: 'leaf', href: '/dashboards/saas', label: tNav('dashSaas') },
        { type: 'leaf', href: '/dashboards/payments', label: tNav('dashPayments') },
        { type: 'leaf', href: '/dashboards/announcements', label: tNav('dashAnnouncements') },
        { type: 'leaf', href: '/dashboards/pipeline', label: tNav('dashPipeline') },
      ],
    },
    { type: 'title', id: 'apps', label: tNav('sectionApps') },
    {
      type: 'group',
      id: 'calendar',
      label: tNav('calendar'),
      Icon: CalendarCheck,
      children: [
        { type: 'leaf', href: '/calendar', label: tNav('calendarTui') },
        { type: 'leaf', href: '/calendar/full', label: tNav('calendarFull') },
      ],
    },
    { type: 'leaf', href: '/chat', label: tNav('chat'), Icon: MessageSquare },
    { type: 'leaf', href: '/file-manager', label: tNav('fileManager'), Icon: Folder },
    { type: 'leaf', href: '/email/inbox', label: tNav('emailInbox'), Icon: Inbox },
    { type: 'title', id: 'ops', label: tNav('sectionOps') },
    { type: 'leaf', href: '/nurses', label: tNav('nurses'), Icon: Stethoscope },
    { type: 'leaf', href: '/patients', label: tNav('patients'), Icon: Users },
    { type: 'leaf', href: '/bookings', label: tNav('bookings'), Icon: CalendarCheck },
    { type: 'leaf', href: '/services', label: tNav('services'), Icon: Briefcase },
    { type: 'leaf', href: '/expertises', label: tNav('expertises'), Icon: Sparkles },
    { type: 'leaf', href: '/reviews', label: tNav('reviews'), Icon: Star },
    { type: 'leaf', href: '/support', label: tNav('support'), Icon: LifeBuoy },
    { type: 'leaf', href: '/incidents', label: tNav('incidents'), Icon: AlertTriangle },
    { type: 'leaf', href: '/coverage', label: tNav('coverage'), Icon: Map },
    { type: 'leaf', href: '/promotions', label: tNav('promotions'), Icon: Tag },
    { type: 'leaf', href: '/availability', label: tNav('nurseAvailability'), Icon: CalendarDays },
    { type: 'leaf', href: '/notifications/test', label: tNav('notifications'), Icon: Bell },
    { type: 'leaf', href: '/users/toggle', label: tNav('users'), Icon: UserCog },
    { type: 'title', id: 'compliance', label: tNav('sectionCompliance') },
    { type: 'leaf', href: '/audit', label: tNav('audit'), Icon: ScrollText },
    { type: 'leaf', href: '/oiiq-expiry', label: tNav('oiiqExpiry'), Icon: ShieldCheck },
    { type: 'leaf', href: '/consents', label: tNav('consents'), Icon: ClipboardList },
    { type: 'leaf', href: '/data-requests', label: tNav('dataRequests'), Icon: FileWarning },
    { type: 'title', id: 'finance', label: tNav('sectionFinance') },
    { type: 'leaf', href: '/wallet', label: tNav('wallet'), Icon: Wallet },
    { type: 'leaf', href: '/payouts', label: tNav('payouts'), Icon: FileText },
    { type: 'leaf', href: '/invoices', label: tNav('invoices'), Icon: Receipt },
    { type: 'leaf', href: '/refunds', label: tNav('refunds'), Icon: Undo2 },
    { type: 'leaf', href: '/reports', label: tNav('reports'), Icon: FileBarChart },
    { type: 'title', id: 'administration', label: tNav('sectionAdministration') },
    { type: 'leaf', href: '/admins', label: tNav('admins'), Icon: UserCog },
    { type: 'leaf', href: '/settings', label: tNav('settings'), Icon: Settings },
    { type: 'leaf', href: '/templates', label: tNav('templates'), Icon: BellRing },
    { type: 'leaf', href: '/push-history', label: tNav('pushHistory'), Icon: BellRing },
    { type: 'leaf', href: '/api-keys', label: tNav('apiKeys'), Icon: Key },
    { type: 'leaf', href: '/activity', label: tNav('activity'), Icon: Activity },
  ];
}

interface Section {
  title: SectionTitle;
  items: (Leaf | Group)[];
}

function groupBySections(items: Item[]): Section[] {
  const sections: Section[] = [];
  let current: Section | null = null;
  for (const it of items) {
    if (it.type === 'title') {
      current = { title: it, items: [] };
      sections.push(current);
    } else if (current) {
      current.items.push(it);
    }
  }
  return sections;
}

const STORAGE_KEY = 'mobisoins.sidebar.sections';
const DEFAULT_OPEN: Record<string, boolean> = {
  menu: true,
  apps: true,
  ops: true,
  compliance: false,
  finance: false,
  administration: false,
};

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const tApp = useTranslations('app');
  const items = useNavItems();
  const sections = useMemo(() => groupBySections(items), [items]);

  const [groupOpen, setGroupOpen] = useState<Record<string, boolean>>({});
  const [sectionOpen, setSectionOpen] = useState<Record<string, boolean>>(DEFAULT_OPEN);

  // Hydrate persisted section state, then auto-open the section containing current path.
  useEffect(() => {
    try {
      const persisted = localStorage.getItem(STORAGE_KEY);
      if (persisted) setSectionOpen((s) => ({ ...s, ...(JSON.parse(persisted) as Record<string, boolean>) }));
    } catch {}
  }, []);

  useEffect(() => {
    for (const sec of sections) {
      const hit = sec.items.some((it) => {
        if (it.type === 'leaf') return isActive(pathname, it.href);
        return it.children.some((c) => isActive(pathname, c.href));
      });
      if (hit) setSectionOpen((s) => (s[sec.title.id] ? s : { ...s, [sec.title.id]: true }));
    }
    // open the group containing the current path
    for (const sec of sections) {
      for (const it of sec.items) {
        if (it.type === 'group' && it.children.some((c) => isActive(pathname, c.href))) {
          setGroupOpen((s) => (s[it.id] ? s : { ...s, [it.id]: true }));
        }
      }
    }
  }, [pathname, sections]);

  const toggleSection = (id: string) => {
    setSectionOpen((s) => {
      const next = { ...s, [id]: !s[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  return (
    <>
      <Link href="/" onClick={onNavigate} className="flex h-16 items-center gap-2 border-b border-blue-900/60 px-5">
        <div className="grid h-9 w-9 place-items-center rounded-md bg-white text-blue-900 font-bold">M</div>
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold tracking-tight text-white">{tApp('name')}</span>
          <span className="text-[10px] uppercase tracking-widest text-blue-300">{tApp('adminSuffix')}</span>
        </div>
      </Link>
      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-2">
          {sections.map((sec) => {
            const open = sectionOpen[sec.title.id] ?? false;
            return (
              <li key={sec.title.id}>
                <button
                  type="button"
                  onClick={() => toggleSection(sec.title.id)}
                  className="flex w-full items-center gap-2 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-blue-300/80 hover:text-blue-200"
                  aria-expanded={open}
                >
                  <ChevronDown className={cn('h-3 w-3 transition-transform', !open && '-rotate-90')} />
                  <span className="flex-1 text-left">{sec.title.label}</span>
                </button>
                {open && (
                  <ul className="mt-1 space-y-0.5">
                    {sec.items.map((it) => {
                      if (it.type === 'leaf') {
                        const Icon = it.Icon;
                        const active = isActive(pathname, it.href);
                        return (
                          <li key={it.href}>
                            <Link
                              href={it.href}
                              onClick={onNavigate}
                              className={cn(
                                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                                active
                                  ? 'bg-blue-600 text-white shadow-xs shadow-blue-950/40'
                                  : 'text-blue-100 hover:bg-blue-900/70 hover:text-white'
                              )}
                            >
                              {Icon && <Icon className="h-4 w-4" />}
                              <span>{it.label}</span>
                            </Link>
                          </li>
                        );
                      }
                      // group
                      const isOpen = groupOpen[it.id] ?? false;
                      const hasActive = it.children.some((c) => isActive(pathname, c.href));
                      return (
                        <li key={it.id}>
                          <button
                            type="button"
                            onClick={() => setGroupOpen((s) => ({ ...s, [it.id]: !isOpen }))}
                            className={cn(
                              'flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                              hasActive ? 'text-white' : 'text-blue-100 hover:bg-blue-900/70 hover:text-white'
                            )}
                            aria-expanded={isOpen}
                          >
                            <it.Icon className="h-4 w-4" />
                            <span className="flex-1 text-left">{it.label}</span>
                            <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', isOpen && 'rotate-180')} />
                          </button>
                          {isOpen && (
                            <ul className="mt-1 space-y-0.5 border-l border-blue-900/60 pl-3 ml-5">
                              {it.children.map((c) => {
                                const active = isActive(pathname, c.href);
                                return (
                                  <li key={c.href}>
                                    <Link
                                      href={c.href}
                                      onClick={onNavigate}
                                      className={cn(
                                        'flex items-center rounded-md px-3 py-1.5 text-[13px] transition-colors',
                                        active
                                          ? 'bg-blue-600 text-white shadow-xs shadow-blue-950/40 font-medium'
                                          : 'text-blue-200 hover:bg-blue-900/70 hover:text-white'
                                      )}
                                    >
                                      {c.label}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="border-t border-blue-900/60 p-4 text-[11px] text-blue-300">
        <p className="font-medium text-blue-100">MobiSoins Admin</p>
        <p>v0.1.0 — MVP</p>
      </div>
    </>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 border-r border-blue-900/60 bg-[#0b1e3f] text-blue-100 md:flex md:flex-col">
      <SidebarContent />
    </aside>
  );
}
