import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  LayoutDashboard,
  Package,
  RefreshCw,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  User,
  Users,
  LogOut,
  FileText,
  Tag,
  FileCheck,
  CreditCard,
  Percent,
  Receipt,
  Layers,
  Menu,
  MessageSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const mainNavItems = [
  { label: 'Dashboard', href: '/backend/dashboard', icon: LayoutDashboard },
  { label: 'Products', href: '/backend/products', icon: Package },
  { label: 'Subscriptions', href: '/backend/subscriptions', icon: RefreshCw },
  { label: 'Invoices', href: '/backend/invoices', icon: FileText },
  { label: 'Quotations', href: '/backend/quotations', icon: MessageSquare },
  { label: 'Reporting', href: '/backend/reporting', icon: BarChart3 },
];

const configItems = [
  { label: 'Recurring Plans', href: '/backend/config/plans', icon: RefreshCw },
  { label: 'Templates', href: '/backend/config/templates', icon: FileCheck },
  { label: 'Payment Terms', href: '/backend/config/payment-terms', icon: CreditCard },
  { label: 'Discounts', href: '/backend/config/discounts', icon: Percent },
  { label: 'Taxes', href: '/backend/config/taxes', icon: Receipt },
  { label: 'Attributes', href: '/backend/config/attributes', icon: Layers },
];

interface BackendNavbarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function BackendNavbar({ collapsed, onToggle }: BackendNavbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [configOpen, setConfigOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (href: string) => {
    if (href === '/backend/dashboard') return location.pathname === '/backend/dashboard';
    return location.pathname.startsWith(href);
  };

  const NavItem = ({ item, indent = false }: { item: typeof mainNavItems[0]; indent?: boolean }) => {
    const active = isActive(item.href);
    const content = (
      <Link
        to={item.href}
        className={cn(
          'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
          indent && !collapsed && 'ml-3',
          active
            ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25'
            : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground',
        )}
      >
        <item.icon className={cn('h-4.5 w-4.5 shrink-0', active && 'text-primary-foreground')} />
        {!collapsed && <span className="truncate">{item.label}</span>}
      </Link>
    );

    if (collapsed) {
      return (
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>{content}</TooltipTrigger>
          <TooltipContent side="right" className="font-medium">
            {item.label}
          </TooltipContent>
        </Tooltip>
      );
    }
    return content;
  };

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-50 flex flex-col border-r bg-sidebar transition-all duration-300',
        collapsed ? 'w-[68px]' : 'w-[260px]',
      )}
    >
      {/* Logo */}
      <div className={cn(
        'flex h-16 items-center border-b border-sidebar-border px-4',
        collapsed ? 'justify-center' : 'justify-between'
      )}>
        {!collapsed && (
          <Link to="/backend/dashboard" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <LayoutDashboard className="h-4.5 w-4.5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold tracking-tight text-sidebar-foreground">SubTrack</span>
          </Link>
        )}
        {collapsed && (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <LayoutDashboard className="h-4.5 w-4.5 text-primary-foreground" />
          </div>
        )}
      </div>

      {/* Nav Content */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {/* Main Section */}
        {!collapsed && (
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground/40">
            Main
          </p>
        )}
        {mainNavItems.map(item => (
          <NavItem key={item.href} item={item} />
        ))}

        {/* Contacts - admin only */}
        {user?.role === 'admin' && (
          <NavItem item={{ label: 'Contacts', href: '/backend/contacts', icon: Users }} />
        )}

        {/* Config Section */}
        <div className="pt-4">
          {!collapsed && (
            <button
              onClick={() => setConfigOpen(!configOpen)}
              className="flex w-full items-center justify-between mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground/40 hover:text-sidebar-foreground/60 transition-colors"
            >
              Configuration
              <ChevronRight className={cn('h-3 w-3 transition-transform', configOpen && 'rotate-90')} />
            </button>
          )}
          {collapsed && <div className="border-t border-sidebar-border my-2" />}
          {(configOpen || collapsed) && configItems.map(item => (
            <NavItem key={item.href} item={item} indent />
          ))}
        </div>
      </nav>

      {/* User Section */}
      <div className="border-t border-sidebar-border p-3">
        {!collapsed ? (
          <div className="flex items-center gap-3 rounded-lg px-3 py-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-primary font-semibold text-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.name}</p>
              <p className="text-xs text-sidebar-foreground/50 capitalize">{user?.role}</p>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-sidebar-foreground/50 hover:text-sidebar-foreground" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="w-full h-10 text-sidebar-foreground/50 hover:text-sidebar-foreground" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Sign Out</TooltipContent>
          </Tooltip>
        )}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 flex h-6 w-6 items-center justify-center rounded-full border bg-background shadow-sm hover:bg-accent transition-colors"
      >
        {collapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
      </button>
    </aside>
  );
}
