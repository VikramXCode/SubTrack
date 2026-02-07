import { useSubscriptions } from '@/hooks/useSubscriptions';
import { useProducts } from '@/hooks/useProducts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { RefreshCw, IndianRupee, FileText, CheckCircle, Clock, TrendingDown, Loader2 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { DashboardSkeleton } from '@/components/ui/loading-skeletons';

const COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

export default function DashboardPage() {
  const { data: subscriptions, isLoading: subsLoading } = useSubscriptions();
  const { data: products, isLoading: prodsLoading } = useProducts();

  const isLoading = subsLoading || prodsLoading;

  const stats = {
    activeSubscriptions: subscriptions?.filter(s => s.state === 'confirmed').length || 0,
    totalSubscriptions: subscriptions?.length || 0,
    draftSubs: subscriptions?.filter(s => s.state === 'draft').length || 0,
    totalProducts: products?.filter(p => !p.isArchived).length || 0,
    monthlyRevenue: subscriptions
      ?.filter(s => s.state === 'confirmed')
      .reduce((sum, s) => sum + s.orderLines.reduce((a, l) => a + l.amount, 0), 0) || 0,
  };

  const subsByState = [
    { label: 'Draft', value: subscriptions?.filter(s => s.state === 'draft').length || 0 },
    { label: 'Sent', value: subscriptions?.filter(s => s.state === 'quotation_sent').length || 0 },
    { label: 'Confirmed', value: subscriptions?.filter(s => s.state === 'confirmed').length || 0 },
    { label: 'Cancelled', value: subscriptions?.filter(s => s.state === 'cancelled').length || 0 },
    { label: 'Closed', value: subscriptions?.filter(s => s.state === 'closed').length || 0 },
  ].filter(s => s.value > 0);

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  const statCards = [
    { title: 'Active Subscriptions', value: stats.activeSubscriptions, icon: RefreshCw, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Monthly Revenue', value: formatCurrency(stats.monthlyRevenue), icon: IndianRupee, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Total Subscriptions', value: stats.totalSubscriptions, icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { title: 'Active Products', value: stats.totalProducts, icon: CheckCircle, color: 'text-violet-600', bg: 'bg-violet-50' },
    { title: 'Draft Subs', value: stats.draftSubs, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your subscription business</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {statCards.map((stat) => (
          <Card key={stat.title} className="relative overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">Subscriptions by Status</CardTitle>
          </CardHeader>
          <CardContent>
            {subsByState.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={subsByState}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={4}
                    dataKey="value"
                    nameKey="label"
                  >
                    {subsByState.map((_, idx) => (
                      <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[280px] text-muted-foreground text-sm">
                No subscription data yet
              </div>
            )}
            <div className="flex flex-wrap gap-4 justify-center mt-2">
              {subsByState.map((item, idx) => (
                <div key={item.label} className="flex items-center gap-2 text-sm">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-semibold">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">Products Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {products?.filter(p => !p.isArchived).map(product => (
                <div key={product.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-medium text-sm">{product.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{product.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">{formatCurrency(product.salesPrice)}</p>
                    <p className="text-xs text-muted-foreground">{product.variants?.length || 0} variants</p>
                  </div>
                </div>
              ))}
              {(!products || products.length === 0) && (
                <div className="text-center text-muted-foreground text-sm py-8">No products yet</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
