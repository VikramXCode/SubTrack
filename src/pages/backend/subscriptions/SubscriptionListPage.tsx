import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { SearchInput } from '@/components/ui/search-input';
import { StatusBadge } from '@/components/ui/status-badge';
import { Button } from '@/components/ui/button';
import { Plus, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Subscription } from '@/types';

const stateColors: Record<string, 'default' | 'info' | 'success' | 'warning' | 'destructive'> = {
  draft: 'default',
  quotation_sent: 'info',
  confirmed: 'success',
  cancelled: 'warning',
  closed: 'destructive',
};

export default function SubscriptionListPage() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { data: subscriptions, isLoading } = useSubscriptions();

  const filtered = (subscriptions || [])
    .filter(s =>
      s.number.toLowerCase().includes(search.toLowerCase()) ||
      s.customer?.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.state.toLowerCase().includes(search.toLowerCase())
    );

  const columns = [
    { key: 'number' as const, header: 'Number', sortable: true, render: (s: Subscription) => <span className="font-medium">{s.number}</span> },
    { key: 'customer' as const, header: 'Customer', render: (s: Subscription) => s.customer?.name || '-' },
    { key: 'state' as const, header: 'Status', render: (s: Subscription) => <StatusBadge status={s.state.replace('_', ' ')} variant={stateColors[s.state] || 'default'} /> },
    { key: 'startDate' as const, header: 'Start Date', render: (s: Subscription) => s.startDate ? new Date(s.startDate).toLocaleDateString() : '-' },
    { key: 'nextInvoiceDate' as const, header: 'Next Invoice', render: (s: Subscription) => s.nextInvoiceDate ? new Date(s.nextInvoiceDate).toLocaleDateString() : '-' },
    { key: 'orderLines' as const, header: 'Lines', render: (s: Subscription) => s.orderLines?.length || 0 },
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Subscriptions"
        subtitle={`${filtered.length} subscriptions`}
        actions={<Button size="sm" asChild><Link to="/backend/subscriptions/new"><Plus className="h-4 w-4 mr-1" />New Subscription</Link></Button>}
      >
        <SearchInput value={search} onChange={setSearch} placeholder="Search subscriptions..." />
      </PageHeader>

      {isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          keyExtractor={(s) => String(s.id)}
          onRowClick={(s) => navigate(`/backend/subscriptions/${s.id}`)}
          emptyMessage="No subscriptions found"
        />
      )}
    </div>
  );
}
