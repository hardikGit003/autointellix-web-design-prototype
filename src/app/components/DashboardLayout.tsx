import { ReactNode, useState } from 'react';
import { 
  Car, 
  Activity, 
  Wrench, 
  Bell, 
  History, 
  User, 
  LayoutDashboard,
  Cpu,
  TrendingUp,
  Factory,
  Calendar,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { Button } from './ui/button';
import { cn } from './ui/utils';

interface DashboardLayoutProps {
  role: 'user' | 'admin';
  currentView: string;
  onViewChange: (view: string) => void;
  onLogout: () => void;
  children: ReactNode;
}

export function DashboardLayout({ role, currentView, onViewChange, onLogout, children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const userNavItems = [
    { id: 'vehicles', label: 'My Vehicles', icon: Car },
    { id: 'health', label: 'Vehicle Health', icon: Activity },
    { id: 'services', label: 'Services', icon: Wrench },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'history', label: 'History', icon: History },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const adminNavItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'fleet', label: 'Fleet Monitoring', icon: Car },
    { id: 'ai-console', label: 'Agentic AI Console', icon: Cpu },
    { id: 'recommendations', label: 'AI Recommendations', icon: TrendingUp },
    { id: 'insights', label: 'Manufacturing/RCA', icon: Factory },
    { id: 'scheduling', label: 'Scheduling', icon: Calendar },
  ];

  const navItems = role === 'admin' ? adminNavItems : userNavItems;

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col",
          sidebarOpen ? "w-64" : "w-20"
        )}
      >
        {/* Header */}
        <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary/20 rounded-lg">
                <Car className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-bold">AutoIntelliX</h2>
                <p className="text-xs text-muted-foreground">
                  {role === 'admin' ? 'Admin Panel' : 'User Portal'}
                </p>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2"
          >
            {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all",
                  isActive 
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg" 
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <Icon className={cn("w-5 h-5 flex-shrink-0", isActive && "animate-pulse")} />
                {sidebarOpen && <span className="text-sm">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-sidebar-border">
          <Button
            variant="ghost"
            onClick={onLogout}
            className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="ml-3">Logout</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {navItems.find(item => item.id === currentView)?.label || 'Dashboard'}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {role === 'admin' ? 'Fleet Management & AI Analytics' : 'Your Vehicle Intelligence Hub'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-lg">
                <p className="text-xs text-muted-foreground">Status</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm">System Online</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          {children}
        </div>
      </main>
    </div>
  );
}
