import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Activity, AlertTriangle, TrendingUp } from 'lucide-react';
import { mockSensorMetrics, mockPredictedIssues } from '../../data/mockData';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function VehicleHealth() {
  const sensorHistory = [
    { time: '00:00', temp: 88, pressure: 42, voltage: 12.6 },
    { time: '04:00', temp: 90, pressure: 44, voltage: 12.7 },
    { time: '08:00', temp: 92, pressure: 45, voltage: 12.8 },
    { time: '12:00', temp: 95, pressure: 46, voltage: 12.8 },
    { time: '16:00', temp: 93, pressure: 45, voltage: 12.7 },
    { time: '20:00', temp: 91, pressure: 44, voltage: 12.8 },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'medium': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'high': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'critical': return 'bg-red-500/10 text-red-500 border-red-500/20';
      default: return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Real-time Sensor Metrics */}
      <div>
        <h3 className="text-xl mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          Real-Time Sensor Metrics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockSensorMetrics.map((metric, index) => (
            <Card key={index} className={metric.status !== 'normal' ? 'border-yellow-500/30' : ''}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{metric.name}</CardTitle>
                  <Badge variant={metric.status === 'normal' ? 'outline' : 'destructive'}>
                    {metric.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold">{metric.value}</span>
                  <span className="text-muted-foreground">{metric.unit}</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Threshold: {metric.threshold}{metric.unit}</span>
                    <span>{Math.round((metric.value / metric.threshold) * 100)}%</span>
                  </div>
                  <Progress 
                    value={(metric.value / metric.threshold) * 100} 
                    className="h-2"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Sensor Trends */}
      <Card>
        <CardHeader>
          <CardTitle>24-Hour Sensor Trends</CardTitle>
          <CardDescription>Real-time monitoring of critical vehicle parameters</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={sensorHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(124, 58, 237, 0.1)" />
              <XAxis dataKey="time" stroke="#a69fb8" />
              <YAxis stroke="#a69fb8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#140a2e', 
                  border: '1px solid rgba(124, 58, 237, 0.2)',
                  borderRadius: '8px'
                }}
              />
              <Line type="monotone" dataKey="temp" stroke="#7c3aed" strokeWidth={2} name="Temperature (°C)" />
              <Line type="monotone" dataKey="pressure" stroke="#06b6d4" strokeWidth={2} name="Pressure (PSI)" />
              <Line type="monotone" dataKey="voltage" stroke="#10b981" strokeWidth={2} name="Voltage (V)" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Predicted Issues */}
      <div>
        <h3 className="text-xl mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-yellow-500" />
          AI-Predicted Issues
        </h3>
        <div className="grid gap-4">
          {mockPredictedIssues.map((issue, index) => (
            <Card key={index} className="border-l-4 border-l-primary">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <h4 className="font-semibold text-lg">{issue.component}</h4>
                      <Badge className={getSeverityColor(issue.severity)}>
                        {issue.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{issue.description}</p>
                    <div className="flex items-center gap-6 text-sm">
                      <div>
                        <span className="text-muted-foreground">Failure Probability: </span>
                        <span className="font-semibold text-primary">{issue.probability}%</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Est. Time: </span>
                        <span className="font-semibold">{issue.estimatedDays} days</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="relative w-20 h-20">
                      <svg className="transform -rotate-90 w-20 h-20">
                        <circle
                          cx="40"
                          cy="40"
                          r="32"
                          stroke="rgba(124, 58, 237, 0.1)"
                          strokeWidth="8"
                          fill="none"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="32"
                          stroke="#7c3aed"
                          strokeWidth="8"
                          fill="none"
                          strokeDasharray={`${(issue.probability / 100) * 201} 201`}
                          className="transition-all"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-bold">{issue.probability}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* AI Risk Analysis */}
      <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            AI Risk Analysis Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-card rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Overall Health Score</p>
              <p className="text-2xl font-bold text-yellow-500">62/100</p>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Active Alerts</p>
              <p className="text-2xl font-bold text-red-500">3</p>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Next Predicted Issue</p>
              <p className="text-2xl font-bold">14 days</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            AI model recommends scheduling brake service within the next 2 weeks to prevent potential failure. 
            Based on current usage patterns and sensor data, continuing without service may result in safety concerns.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
