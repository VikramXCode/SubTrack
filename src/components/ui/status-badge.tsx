import { cn } from '@/lib/utils';
import { Badge } from './badge';

type Status = 'draft' | 'quotation_sent' | 'confirmed' | 'cancelled' | 'closed' | 'paid' | 'pending';

interface StatusBadgeProps {
  status: Status | string;
  className?: string;
}

const statusConfig: Record<string, { label: string; className: string }> = {
  draft: { label: 'Draft', className: 'bg-muted text-muted-foreground hover:bg-muted' },
  quotation_sent: { label: 'Quotation Sent', className: 'bg-info/10 text-info hover:bg-info/20' },
  confirmed: { label: 'Confirmed', className: 'bg-success/10 text-success hover:bg-success/20' },
  cancelled: { label: 'Cancelled', className: 'bg-destructive/10 text-destructive hover:bg-destructive/20' },
  closed: { label: 'Closed', className: 'bg-purple-100 text-purple-700 hover:bg-purple-200' },
  paid: { label: 'Paid', className: 'bg-success/10 text-success hover:bg-success/20' },
  pending: { label: 'Pending', className: 'bg-warning/10 text-warning hover:bg-warning/20' },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] || { label: status, className: 'bg-muted text-muted-foreground' };

  return (
    <Badge 
      variant="outline" 
      className={cn('font-medium border-0', config.className, className)}
    >
      {config.label}
    </Badge>
  );
}
