import { usePortalOrders, useRenewPortalOrder, useClosePortalOrder } from '@/hooks/usePortalOrders';
import { StatusBadge } from '@/components/ui/status-badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, RefreshCw, Lock, FileText, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { PortalOrder } from '@/types';

export default function OrdersPage() {
  const { data: orders, isLoading } = usePortalOrders();
  const renewMutation = useRenewPortalOrder();
  const closeMutation = useClosePortalOrder();
  const navigate = useNavigate();

  if (isLoading) {
    return <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-16">
        <Package className="h-16 w-16 text-muted-foreground/40 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">No Orders Yet</h2>
        <p className="text-muted-foreground mb-6">Start shopping to create your first subscription order.</p>
        <Button onClick={() => navigate('/portal/shop')}>Browse Shop</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold">My Orders</h1>

      <div className="space-y-4">
        {orders.map((order: PortalOrder) => (
          <Card key={order.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold">{order.number}</h3>
                    <StatusBadge status={order.state} />
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-muted-foreground">
                    {order.recurringPlan && <p>Plan: {order.recurringPlan.name}</p>}
                    {order.startDate && <p>Started: {new Date(order.startDate).toLocaleDateString()}</p>}
                    {order.nextInvoiceDate && <p>Next Invoice: {new Date(order.nextInvoiceDate).toLocaleDateString()}</p>}
                    <p>{order.orderLines?.length || 0} line(s)</p>
                  </div>
                  {order.orderLines && order.orderLines.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {order.orderLines.map(line => (
                        <span key={line.id} className="text-xs bg-muted px-2 py-1 rounded-full">
                          {line.product?.name || `Product #${line.productId}`} x{line.quantity}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex gap-2 shrink-0">
                  {order.invoices && order.invoices.length > 0 && (
                    <Button variant="outline" size="sm" onClick={() => navigate(`/portal/invoice/${order.invoices![0].id}`)}>
                      <FileText className="h-4 w-4 mr-1" /> Invoices
                    </Button>
                  )}
                  {order.state === 'confirmed' && (
                    <>
                      <Button variant="secondary" size="sm" onClick={() => renewMutation.mutate(order.id)} disabled={renewMutation.isPending}>
                        <RefreshCw className="h-4 w-4 mr-1" /> Renew
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => closeMutation.mutate(order.id)} disabled={closeMutation.isPending}>
                        <Lock className="h-4 w-4 mr-1" /> Close
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
