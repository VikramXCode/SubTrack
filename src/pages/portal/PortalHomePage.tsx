import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingBag, Package, FileText, Shield, ArrowRight, Zap, Globe, BarChart3 } from 'lucide-react';

const features = [
  { icon: Package, title: 'Product Catalog', desc: 'Browse our curated selection of subscription services and goods.' },
  { icon: Zap, title: 'Instant Checkout', desc: 'Quick and seamless ordering with secure payment processing.' },
  { icon: Globe, title: 'Self-Service Portal', desc: 'Manage subscriptions, view invoices, and track orders anytime.' },
  { icon: BarChart3, title: 'Transparent Billing', desc: 'Clear pricing with detailed invoices and payment history.' },
];

export default function PortalHomePage() {
  const { user } = useAuth();

  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="text-center py-16 px-4">
        <div className="animate-fade-in max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Welcome{user ? `, ${user.name}` : ''} to{' '}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">SubTrack</span>
          </h1>
          <p className="text-lg text-muted-foreground mt-4 max-w-xl mx-auto">
            Your one-stop portal for managing subscriptions, browsing products, and keeping track of your orders.
          </p>
          <div className="flex gap-3 justify-center mt-8">
            <Button size="lg" asChild>
              <Link to="/portal/shop"><ShoppingBag className="h-5 w-5 mr-2" />Browse Shop</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/portal/orders">My Orders</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {features.map((f) => (
            <Card key={f.title} className="group hover:shadow-lg transition-all duration-300 border-muted/50 hover:border-primary/20">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Quick Links</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { to: '/portal/shop', icon: ShoppingBag, label: 'Shop Products', desc: 'Browse and order' },
              { to: '/portal/orders', icon: FileText, label: 'My Orders', desc: 'Track subscriptions' },
              { to: '/portal/account', icon: Shield, label: 'Account', desc: 'Profile & settings' },
            ].map(link => (
              <Link key={link.to} to={link.to} className="group">
                <Card className="hover:shadow-md transition-all hover:border-primary/30">
                  <CardContent className="p-5 flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <link.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium">{link.label}</p>
                      <p className="text-xs text-muted-foreground">{link.desc}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
