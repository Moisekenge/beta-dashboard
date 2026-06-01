import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

interface Props {
  label: string;
  value: string;
  hint?: string;
  Icon?: React.ComponentType<{ className?: string }>;
  accent?: 'mint' | 'navy' | 'sky' | 'warning' | 'danger';
  className?: string;
}

const ACCENT_DOT: Record<NonNullable<Props['accent']>, string> = {
  mint: 'bg-brand-mint',
  navy: 'bg-brand-navy',
  sky: 'bg-brand-sky',
  warning: 'bg-amber-400',
  danger: 'bg-brand-mint',
};

export function KpiCard({ label, value, hint, Icon, accent = 'mint', className }: Props) {
  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className={cn('h-1.5 w-1.5 rounded-full', ACCENT_DOT[accent])} />
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
            </div>
            <p className="mt-3 text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
            {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
          </div>
          {Icon && (
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
              <Icon className="h-5 w-5" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
