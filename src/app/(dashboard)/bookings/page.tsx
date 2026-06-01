'use client';
import { Suspense, useMemo } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { CalendarCheck, CheckCheck, Download, Filter, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';
import { TableSkeleton } from '@/components/common/TableSkeleton';
import { BulkActionBar } from '@/components/common/BulkActionBar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookingStatusBadge } from '@/components/bookings/BookingStatusBadge';
import { useBookings } from '@/hooks/useBookings';
import { useBulkSelect } from '@/hooks/useBulkSelect';
import { useUrlState } from '@/hooks/useUrlState';
import { formatDateTime } from '@/lib/formatDate';
import { formatMoney } from '@/lib/formatMoney';
import type { Booking, BookingStatus } from '@/lib/api/types';

type StatusFilter = BookingStatus | 'ALL';

function BookingsPageInner() {
  const t = useTranslations();
  const tCommon = useTranslations('common');
  const [status, setStatus] = useUrlState('status', 'ALL');
  const [from, setFrom] = useUrlState('from', '');
  const [to, setTo] = useUrlState('to', '');

  const query = useBookings({
    page: 1,
    limit: 100,
    status: status === 'ALL' ? undefined : (status as BookingStatus),
    dateFrom: from || undefined,
    dateTo: to || undefined,
  });

  const rows: Booking[] = useMemo(() => {
    const items = query.data?.items ?? [];
    return items.filter((b) => {
      if (status !== 'ALL' && b.status !== status) return false;
      if (from && new Date(b.createdAt) < new Date(from)) return false;
      if (to && new Date(b.createdAt) > new Date(`${to}T23:59:59`)) return false;
      return true;
    });
  }, [query.data, status, from, to]);

  const bulk = useBulkSelect(rows);

  return (
    <>
      <PageHeader title={t('bookings.title')} subtitle={t('bookings.subtitle')} />

      <Card className="mb-4">
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <div className="flex items-center gap-2 text-sm">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">{tCommon('all')}</SelectItem>
                <SelectItem value="PENDING">{t('statusLabel.PENDING')}</SelectItem>
                <SelectItem value="PRE_AUTHORIZED">{t('statusLabel.PRE_AUTHORIZED')}</SelectItem>
                <SelectItem value="EN_ROUTE">{t('statusLabel.EN_ROUTE')}</SelectItem>
                <SelectItem value="IN_PROGRESS">{t('statusLabel.IN_PROGRESS')}</SelectItem>
                <SelectItem value="COMPLETED">{t('statusLabel.COMPLETED')}</SelectItem>
                <SelectItem value="CANCELLED">{t('statusLabel.CANCELLED')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">{t('bookings.dateFrom')}</span>
            <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="w-[160px]" />
            <span className="text-muted-foreground">{t('bookings.dateTo')}</span>
            <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="w-[160px]" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[40px]">
                <input
                  type="checkbox"
                  checked={bulk.allSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = bulk.someSelected;
                  }}
                  onChange={bulk.toggleAll}
                  aria-label="Select all"
                  className="h-4 w-4 cursor-pointer"
                />
              </TableHead>
              <TableHead>{t('bookings.columns.created')}</TableHead>
              <TableHead>{t('bookings.columns.patient')}</TableHead>
              <TableHead>{t('bookings.columns.nurse')}</TableHead>
              <TableHead>{t('bookings.columns.status')}</TableHead>
              <TableHead className="text-right">{t('bookings.columns.services')}</TableHead>
              <TableHead className="text-right">{t('bookings.columns.total')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {query.isLoading ? (
              <TableSkeleton rows={6} cols={7} />
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7}>
                  <EmptyState
                    Icon={CalendarCheck}
                    title={t('admin.bookingsBulk.emptyTitle')}
                    description={t('admin.bookingsBulk.emptyDescription')}
                  />
                </TableCell>
              </TableRow>
            ) : (
              rows.map((b) => {
                const checked = bulk.selected.has(b.id);
                return (
                  <TableRow key={b.id} className={checked ? 'bg-blue-50/40' : undefined}>
                    <TableCell>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => bulk.toggle(b.id)}
                        aria-label={`Select booking ${b.id}`}
                        className="h-4 w-4 cursor-pointer"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      <Link href={`/bookings/${b.id}`}>{formatDateTime(b.createdAt)}</Link>
                    </TableCell>
                    <TableCell className="font-medium">
                      <Link href={`/bookings/${b.id}`}>
                        {b.patientFirstName} {b.patientLastName}
                      </Link>
                    </TableCell>
                    <TableCell>
                      {b.nurseProfile ? (
                        <Link href={`/nurses/${b.nurseProfile.id}`} className="text-sm hover:underline">
                          {b.nurseProfile.firstName} {b.nurseProfile.lastName}
                        </Link>
                      ) : (
                        <span className="text-sm text-muted-foreground">{t('bookings.unassigned')}</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <BookingStatusBadge status={b.status} />
                    </TableCell>
                    <TableCell className="text-right text-sm tabular-nums">{b.services?.length ?? 0}</TableCell>
                    <TableCell className="text-right text-sm font-medium tabular-nums">
                      {formatMoney(b.totalAmount)}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Card>

      <BulkActionBar count={bulk.count} onClear={bulk.clear}>
        <Button size="sm" variant="outline"><Download className="h-3.5 w-3.5" /> {t('admin.bookingsBulk.export')}</Button>
        <Button size="sm" variant="outline"><CheckCheck className="h-3.5 w-3.5" /> {t('admin.bookingsBulk.markReviewed')}</Button>
        <Button size="sm" variant="destructive"><Trash2 className="h-3.5 w-3.5" /> {t('admin.bookingsBulk.cancel')}</Button>
      </BulkActionBar>
    </>
  );
}

export default function BookingsPage() {
  return (
    <Suspense>
      <BookingsPageInner />
    </Suspense>
  );
}
