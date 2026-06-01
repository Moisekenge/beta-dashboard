'use client';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import * as Dialog from '@radix-ui/react-dialog';
import { Search, ArrowRight } from 'lucide-react';

interface Command {
  id: string;
  label: string;
  section: string;
  href: string;
  keywords?: string;
}

function useCommands(): Command[] {
  const tNav = useTranslations('nav');
  return useMemo(
    () => [
      // Dashboards
      { id: 'overview', label: tNav('dashOverview'), section: tNav('dashboards'), href: '/' },
      { id: 'saas', label: tNav('dashSaas'), section: tNav('dashboards'), href: '/dashboards/saas' },
      { id: 'payments', label: tNav('dashPayments'), section: tNav('dashboards'), href: '/dashboards/payments' },
      { id: 'announcements', label: tNav('dashAnnouncements'), section: tNav('dashboards'), href: '/dashboards/announcements' },
      { id: 'pipeline', label: tNav('dashPipeline'), section: tNav('dashboards'), href: '/dashboards/pipeline' },
      // Apps
      { id: 'cal-month', label: tNav('calendarTui'), section: tNav('sectionApps'), href: '/calendar' },
      { id: 'cal-full', label: tNav('calendarFull'), section: tNav('sectionApps'), href: '/calendar/full' },
      { id: 'chat', label: tNav('chat'), section: tNav('sectionApps'), href: '/chat' },
      { id: 'files', label: tNav('fileManager'), section: tNav('sectionApps'), href: '/file-manager' },
      { id: 'inbox', label: tNav('emailInbox'), section: tNav('sectionApps'), href: '/email/inbox' },
      // Ops
      { id: 'nurses', label: tNav('nurses'), section: tNav('sectionOps'), href: '/nurses' },
      { id: 'patients', label: tNav('patients'), section: tNav('sectionOps'), href: '/patients' },
      { id: 'bookings', label: tNav('bookings'), section: tNav('sectionOps'), href: '/bookings' },
      { id: 'services', label: tNav('services'), section: tNav('sectionOps'), href: '/services' },
      { id: 'expertises', label: tNav('expertises'), section: tNav('sectionOps'), href: '/expertises' },
      { id: 'reviews', label: tNav('reviews'), section: tNav('sectionOps'), href: '/reviews' },
      { id: 'support', label: tNav('support'), section: tNav('sectionOps'), href: '/support' },
      { id: 'incidents', label: tNav('incidents'), section: tNav('sectionOps'), href: '/incidents' },
      { id: 'coverage', label: tNav('coverage'), section: tNav('sectionOps'), href: '/coverage' },
      { id: 'promotions', label: tNav('promotions'), section: tNav('sectionOps'), href: '/promotions' },
      { id: 'availability', label: tNav('nurseAvailability'), section: tNav('sectionOps'), href: '/availability' },
      { id: 'notifications', label: tNav('notifications'), section: tNav('sectionOps'), href: '/notifications/test' },
      { id: 'users', label: tNav('users'), section: tNav('sectionOps'), href: '/users/toggle' },
      // Compliance
      { id: 'audit', label: tNav('audit'), section: tNav('sectionCompliance'), href: '/audit' },
      { id: 'oiiq', label: tNav('oiiqExpiry'), section: tNav('sectionCompliance'), href: '/oiiq-expiry' },
      { id: 'consents', label: tNav('consents'), section: tNav('sectionCompliance'), href: '/consents' },
      { id: 'dsr', label: tNav('dataRequests'), section: tNav('sectionCompliance'), href: '/data-requests' },
      // Finance
      { id: 'wallet', label: tNav('wallet'), section: tNav('sectionFinance'), href: '/wallet' },
      { id: 'payouts', label: tNav('payouts'), section: tNav('sectionFinance'), href: '/payouts' },
      { id: 'invoices', label: tNav('invoices'), section: tNav('sectionFinance'), href: '/invoices' },
      { id: 'refunds', label: tNav('refunds'), section: tNav('sectionFinance'), href: '/refunds' },
      { id: 'reports', label: tNav('reports'), section: tNav('sectionFinance'), href: '/reports' },
      // Admin
      { id: 'admins', label: tNav('admins'), section: tNav('sectionAdministration'), href: '/admins' },
      { id: 'settings', label: tNav('settings'), section: tNav('sectionAdministration'), href: '/settings' },
      { id: 'templates', label: tNav('templates'), section: tNav('sectionAdministration'), href: '/templates' },
      { id: 'push-history', label: tNav('pushHistory'), section: tNav('sectionAdministration'), href: '/push-history' },
      { id: 'api-keys', label: tNav('apiKeys'), section: tNav('sectionAdministration'), href: '/api-keys' },
      { id: 'activity', label: tNav('activity'), section: tNav('sectionAdministration'), href: '/activity' },
    ],
    [tNav]
  );
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const router = useRouter();
  const commands = useCommands();

  // Cmd+K / Ctrl+K to open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Reset on close
  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIdx(0);
    }
  }, [open]);

  const filtered = useMemo(() => {
    if (!query.trim()) return commands;
    const needle = query.trim().toLowerCase();
    return commands.filter((c) => `${c.label} ${c.section} ${c.keywords ?? ''}`.toLowerCase().includes(needle));
  }, [commands, query]);

  // Group by section
  const grouped = useMemo(() => {
    const map = new Map<string, Command[]>();
    for (const c of filtered) {
      const arr = map.get(c.section) ?? [];
      arr.push(c);
      map.set(c.section, arr);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const flatList = filtered;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, flatList.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = flatList[activeIdx];
      if (target) {
        router.push(target.href);
        setOpen(false);
      }
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          className="fixed left-1/2 top-[18%] z-50 w-[640px] max-w-[92vw] -translate-x-1/2 overflow-hidden rounded-xl border border-zinc-200 bg-card shadow-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
          onKeyDown={onKeyDown}
        >
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIdx(0);
              }}
              placeholder="Jump to..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <kbd className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">ESC</kbd>
          </div>
          <div className="max-h-[420px] overflow-y-auto p-2">
            {flatList.length === 0 ? (
              <div className="px-3 py-8 text-center text-sm text-muted-foreground">No matching command</div>
            ) : (
              grouped.map(([section, cmds]) => (
                <div key={section} className="mb-2">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{section}</div>
                  <ul>
                    {cmds.map((c) => {
                      const globalIdx = flatList.indexOf(c);
                      const active = globalIdx === activeIdx;
                      return (
                        <li key={c.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIdx(globalIdx)}
                            onClick={() => {
                              router.push(c.href);
                              setOpen(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm ${active ? 'bg-blue-50 text-blue-900' : 'text-foreground'}`}
                          >
                            <span>{c.label}</span>
                            {active && <ArrowRight className="h-3.5 w-3.5 opacity-60" />}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))
            )}
          </div>
          <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50/50 px-3 py-2 text-[11px] text-muted-foreground">
            <span>
              <kbd className="rounded border border-zinc-200 bg-white px-1 font-mono">↑</kbd>
              <kbd className="ml-0.5 rounded border border-zinc-200 bg-white px-1 font-mono">↓</kbd> navigate
            </span>
            <span>
              <kbd className="rounded border border-zinc-200 bg-white px-1 font-mono">↵</kbd> go
            </span>
            <span>{flatList.length} results</span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
