import { Outlet } from 'react-router-dom';
import PortalNavbar from './PortalNavbar';

export default function PortalLayout() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PortalNavbar />
      <main className="flex-1 animate-fade-in">
        <Outlet />
      </main>
      <footer className="border-t bg-card/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-primary flex items-center justify-center">
                <span className="text-xs font-bold text-primary-foreground">S</span>
              </div>
              <span className="text-sm font-semibold">SubTrack</span>
            </div>
            <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} SubTrack. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
