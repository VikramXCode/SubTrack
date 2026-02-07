import { useSubscriptions } from '@/hooks/useSubscriptions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { Loader2 } from 'lucide-react';

const COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function ReportingPage() {
  const { data: subscriptions, isLoading } = useSubscriptions();

  if (isLoading) {
    return <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  const subs = subscriptions || [];

  // State distribution
  const stateData = [
    { name: 'Draft', value: subs.filter(s => s.state === 'draft').length },
    { name: 'Sent', value: subs.filter(s => s.state === 'quotation_sent').length },
    { name: 'Confirmed', value: subs.filter(s => s.state === 'confirmed').length },
    { name: 'Cancelled', value: subs.filter(s => s.state === 'cancelled').length },
    { name: 'Closed', value: subs.filter(s => s.state === 'closed').length },
  ].filter(d => d.value > 0);

  // Revenue by subscription
  const revenueData = subs
    .filter(s => s.state === 'confirmed')
    .map(s => ({
      name: s.number,
      revenue: s.orderLines.reduce((sum, l) => sum + l.amount, 0),
    }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 10);

  // Monthly creation counts (last 6 months)
  const now = new Date();
  const monthlyData = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    const month = d.toLocaleString('default', { month: 'short', year: '2-digit' });
    const count = subs.filter(s => {
      if (!s.createdAt) return false;
      const cd = new Date(s.createdAt);
      return cd.getMonth() === d.getMonth() && cd.getFullYear() === d.getFullYear();
    }).length;
    return { month, subscriptions: count };
  });

  // Invoice states
  const allInvoices = subs.flatMap(s => s.invoices || []);
  const invoiceStateData = [
    { name: 'Draft', value: allInvoices.filter(i => i.state === 'draft').length },
    { name: 'Confirmed', value: allInvoices.filter(i => i.state === 'confirmed').length },
    { name: 'Paid', value: allInvoices.filter(i => i.state === 'paid').length },
    { name: 'Cancelled', value: allInvoices.filter(i => i.state === 'cancelled').length },
  ].filter(d => d.value > 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Reporting</h1>
        <p className="text-muted-foreground mt-1">Business analytics and insights</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: 'Total Subscriptions', value: subs.length },
          { label: 'Active', value: subs.filter(s => s.state === 'confirmed').length },
          { label: 'Total Invoices', value: allInvoices.length },
          { label: 'Paid Invoices', value: allInvoices.filter(i => i.state === 'paid').length },
        ].map(s => (
          <Card key={s.label}>
            <CardContent className="p-4 text-center">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{s.label}</p>
              <p className="text-3xl font-bold mt-1">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Subscription States</CardTitle></CardHeader>
          <CardContent>
            {stateData.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={stateData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value" nameKey="name">
                    {stateData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[260px] flex items-center justify-center text-muted-foreground text-sm">No data</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Invoice States</CardTitle></CardHeader>
          <CardContent>
            {invoiceStateData.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={invoiceStateData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value" nameKey="name">
                    {invoiceStateData.map((_, i) => <Cell key={i} fill={COLORS[(i + 2) % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[260px] flex items-center justify-center text-muted-foreground text-sm">No invoice data</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Top Revenue Subscriptions</CardTitle></CardHeader>
          <CardContent>
            {revenueData.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[260px] flex items-center justify-center text-muted-foreground text-sm">No revenue data</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Monthly Subscriptions</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="subscriptions" stroke="#06b6d4" strokeWidth={2} dot={{ fill: '#06b6d4' }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
