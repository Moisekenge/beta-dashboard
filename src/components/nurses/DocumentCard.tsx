'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ExternalLink } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { NurseDocument } from '@/lib/api/types';

export function DocumentCard({ doc }: { doc: NurseDocument }) {
  const t = useTranslations('nurses.documents');
  const [open, setOpen] = useState(false);
  const isImage = /\.(png|jpe?g|gif|webp)$/i.test(doc.fileKey);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex flex-col overflow-hidden rounded-lg border bg-card text-left shadow-soft transition-colors hover:border-primary/60"
      >
        <div className="aspect-4/3 w-full overflow-hidden bg-muted">
          {isImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={doc.fileUrl} alt="" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-wide text-muted-foreground">
              PDF
            </div>
          )}
        </div>
        <div className="px-4 py-3">
          <p className="text-sm font-medium">{t(doc.documentType)}</p>
          <p className="text-[11px] text-muted-foreground">{t('open')}</p>
        </div>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl">
          <DialogTitle className="mb-2">{t(doc.documentType)}</DialogTitle>
          {isImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={doc.fileUrl} alt="" className="w-full rounded-md object-contain" />
          ) : (
            <div className="grid place-items-center rounded-md border bg-muted p-10 text-sm">
              <Button asChild variant="outline">
                <a href={doc.fileUrl} target="_blank" rel="noreferrer">
                  <ExternalLink className="h-4 w-4" /> {t('open')}
                </a>
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
