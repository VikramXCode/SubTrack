import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { SearchInput } from '@/components/ui/search-input';
import { StatusBadge } from '@/components/ui/status-badge';
import { Loader2 } from 'lucide-react';

const stateColors: Record<string, 'default' | 'info' | 'success' | 'warning' | 'destructive'> = {
  draft: 'default',
  confirmed: 'success',
  cancelled: 'warning',
  paid: 'info',
};

export default function InvoiceListPage() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { data: subscriptions, isLoading } = useSubscriptions();

  // Flatten invoices from all subscriptions
  const allInvoices = (subscriptions || []).flatMap(sub =>
    (sub.invoices || []).map(inv => ({ ...inv, subscriptionName: sub.name, customerName: sub.customer?.name || '-' }))
  );

  const filtered = allInvoices.filter(inv =>
    inv.name.toLowerCase().includes(search.toLowerCase()) ||
    inv.subscriptionName.toLowerCase().includes(search.toLowerCase()) ||
    inv.customerName.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: 'name' as const, header: 'Invoice', sortable: true, render: (i: any) => <span className="font-medium">{i.name}</span> },
    { key: 'subscriptionName' as const, header: 'Subscription' },
    { key: 'customerName' as const, header: 'Customer' },
    { key: 'state' as const, header: 'Status', render: (i: any) => <StatusBadge status={i.state} variant={stateColors[i.state] || 'default'} /> },
    { key: 'createdAt' as const, header: 'Date', render: (i: any) => new Date(i.createdAt).toLocaleDateString() },
  ];

  return (
    <div className="space-y-4">
      <PageHeader title="Invoices" subtitle={`${filtered.length} invoices`}>
        <SearchInput value={search} onChange={setSearch} placeholder="Search invoices..." />
      </PageHeader>

      {isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          keyExtractor={(i) => String(i.id)}
          onRowClick={(i) => navigate(`/backend/invoices/${i.id}`)}
          emptyMessage="No invoices found"
        />
      )}
    </div>
  );
}
