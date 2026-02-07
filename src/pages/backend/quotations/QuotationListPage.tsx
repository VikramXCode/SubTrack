import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuotationRequests } from '@/hooks/useQuotationRequests';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Clock, MessageSquare, CheckCircle, XCircle, Edit } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const statusConfig = {
  pending: { label: 'Pending', variant: 'secondary' as const, icon: Clock },
  quoted: { label: 'Quoted', variant: 'default' as const, icon: MessageSquare },
  accepted: { label: 'Accepted', variant: 'default' as const, icon: CheckCircle },
  rejected: { label: 'Rejected', variant: 'destructive' as const, icon: XCircle },
  negotiating: { label: 'Negotiating', variant: 'outline' as const, icon: MessageSquare },
};

export default function QuotationListPage() {
  const navigate = useNavigate();
  const { quotationRequests, fetchQuotationRequests, updateQuotationStatus } = useQuotationRequests();
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    quotedPrice: '',
    adminNotes: '',
  });

  useEffect(() => {
    fetchQuotationRequests(statusFilter ? { status: statusFilter } : undefined);
  }, [statusFilter, fetchQuotationRequests]);

  const handleOpenDialog = (request: any) => {
    setSelectedRequest(request);
    setQuoteForm({
      quotedPrice: request.quotedPrice?.toString() || '',
      adminNotes: request.adminNotes || '',
    });
    setDialogOpen(true);
  };

  const handleSendQuote = async () => {
    if (!selectedRequest) return;
    
    try {
      await updateQuotationStatus(
        selectedRequest.id,
        'quoted',
        {
          quotedPrice: parseFloat(quoteForm.quotedPrice),
          adminNotes: quoteForm.adminNotes,
        }
      );
      setDialogOpen(false);
      setSelectedRequest(null);
    } catch {
      // Error handled by hook
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Quotation Requests"
        actions={
          <div className="flex gap-2 items-center">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="quoted">Quoted</SelectItem>
                <SelectItem value="negotiating">Negotiating</SelectItem>
                <SelectItem value="accepted">Accepted</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        }
      />

      <DataTable
        columns={[
          {
            key: 'id' as const,
            header: 'ID',
            render: (req: any) => `#${req.id}`,
          },
          {
            key: 'user' as const,
            header: 'Customer',
            render: (req: any) => (
              <div>
                <div className="font-medium">{req.user?.name || '-'}</div>
                <div className="text-xs text-muted-foreground">{req.user?.email || '-'}</div>
              </div>
            ),
          },
          {
            key: 'product' as const,
            header: 'Product',
            render: (req: any) => req.product?.name || '-',
          },
          {
            key: 'quantity' as const,
            header: 'Quantity',
          },
          {
            key: 'requestedPrice' as const,
            header: 'Requested Price',
            render: (req: any) => req.requestedPrice ? `$${req.requestedPrice.toFixed(2)}` : '-',
          },
          {
            key: 'quotedPrice' as const,
            header: 'Quoted Price',
            render: (req: any) => req.quotedPrice ? `$${req.quotedPrice.toFixed(2)}` : '-',
          },
          {
            key: 'status' as const,
            header: 'Status',
            render: (req: any) => {
              const config = statusConfig[req.status as keyof typeof statusConfig];
              const Icon = config.icon;
              return (
                <Badge variant={config.variant}>
                  <Icon className="h-3 w-3 mr-1" />
                  {config.label}
                </Badge>
              );
            },
          },
          {
            key: 'createdAt' as const,
            header: 'Date',
            render: (req: any) => new Date(req.createdAt).toLocaleDateString(),
          },
          {
            key: 'actions' as const,
            header: 'Actions',
            render: (req: any) => (
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleOpenDialog(req)}
              >
                <Edit className="h-3 w-3 mr-1" />
                {req.status === 'pending' ? 'Send Quote' : 'Edit Quote'}
              </Button>
            ),
          },
        ]}
        data={quotationRequests}
        keyExtractor={req => String(req.id)}
        emptyMessage="No quotation requests"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedRequest?.status === 'pending' ? 'Send Quote' : 'Edit Quote'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Customer</Label>
              <div className="text-sm">{selectedRequest?.user?.name} ({selectedRequest?.user?.email})</div>
            </div>
            <div className="space-y-2">
              <Label>Product</Label>
              <div className="text-sm">{selectedRequest?.product?.name}</div>
            </div>
            <div className="space-y-2">
              <Label>Quantity</Label>
              <div className="text-sm">{selectedRequest?.quantity}</div>
            </div>
            {selectedRequest?.requestedPrice && (
              <div className="space-y-2">
                <Label>Customer's Requested Price</Label>
                <div className="text-sm font-medium text-primary">
                  ${selectedRequest.requestedPrice.toFixed(2)} per unit
                </div>
              </div>
            )}
            {selectedRequest?.notes && (
              <div className="space-y-2">
                <Label>Customer Notes</Label>
                <div className="text-sm text-muted-foreground">{selectedRequest.notes}</div>
              </div>
            )}
            <div className="space-y-2">
              <Label>Quoted Price (per unit) *</Label>
              <Input
                type="number"
                step="0.01"
                value={quoteForm.quotedPrice}
                onChange={e => setQuoteForm({ ...quoteForm, quotedPrice: e.target.value })}
                placeholder="Enter your quoted price"
              />
            </div>
            <div className="space-y-2">
              <Label>Admin Notes (internal)</Label>
              <Textarea
                value={quoteForm.adminNotes}
                onChange={e => setQuoteForm({ ...quoteForm, adminNotes: e.target.value })}
                placeholder="Add internal notes about this quotation"
                rows={3}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSendQuote} disabled={!quoteForm.quotedPrice}>
                Send Quote
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
