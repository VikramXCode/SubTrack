import { cn } from '@/lib/utils';
import { ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './button';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backLink?: string;
  actions?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export function PageHeader({ 
  title, 
  subtitle, 
  backLink, 
  actions, 
  className,
  children 
}: PageHeaderProps) {
  return (
    <div className={cn('border-b bg-card', className)}>
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {backLink && (
              <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                <Link to={backLink}>
                  <ChevronLeft className="h-4 w-4" />
                </Link>
              </Button>
            )}
            <div>
              <h1 className="text-xl font-semibold text-foreground">{title}</h1>
              {subtitle && (
                <p className="text-sm text-muted-foreground">{subtitle}</p>
              )}
            </div>
          </div>
          {actions && (
            <div className="flex items-center gap-2">
              {actions}
            </div>
          )}
        </div>
        {children && <div className="mt-4">{children}</div>}
      </div>
    </div>
  );
}
