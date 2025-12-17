import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { DashboardLayout } from './components/DashboardLayout';

// User Components
import { MyVehicles } from './components/user/MyVehicles';
import { VehicleHealth } from './components/user/VehicleHealth';
import { Services } from './components/user/Services';
import { Alerts } from './components/user/Alerts';
import { History } from './components/user/History';
import { Profile } from './components/user/Profile';

// Admin Components
import { Overview } from './components/admin/Overview';
import { FleetMonitoring } from './components/admin/FleetMonitoring';
import { AgenticAIConsole } from './components/admin/AgenticAIConsole';
import { AIRecommendations } from './components/admin/AIRecommendations';
import { ManufacturingInsights } from './components/admin/ManufacturingInsights';
import { Scheduling } from './components/admin/Scheduling';

type UserRole = 'user' | 'admin' | null;

function App() {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [currentView, setCurrentView] = useState<string>('');

  const handleLogin = (role: 'user' | 'admin') => {
    setUserRole(role);
    setCurrentView(role === 'admin' ? 'overview' : 'vehicles');
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentView('');
  };

  const renderContent = () => {
    if (userRole === 'user') {
      switch (currentView) {
        case 'vehicles': return <MyVehicles />;
        case 'health': return <VehicleHealth />;
        case 'services': return <Services />;
        case 'alerts': return <Alerts />;
        case 'history': return <History />;
        case 'profile': return <Profile />;
        default: return <MyVehicles />;
      }
    } else if (userRole === 'admin') {
      switch (currentView) {
        case 'overview': return <Overview />;
        case 'fleet': return <FleetMonitoring />;
        case 'ai-console': return <AgenticAIConsole />;
        case 'recommendations': return <AIRecommendations />;
        case 'insights': return <ManufacturingInsights />;
        case 'scheduling': return <Scheduling />;
        default: return <Overview />;
      }
    }
    return null;
  };

  if (!userRole) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <DashboardLayout
      role={userRole}
      currentView={currentView}
      onViewChange={setCurrentView}
      onLogout={handleLogout}
    >
      {renderContent()}
    </DashboardLayout>
  );
}

export default App;
