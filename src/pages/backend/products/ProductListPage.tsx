import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts, useDeleteProduct, useArchiveProduct } from '@/hooks/useProducts';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { SearchInput } from '@/components/ui/search-input';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Archive, Loader2 } from 'lucide-react';
import { ListPageSkeleton } from '@/components/ui/loading-skeletons';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import type { Product } from '@/types';
import { formatCurrency } from '@/lib/utils';

export default function ProductListPage() {
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const navigate = useNavigate();
  const { data: products, isLoading } = useProducts();
  const deleteMutation = useDeleteProduct();
  const archiveMutation = useArchiveProduct();

  const filtered = (products || [])
    .filter(p => !p.isArchived)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.type.toLowerCase().includes(search.toLowerCase()));

  const columns = [
    { key: 'name' as const, header: 'Name', sortable: true, render: (p: Product) => <span className="font-medium">{p.name}</span> },
    { key: 'type' as const, header: 'Type', render: (p: Product) => <span className="capitalize text-muted-foreground">{p.type}</span> },
    { key: 'salesPrice' as const, header: 'Sales Price', sortable: true, render: (p: Product) => formatCurrency(p.salesPrice) },
    { key: 'costPrice' as const, header: 'Cost', render: (p: Product) => formatCurrency(p.costPrice) },
    { key: 'variants' as const, header: 'Variants', render: (p: Product) => p.variants?.length || 0 },
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Products"
        subtitle={`${filtered.length} products`}
        actions={
          <div className="flex items-center gap-2">
            {selectedIds.length > 0 && (
              <>
                <Button variant="outline" size="sm" onClick={() => {
                  selectedIds.forEach(id => archiveMutation.mutate(Number(id)));
                  setSelectedIds([]);
                }}>
                  <Archive className="h-4 w-4 mr-1" /> Archive ({selectedIds.length})
                </Button>
                <Button variant="destructive" size="sm" onClick={() => setShowDeleteDialog(true)}>
                  <Trash2 className="h-4 w-4 mr-1" /> Delete ({selectedIds.length})
                </Button>
              </>
            )}
            <Button size="sm" asChild><Link to="/backend/products/new"><Plus className="h-4 w-4 mr-1" />New Product</Link></Button>
          </div>
        }
      >
        <SearchInput value={search} onChange={setSearch} placeholder="Search products..." />
      </PageHeader>

      {isLoading ? (
        <ListPageSkeleton />
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          keyExtractor={(p) => String(p.id)}
          onRowClick={(p) => navigate(`/backend/products/${p.id}`)}
          selectable
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          emptyMessage="No products found"
        />
      )}

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Permanently delete {selectedIds.length} product(s)?</AlertDialogTitle>
            <AlertDialogDescription>
              This action <strong>cannot be undone</strong>. Products currently used in subscriptions or orders cannot be deleted.
              <br /><br />
              <strong>Tip:</strong> Use <strong>Archive</strong> instead to hide products while preserving data integrity.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => {
              selectedIds.forEach(id => deleteMutation.mutate(Number(id)));
              setSelectedIds([]);
              setShowDeleteDialog(false);
            }} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete Permanently
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
