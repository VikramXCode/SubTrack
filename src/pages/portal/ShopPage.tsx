import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '@/hooks/useProducts';
import { formatCurrency } from '@/lib/utils';
import { SearchInput } from '@/components/ui/search-input';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, ShoppingCart, Eye } from 'lucide-react';
import { ShopGridSkeleton } from '@/components/ui/loading-skeletons';
import type { Product } from '@/types';

export default function ShopPage() {
  const { data: products, isLoading } = useProducts();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const filtered = (products || [])
    .filter(p => !p.isArchived)
    .filter(p => typeFilter === 'all' || p.type === typeFilter)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="text-center py-8">
        <h1 className="text-3xl font-bold">Shop</h1>
        <p className="text-muted-foreground mt-2">Browse our subscription products</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between max-w-4xl mx-auto">
        <SearchInput value={search} onChange={setSearch} placeholder="Search products..." className="w-full sm:w-80" />
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="service">Services</SelectItem>
            <SelectItem value="goods">Goods</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <ShopGridSkeleton />
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">No products found</div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product: Product) => (
            <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-muted/50 hover:border-primary/20">
              <div className="h-40 bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center">
                <ShoppingCart className="h-12 w-12 text-primary/30 group-hover:scale-110 transition-transform" />
              </div>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg leading-tight">{product.name}</h3>
                  <span className="text-xs uppercase tracking-wide text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{product.type}</span>
                </div>
                {product.description && <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.description}</p>}
                <div className="flex items-center justify-between mt-3">
                  <div>
                    <p className="text-2xl font-bold">{formatCurrency(product.salesPrice)}</p>
                    {product.recurringPrices?.length > 0 && (
                      <p className="text-xs text-muted-foreground">from {formatCurrency(Math.min(...product.recurringPrices.map(rp => rp.price)))}/period</p>
                    )}
                  </div>
                  <Button size="sm" asChild>
                    <Link to={`/portal/product/${product.id}`}><Eye className="h-4 w-4 mr-1" />View</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
