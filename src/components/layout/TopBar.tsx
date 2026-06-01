'use client';
import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { LogOut, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuthStore } from '@/stores/authStore';
import { LocaleSwitcher } from './LocaleSwitcher';
import { MobileSidebar } from './MobileSidebar';
import { NotificationsMenu } from './NotificationsMenu';
import { ThemeToggle } from './ThemeToggle';
import { TopbarSearch } from './TopbarSearch';

export function TopBar() {
  const profile = useAuthStore((s) => s.profile);
  const signOut = useAuthStore((s) => s.signOut);
  const router = useRouter();
  const [, startTransition] = useTransition();
  const tAuth = useTranslations('auth');

  const initials = profile?.email?.slice(0, 2).toUpperCase() ?? 'AD';

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-card/95 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-2">
        <MobileSidebar />
        <TopbarSearch />
        <button
          type="button"
          onClick={() => {
            const ev = new KeyboardEvent('keydown', { key: 'k', metaKey: true });
            window.dispatchEvent(ev);
          }}
          className="ml-1 hidden items-center gap-2 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs text-muted-foreground hover:bg-zinc-100 md:inline-flex"
          aria-label="Open command palette"
        >
          <Search className="h-3 w-3" />
          <span>Quick jump</span>
          <kbd className="rounded border border-zinc-200 bg-white px-1 font-mono text-[10px]">⌘K</kbd>
        </button>
      </div>
      <div className="flex items-center gap-1">
        <ThemeToggle />
        <LocaleSwitcher />
        <NotificationsMenu />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Account menu">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
                {initials}
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="flex flex-col">
              <span className="text-sm font-medium">{profile?.username}</span>
              <span className="text-xs font-normal text-muted-foreground">{profile?.email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() =>
                startTransition(() => {
                  signOut();
                  router.push('/login');
                })
              }
            >
              <LogOut className="mr-2 h-4 w-4" />
              {tAuth('signOut')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
