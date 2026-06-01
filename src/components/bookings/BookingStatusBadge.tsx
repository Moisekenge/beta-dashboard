'use client';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import type { BookingStatus } from '@/lib/api/types';

const STYLES: Record<BookingStatus, string> = {
  PENDING: 'bg-amber-50 text-amber-800 ring-amber-200',
  PRE_AUTHORIZED: 'bg-sky-50 text-sky-800 ring-sky-200',
  EN_ROUTE: 'bg-indigo-50 text-indigo-800 ring-indigo-200',
  IN_PROGRESS: 'bg-teal-50 text-teal-800 ring-teal-200',
  COMPLETED: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  CANCELLED: 'bg-rose-50 text-rose-800 ring-rose-200',
};

export function BookingStatusBadge({ status, className }: { status: BookingStatus; className?: string }) {
  const t = useTranslations('statusLabel');
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset',
        STYLES[status],
        className
      )}
    >
      {t(status)}
    </span>
  );
}
