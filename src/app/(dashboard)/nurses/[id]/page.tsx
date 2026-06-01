'use client';
import { useState, use } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ArrowLeft, Check, Loader2, ShieldAlert, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { NurseStatusBadge } from '@/components/nurses/NurseStatusBadge';
import { DocumentCard } from '@/components/nurses/DocumentCard';
import { BookingStatusBadge } from '@/components/bookings/BookingStatusBadge';
import { useToast } from '@/hooks/use-toast';
import { useApproveNurse, useNurse, useRejectNurse } from '@/hooks/useNurses';
import { useBookings } from '@/hooks/useBookings';
import { formatDate } from '@/lib/formatDate';
import { formatMoney } from '@/lib/formatMoney';
import { ApiError } from '@/lib/api/errors';

export default function NurseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const t = useTranslations();
  const { toast } = useToast();
  const nurse = useNurse(id);
  const recent = useBookings({ page: 1, limit: 20, nurseId: id });
  const approve = useApproveNurse();
  const reject = useRejectNurse();

  const [approveOpen, setApproveOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [reason, setReason] = useState('');

  const onApprove = async () => {
    try {
      await approve.mutateAsync(id);
      setApproveOpen(false);
      toast({ variant: 'success', title: t('nurses.approved') });
    } catch (err) {
      const description = err instanceof ApiError ? err.message : t('errors.UNKNOWN');
      toast({ variant: 'destructive', title: t('common.error'), description });
    }
  };

  const onReject = async () => {
    if (!reason.trim()) return;
    try {
      await reject.mutateAsync({ id, reason: reason.trim() });
      setRejectOpen(false);
      setReason('');
      toast({ variant: 'success', title: t('nurses.rejected') });
    } catch (err) {
      const description = err instanceof ApiError ? err.message : t('errors.UNKNOWN');
      toast({ variant: 'destructive', title: t('common.error'), description });
    }
  };

  if (nurse.isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!nurse.data) {
    return (
      <Card>
        <CardContent className="p-10 text-center text-sm text-muted-foreground">{t('common.noResults')}</CardContent>
      </Card>
    );
  }

  const n = nurse.data;

  return (
    <>
      <Link href="/nurses" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> {t('common.back')}
      </Link>

      <Card className="mb-6">
        <CardContent className="flex flex-wrap items-center gap-4 p-5">
          <div className="grid h-16 w-16 place-items-center overflow-hidden rounded-full bg-muted text-base font-semibold uppercase">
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
          <div className="flex-1 min-w-[180px]">
            <h2 className="text-xl font-semibold">
              {n.firstName} {n.lastName}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <span>OIIQ {n.oiiqLicense || '—'}</span>
              <span className="text-zinc-300">•</span>
              <span>{n.totalVisits} {t('nurses.columns.visits').toLowerCase()}</span>
              <span className="text-zinc-300">•</span>
              <NurseStatusBadge status={n.verificationStatus} />
              {n.isFlagged && (
                <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700 ring-1 ring-rose-200">
                  <ShieldAlert className="h-3 w-3" /> {n.flagReason ?? ''}
                </span>
              )}
            </div>
          </div>
          {n.verificationStatus === 'PENDING' && (
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => setRejectOpen(true)}>
                <X className="h-4 w-4" /> {t('nurses.reject')}
              </Button>
              <Button onClick={() => setApproveOpen(true)}>
                <Check className="h-4 w-4" /> {t('nurses.approve')}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">{t('nurses.tabs.profile')}</TabsTrigger>
          <TabsTrigger value="documents">{t('nurses.tabs.documents')}</TabsTrigger>
          <TabsTrigger value="activity">{t('nurses.tabs.activity')}</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardContent className="grid gap-4 p-6 sm:grid-cols-2">
              <Detail label={t('nurses.profile.address')} value={n.address ?? '—'} />
              <Detail label={t('nurses.profile.yearsExperience')} value={n.yearsExperience?.toString() ?? '—'} />
              <Detail
                label={t('nurses.profile.expertises')}
                value={n.expertises?.map((e) => e.nameFr).join(', ') || '—'}
              />
              <Detail
                label={t('nurses.profile.ratings')}
                value={`${n.rating?.toFixed?.(1) ?? '—'} (${n.ratingsCount} ${t(
                  'nurses.profile.ratingsCount',
                  { count: n.ratingsCount }
                )
                  .toString()
                  .toLowerCase()})`}
              />
              {n.rejectionReason && (
                <div className="sm:col-span-2 rounded-md border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
                  <p className="font-medium">{t('statusLabel.REJECTED')}</p>
                  <p className="mt-1">{n.rejectionReason}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents">
          <Card>
            <CardContent className="p-6">
              {n.documents?.length ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {n.documents.map((d) => (
                    <DocumentCard key={d.id} doc={d} />
                  ))}
                </div>
              ) : (
                <p className="py-10 text-center text-sm text-muted-foreground">{t('nurses.documents.empty')}</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardContent className="p-0">
              {recent.isLoading ? (
                <div className="p-6">
                  <Skeleton className="h-24 w-full" />
                </div>
              ) : recent.data?.items?.length ? (
                <ul className="divide-y">
                  {recent.data.items.map((b) => (
                    <li key={b.id} className="flex items-center justify-between p-4 hover:bg-muted/50">
                      <Link href={`/bookings/${b.id}`} className="flex-1">
                        <div className="text-sm font-medium">
                          {b.patientFirstName} {b.patientLastName}
                        </div>
                        <div className="text-xs text-muted-foreground">{formatDate(b.createdAt)}</div>
                      </Link>
                      <div className="flex items-center gap-3">
                        <BookingStatusBadge status={b.status} />
                        <span className="w-24 text-right text-sm tabular-nums">{formatMoney(b.totalAmount)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-10 text-center text-sm text-muted-foreground">{t('nurses.activity.empty')}</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={approveOpen} onOpenChange={setApproveOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('nurses.approveConfirmTitle')}</DialogTitle>
            <DialogDescription>{t('nurses.approveConfirmBody')}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setApproveOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button onClick={onApprove} disabled={approve.isPending}>
              {approve.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              {t('common.confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={rejectOpen} onOpenChange={setRejectOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('nurses.rejectTitle')}</DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="reason">{t('nurses.rejectReason')}</Label>
            <Textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={t('nurses.rejectReasonPlaceholder')}
              rows={4}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button variant="destructive" onClick={onReject} disabled={!reason.trim() || reject.isPending}>
              {reject.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              {t('nurses.reject')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm">{value}</p>
    </div>
  );
}
