'use client';
import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { Activity, CalendarCheck, CheckCircle2, DollarSign, Hourglass } from 'lucide-react';
import { useBookings } from '@/hooks/useBookings';
import { useNurses } from '@/hooks/useNurses';
import { PageHeader } from '@/components/common/PageHeader';
import { KpiCard } from '@/components/common/KpiCard';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { BookingsByDayChart } from './_components/BookingsByDayChart';
import { WelcomeCard } from './_components/WelcomeCard';
import { ActivityTimeline } from './_components/ActivityTimeline';
import { LatestBookingsCard } from './_components/LatestBookingsCard';
import { formatMoney, sumMoney } from '@/lib/formatMoney';
import type { Booking } from '@/lib/api/types';

function isToday(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
}

function within(iso: string, days: number) {
  const d = new Date(iso).getTime();
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return d >= cutoff;
}

interface Aggregates {
  todayByStatus: Record<Booking['status'], number>;
  todayGmv: string;
  todayPlatformRevenue: string;
  completionRate7d: number | null;
}

function aggregate(bookings: Booking[]): Aggregates {
  const todayByStatus = {
    PENDING: 0,
    PRE_AUTHORIZED: 0,
    EN_ROUTE: 0,
    IN_PROGRESS: 0,
    COMPLETED: 0,
    CANCELLED: 0,
  } as Aggregates['todayByStatus'];

  const todayCompletedTotals: string[] = [];
  const todayCompletedFees: string[] = [];
  let completed7 = 0;
  let cancelled7 = 0;

  for (const b of bookings) {
    if (isToday(b.createdAt)) {
      todayByStatus[b.status]++;
      if (b.status === 'COMPLETED') {
        todayCompletedTotals.push(b.totalAmount);
        todayCompletedFees.push(b.platformFee);
      }
    }
    if (within(b.createdAt, 7)) {
      if (b.status === 'COMPLETED') completed7++;
      else if (b.status === 'CANCELLED') cancelled7++;
    }
  }

  const denom = completed7 + cancelled7;
  return {
    todayByStatus,
    todayGmv: sumMoney(todayCompletedTotals),
    todayPlatformRevenue: sumMoney(todayCompletedFees),
    completionRate7d: denom === 0 ? null : completed7 / denom,
  };
}

export default function DashboardPage() {
  const t = useTranslations();

  // For MVP we aggregate client-side. See BACKEND_GAPS.md: GET /admin/stats
  // would replace this fan-out once the backend exposes it.
  const bookings = useBookings({ page: 1, limit: 200 });
  const pendingNurses = useNurses({ status: 'PENDING', page: 1, limit: 10 });

  const stats = useMemo(() => aggregate(bookings.data?.items ?? []), [bookings.data]);

  const todayTotal = Object.values(stats.todayByStatus).reduce((a, b) => a + b, 0);
  const pendingCount = pendingNurses.data?.total ?? 0;

  return (
    <>
      <PageHeader
        title={t('dashboard.title')}
        subtitle={t('dashboard.subtitle')}
        breadcrumbs={[{ label: t('app.name') }, { label: t('dashboard.breadcrumb') }]}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <WelcomeCard pendingValidations={pendingCount} todayBookings={todayTotal} />
        </div>

        <div className="space-y-4 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-3">
            {bookings.isLoading ? (
              <>
                <Skeleton className="h-28" />
                <Skeleton className="h-28" />
                <Skeleton className="h-28" />
              </>
            ) : (
              <>
                <KpiCard
                  label={t('dashboard.todayBookings')}
                  value={String(todayTotal)}
                  hint={`${stats.todayByStatus.COMPLETED} ${t('statusLabel.COMPLETED').toLowerCase()}`}
                  Icon={CalendarCheck}
                  accent="navy"
                />
                <KpiCard
                  label={t('dashboard.todayGmv')}
                  value={formatMoney(stats.todayGmv)}
                  Icon={DollarSign}
                  accent="mint"
                />
                <KpiCard
                  label={t('dashboard.todayPlatformRevenue')}
                  value={formatMoney(stats.todayPlatformRevenue)}
                  Icon={Activity}
                  accent="sky"
                />
              </>
            )}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{t('dashboard.chartTitle')}</CardTitle>
              <CardDescription>{t('dashboard.chartSubtitle')}</CardDescription>
            </CardHeader>
            <CardContent className="h-[260px]">
              {bookings.isLoading ? (
                <Skeleton className="h-full w-full" />
              ) : (
                <BookingsByDayChart bookings={bookings.data?.items ?? []} />
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <KpiCard
          label={t('dashboard.completionRate')}
          value={stats.completionRate7d === null ? '—' : `${Math.round(stats.completionRate7d * 100)}%`}
          Icon={CheckCircle2}
          accent="mint"
        />
        <KpiCard
          label={t('dashboard.pendingValidations')}
          value={String(pendingCount)}
          Icon={Hourglass}
          accent="warning"
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <LatestBookingsCard bookings={bookings.data?.items ?? []} />
        </div>
        <div className="lg:col-span-1">
          <ActivityTimeline
            bookings={bookings.data?.items ?? []}
            pendingNurses={pendingNurses.data?.items ?? []}
          />
        </div>
      </div>
    </>
  );
}
