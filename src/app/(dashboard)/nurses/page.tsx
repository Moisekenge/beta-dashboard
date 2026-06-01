'use client';
import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Filter, Search, Star } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { NurseStatusBadge } from '@/components/nurses/NurseStatusBadge';
import { NurseComparison } from '@/components/nurses/NurseComparison';
import { useNurses } from '@/hooks/useNurses';
import { formatDate } from '@/lib/formatDate';
import { cn } from '@/lib/utils';
import type { NurseProfile, VerificationStatus } from '@/lib/api/types';

type StatusFilter = VerificationStatus | 'ALL';

function NursesPageInner() {
  const t = useTranslations();
  const tCommon = useTranslations('common');
  const tCompare = useTranslations('nurses.compare');
  const params = useSearchParams();
  const [selected, setSelected] = useState<string[]>([]);

  const toggleCompare = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 2 ? [...prev, id] : prev
    );
  };
  const removeFromCompare = (id: string) => setSelected((prev) => prev.filter((x) => x !== id));
  const resetCompare = () => setSelected([]);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(() => {
    const fromUrl = params.get('status');
    return fromUrl === 'PENDING' || fromUrl === 'APPROVED' || fromUrl === 'REJECTED' ? fromUrl : 'ALL';
  });
  const [flaggedOnly, setFlaggedOnly] = useState(false);
  const [search, setSearch] = useState(() => params.get('q') ?? '');

  // Keep the search input in sync if the topbar pushes a new ?q while we're already mounted.
  useEffect(() => {
    const q = params.get('q');
    if (q !== null && q !== search) setSearch(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const query = useNurses({
    page: 1,
    limit: 100,
    flagged: flaggedOnly || undefined,
    status: statusFilter === 'ALL' ? undefined : statusFilter,
  });

  // Server may not respect status/flagged filters (see BACKEND_GAPS.md) —
  // re-filter client-side to be safe.
  const rows: NurseProfile[] = useMemo(() => {
    const items = query.data?.items ?? [];
    return items.filter((n) => {
      if (statusFilter !== 'ALL' && n.verificationStatus !== statusFilter) return false;
      if (flaggedOnly && !n.isFlagged) return false;
      if (search.trim()) {
        const needle = search.trim().toLowerCase();
        const hay = `${n.firstName} ${n.lastName} ${n.oiiqLicense}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [query.data, statusFilter, flaggedOnly, search]);

  const comparedNurses = useMemo(
    () => selected.map((id) => rows.find((n) => n.id === id)).filter((n): n is NurseProfile => !!n),
    [selected, rows]
  );

  return (
    <>
      <PageHeader title={t('nurses.title')} subtitle={t('nurses.subtitle')} />

      <NurseComparison nurses={comparedNurses} onRemove={removeFromCompare} onReset={resetCompare} />

      <Card className="mb-4">
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('nurses.searchPlaceholder')}
              className="pl-9"
            />
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as StatusFilter)}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder={t('nurses.filterStatus')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">{tCommon('all')}</SelectItem>
                <SelectItem value="PENDING">{t('statusLabel.PENDING')}</SelectItem>
                <SelectItem value="APPROVED">{t('statusLabel.APPROVED')}</SelectItem>
                <SelectItem value="REJECTED">{t('statusLabel.REJECTED')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <Switch checked={flaggedOnly} onCheckedChange={setFlaggedOnly} />
            <span>{t('nurses.filterFlagged')}</span>
          </label>
        </CardContent>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('nurses.columns.name')}</TableHead>
              <TableHead>{t('nurses.columns.oiiq')}</TableHead>
              <TableHead>{t('nurses.columns.status')}</TableHead>
              <TableHead>{t('nurses.columns.online')}</TableHead>
              <TableHead className="text-right">{t('nurses.columns.rating')}</TableHead>
              <TableHead className="text-right">{t('nurses.columns.visits')}</TableHead>
              <TableHead>{t('nurses.columns.joined')}</TableHead>
              <TableHead className="w-[110px] text-right">{tCompare('action')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {query.isLoading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={8}>
                    <Skeleton className="h-6 w-full" />
                  </TableCell>
                </TableRow>
              ))
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="py-10 text-center text-sm text-muted-foreground">
                  {tCommon('noResults')}
                </TableCell>
              </TableRow>
            ) : (
              rows.map((n) => {
                const isSelected = selected.includes(n.id);
                const isDisabled = !isSelected && selected.length >= 2;
                return (
                <TableRow key={n.id} className={cn('cursor-pointer', isSelected && 'bg-muted/50')}>
                  <TableCell>
                    <Link href={`/nurses/${n.id}`} className="flex items-center gap-3">
                      <div className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-muted text-xs font-semibold uppercase">
                        {n.photoUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={n.photoUrl} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <span>
                            {n.firstName?.[0]}
                            {n.lastName?.[0]}
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-foreground">
                          {n.firstName} {n.lastName}
                        </div>
                        {n.isFlagged && (
                          <div className="text-[11px] font-medium text-rose-600">⚑ {n.flagReason ?? ''}</div>
                        )}
                      </div>
                    </Link>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{n.oiiqLicense || '—'}</TableCell>
                  <TableCell>
                    <NurseStatusBadge status={n.verificationStatus} />
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-block h-2.5 w-2.5 rounded-full ${
                        n.isOnline ? 'bg-emerald-500' : 'bg-zinc-300'
                      }`}
                      aria-label={n.isOnline ? 'online' : 'offline'}
                    />
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-current text-amber-400" />
                      {n.rating?.toFixed?.(1) ?? '—'}
                    </span>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{n.totalVisits}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{formatDate(n.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant={isSelected ? 'destructive' : 'outline'}
                      size="sm"
                      disabled={isDisabled}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCompare(n.id);
                      }}
                    >
                      {isSelected ? tCompare('remove') : tCompare('action')}
                    </Button>
                  </TableCell>
                </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Card>
    </>
  );
}

export default function NursesPage() {
  return (
    <Suspense>
      <NursesPageInner />
    </Suspense>
  );
}
