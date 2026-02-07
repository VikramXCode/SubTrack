import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface StateBarItem {
  key: string;
  label: string;
}

interface StateBarProps {
  items: StateBarItem[];
  currentState: string;
  className?: string;
}

export function StateBar({ items, currentState, className }: StateBarProps) {
  const currentIndex = items.findIndex(item => item.key === currentState);

  return (
    <div className={cn('flex items-center', className)}>
      {items.map((item, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isUpcoming = index > currentIndex;

        return (
          <div key={item.key} className="flex items-center">
            <div
              className={cn(
                'relative px-4 py-2 text-sm font-medium transition-all rounded-md',
                isCompleted && 'bg-success text-success-foreground',
                isCurrent && 'bg-primary text-primary-foreground',
                isUpcoming && 'bg-muted text-muted-foreground'
              )}
            >
              <span className="flex items-center gap-1.5">
                {isCompleted && <Check className="h-3.5 w-3.5" />}
                {item.label}
              </span>
            </div>
            {index < items.length - 1 && (
              <div
                className={cn(
                  'h-0.5 w-8 transition-all',
                  index < currentIndex ? 'bg-success' : 'bg-muted'
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// Subscription states
export const subscriptionStates: StateBarItem[] = [
  { key: 'draft', label: 'Draft' },
  { key: 'quotation_sent', label: 'Quotation Sent' },
  { key: 'confirmed', label: 'Confirmed' },
];

// Invoice states
export const invoiceStates: StateBarItem[] = [
  { key: 'draft', label: 'Draft' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'paid', label: 'Paid' },
];
