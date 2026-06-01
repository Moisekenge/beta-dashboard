'use client';
import { use } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ArrowLeft, ExternalLink, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { BookingTimeline } from '@/components/bookings/BookingTimeline';
import { MoneyBreakdown } from '@/components/bookings/MoneyBreakdown';
import { useBooking } from '@/hooks/useBookings';
import { formatDateTime } from '@/lib/formatDate';
import { formatMoney } from '@/lib/formatMoney';

export default function BookingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const t = useTranslations();
  const query = useBooking(id);
  const stripeBase = process.env.NEXT_PUBLIC_STRIPE_DASHBOARD_URL;

  if (query.isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!query.data) {
    return (
      <Card>
        <CardContent className="p-10 text-center text-sm text-muted-foreground">{t('common.noResults')}</CardContent>
      </Card>
    );
  }

  const b = query.data;

  return (
    <>
      <Link href="/bookings" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> {t('common.back')}
      </Link>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>{t('bookings.detail.timeline')}</CardTitle>
        </CardHeader>
        <CardContent>
          <BookingTimeline status={b.status} />
          <p className="mt-3 text-xs text-muted-foreground">
            {t('bookings.columns.created')} : {formatDateTime(b.createdAt)}
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t('bookings.detail.servicesTitle')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {b.services?.length ? (
                <ul className="divide-y">
                  {b.services.map((s) => (
                    <li key={s.id} className="flex items-center justify-between py-3 text-sm">
                      <div>
                        <p className="font-medium">{s.nameFr}</p>
                        <p className="text-xs text-muted-foreground">
                          {s.expertise?.nameFr} · {s.durationMinutes} min
                        </p>
                      </div>
                      <span className="tabular-nums">{formatMoney(s.price)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-4 text-sm text-muted-foreground">—</p>
              )}
            </CardContent>
          </Card>

          {(b.visitReportServices || b.visitReportObservations) && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{t('bookings.detail.visitReport')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {b.visitReportServices && (
                  <div>
                    <p className="text-[11px] font-medium uppercase text-muted-foreground">
                      {t('bookings.detail.reportServices')}
                    </p>
                    <p className="mt-1">{b.visitReportServices}</p>
                  </div>
                )}
                {b.visitReportObservations && (
                  <div>
                    <p className="text-[11px] font-medium uppercase text-muted-foreground">
                      {t('bookings.detail.reportObservations')}
                    </p>
                    <p className="mt-1">{b.visitReportObservations}</p>
                  </div>
                )}
                {b.visitReportFollowUp !== null && (
                  <p className="text-xs text-muted-foreground">
                    {t('bookings.detail.reportFollowUp')} : {b.visitReportFollowUp ? t('common.yes') : t('common.no')}
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {(b.patientRating !== null || b.nurseRating !== null) && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{t('bookings.detail.ratings')}</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2">
                <RatingBlock label={t('bookings.detail.patientRating')} value={b.patientRating} note={b.patientRatingNote} />
                <RatingBlock label={t('bookings.detail.nurseRating')} value={b.nurseRating} note={b.nurseRatingNote} />
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t('bookings.detail.moneyTitle')}</CardTitle>
            </CardHeader>
            <CardContent>
              <MoneyBreakdown booking={b} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t('bookings.detail.patientInfo')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="font-medium">
                {b.patientFirstName} {b.patientLastName}
              </p>
              {b.userAddress && (
                <p className="text-muted-foreground">
                  <span className="block text-[11px] uppercase">{t('bookings.detail.address')}</span>
                  {b.userAddress.address}
                </p>
              )}
              {b.patientNotes && (
                <p className="rounded-md bg-muted p-3 text-xs italic">{b.patientNotes}</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t('bookings.detail.nurseInfo')}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              {b.nurseProfile ? (
                <Link href={`/nurses/${b.nurseProfile.id}`} className="hover:underline">
                  {b.nurseProfile.firstName} {b.nurseProfile.lastName}
                </Link>
              ) : (
                <span className="text-muted-foreground">{t('bookings.unassigned')}</span>
              )}
            </CardContent>
          </Card>

          {b.stripePaymentIntentId && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{t('bookings.detail.stripe')}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-[11px] uppercase text-muted-foreground">{t('bookings.detail.paymentIntent')}</p>
                <p className="font-mono text-xs">{b.stripePaymentIntentId}</p>
                {stripeBase && (
                  <a
                    href={`${stripeBase}/payments/${b.stripePaymentIntentId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline"
                  >
                    {t('bookings.detail.openInStripe')} <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}

function RatingBlock({ label, value, note }: { label: string; value: number | null; note: string | null }) {
  return (
    <div className="rounded-md border p-3">
      <p className="text-[11px] font-medium uppercase text-muted-foreground">{label}</p>
      <p className="mt-1 inline-flex items-center gap-1 text-sm">
        {value !== null ? (
          <>
            <Star className="h-4 w-4 fill-current text-amber-400" />
            {value.toFixed(1)}
          </>
        ) : (
          '—'
        )}
      </p>
      {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
    </div>
  );
}
