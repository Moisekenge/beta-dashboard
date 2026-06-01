'use client';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import type { VerificationStatus } from '@/lib/api/types';

const STYLES: Record<VerificationStatus, string> = {
  PENDING: 'bg-amber-50 text-amber-800 ring-amber-200',
  APPROVED: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  REJECTED: 'bg-rose-50 text-rose-800 ring-rose-200',
};

export function NurseStatusBadge({ status, className }: { status: VerificationStatus; className?: string }) {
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
