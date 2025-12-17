import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { TrendingUp, TrendingDown, Car, AlertTriangle, DollarSign, Activity } from 'lucide-react';
import { mockFleetKPIs } from '../../data/mockData';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function Overview() {
  const vehicleStatusData = [
    { name: 'Healthy', value: mockFleetKPIs.healthyVehicles, color: '#10b981' },
    { name: 'Warning', value: mockFleetKPIs.warningVehicles, color: '#f59e0b' },
    { name: 'Critical', value: mockFleetKPIs.criticalVehicles, color: '#ef4444' },
  ];

  const monthlyTrends = [
    { month: 'Jul', alerts: 45, resolved: 42, predicted: 12 },
    { month: 'Aug', alerts: 52, resolved: 48, predicted: 15 },
    { month: 'Sep', alerts: 38, resolved: 36, predicted: 10 },
    { month: 'Oct', alerts: 61, resolved: 55, predicted: 18 },
    { month: 'Nov', alerts: 48, resolved: 46, predicted: 14 },
    { month: 'Dec', alerts: 42, resolved: 38, predicted: 11 },
  ];

  const costSavings = [
    { category: 'Preventive Maintenance', savings: 45000 },
    { category: 'Early Detection', savings: 38000 },
    { category: 'Parts Optimization', savings: 32000 },
    { category: 'Downtime Reduction', savings: 30000 },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Fleet</p>
                <p className="text-3xl font-bold">{mockFleetKPIs.totalVehicles}</p>
                <div className="flex items-center gap-1 text-xs text-green-500 mt-2">
                  <TrendingUp className="w-3 h-3" />
                  <span>+12 this month</span>
                </div>
              </div>
              <div className="p-3 bg-primary/20 rounded-lg">
                <Car className="w-8 h-8 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border-yellow-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Risk Score</p>
                <p className="text-3xl font-bold">{mockFleetKPIs.avgRiskScore}</p>
                <div className="flex items-center gap-1 text-xs text-green-500 mt-2">
                  <TrendingDown className="w-3 h-3" />
                  <span>-5% vs last month</span>
                </div>
              </div>
              <div className="p-3 bg-yellow-500/20 rounded-lg">
                <Activity className="w-8 h-8 text-yellow-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Predicted Failures</p>
                <p className="text-3xl font-bold">{mockFleetKPIs.predictedFailures}</p>
                <div className="flex items-center gap-1 text-xs text-green-500 mt-2">
                  <TrendingDown className="w-3 h-3" />
                  <span>-8 prevented</span>
                </div>
              </div>
              <div className="p-3 bg-red-500/20 rounded-lg">
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Cost Savings</p>
                <p className="text-3xl font-bold">${(mockFleetKPIs.maintenanceSavings / 1000).toFixed(0)}K</p>
                <div className="flex items-center gap-1 text-xs text-green-500 mt-2">
                  <TrendingUp className="w-3 h-3" />
                  <span>YTD savings</span>
                </div>
              </div>
              <div className="p-3 bg-green-500/20 rounded-lg">
                <DollarSign className="w-8 h-8 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fleet Health Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Fleet Health Distribution</CardTitle>
            <CardDescription>Current status across all vehicles</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={vehicleStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {vehicleStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#140a2e', 
                    border: '1px solid rgba(124, 58, 237, 0.2)',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-3 gap-4 mt-6">
              {vehicleStatusData.map((item) => (
                <div key={item.name} className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-muted-foreground">{item.name}</span>
                  </div>
                  <p className="text-xl font-bold">{item.value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Fleet Uptime */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Fleet Performance Metrics</CardTitle>
            <CardDescription>Key operational indicators</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Fleet Uptime</span>
                  <span className="text-2xl font-bold text-green-500">{mockFleetKPIs.uptime}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div
                    className="h-3 rounded-full bg-gradient-to-r from-green-500 to-green-400"
                    style={{ width: `${mockFleetKPIs.uptime}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">AI Accuracy</span>
                  <span className="text-2xl font-bold text-primary">94.2%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div
                    className="h-3 rounded-full bg-gradient-to-r from-primary to-accent"
                    style={{ width: '94.2%' }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="p-4 bg-muted/50 rounded-lg text-center">
                <p className="text-xs text-muted-foreground mb-1">Avg Response Time</p>
                <p className="text-xl font-bold">12 min</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg text-center">
                <p className="text-xs text-muted-foreground mb-1">Services Scheduled</p>
                <p className="text-xl font-bold">156</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg text-center">
                <p className="text-xs text-muted-foreground mb-1">Issues Prevented</p>
                <p className="text-xl font-bold">89</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Trends and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Alert Trends</CardTitle>
            <CardDescription>Monthly alert generation and resolution</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(124, 58, 237, 0.1)" />
                <XAxis dataKey="month" stroke="#a69fb8" />
                <YAxis stroke="#a69fb8" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#140a2e', 
                    border: '1px solid rgba(124, 58, 237, 0.2)',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="alerts" stackId="1" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.6} name="Total Alerts" />
                <Area type="monotone" dataKey="resolved" stackId="2" stroke="#10b981" fill="#10b981" fillOpacity={0.6} name="Resolved" />
                <Area type="monotone" dataKey="predicted" stackId="3" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} name="AI Predicted" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cost Savings Breakdown</CardTitle>
            <CardDescription>AI-driven savings by category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={costSavings}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(124, 58, 237, 0.1)" />
                <XAxis dataKey="category" stroke="#a69fb8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#a69fb8" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#140a2e', 
                    border: '1px solid rgba(124, 58, 237, 0.2)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="savings" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
