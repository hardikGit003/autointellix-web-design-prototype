import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Cpu, CheckCircle, Loader, Clock, ArrowRight, Brain } from 'lucide-react';
import { mockAgentSteps } from '../../data/mockData';

export function AgenticAIConsole() {
  const getPhaseIcon = (phase: string) => {
    switch (phase) {
      case 'Detection': return '🔍';
      case 'Diagnosis': return '🧬';
      case 'Engagement': return '📢';
      case 'Scheduling': return '📅';
      default: return '🤖';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress': return <Loader className="w-5 h-5 text-primary animate-spin" />;
      case 'pending': return <Clock className="w-5 h-5 text-muted-foreground" />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'in-progress': return 'bg-primary/10 text-primary border-primary/20';
      case 'pending': return 'bg-muted text-muted-foreground border-border';
      default: return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* AI Console Header */}
      <Card className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 border-primary/30">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/20 rounded-xl">
              <Brain className="w-8 h-8 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl">Agentic AI Engine</CardTitle>
              <CardDescription className="text-base">
                Autonomous agent orchestrating predictive maintenance workflows
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Active Agents</p>
              <p className="text-2xl font-bold text-primary">12</p>
            </div>
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Tasks Completed</p>
              <p className="text-2xl font-bold text-green-500">847</p>
            </div>
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Success Rate</p>
              <p className="text-2xl font-bold">96.4%</p>
            </div>
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Avg Response</p>
              <p className="text-2xl font-bold">8 min</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Workflow */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-primary" />
                Active Workflow: Brake Failure Prevention
              </CardTitle>
              <CardDescription>Agent ID: AG-2024-1217-001 • Started: Dec 17, 2024 08:30 AM</CardDescription>
            </div>
            <Badge className="bg-primary/20 text-primary border-primary/30">
              In Progress
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Workflow Progress</span>
              <span className="font-semibold">75%</span>
            </div>
            <Progress value={75} className="h-2" />
          </div>

          {/* Agent Steps */}
          <div className="space-y-4">
            {mockAgentSteps.map((step, index) => (
              <div key={step.id}>
                <div className="flex gap-4">
                  {/* Timeline */}
                  <div className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                      step.status === 'completed' ? 'bg-green-500/20 border-2 border-green-500' :
                      step.status === 'in-progress' ? 'bg-primary/20 border-2 border-primary animate-pulse' :
                      'bg-muted border-2 border-border'
                    }`}>
                      {getPhaseIcon(step.phase)}
                    </div>
                    {index < mockAgentSteps.length - 1 && (
                      <div className={`w-0.5 h-full min-h-[60px] ${
                        step.status === 'completed' ? 'bg-green-500/30' : 'bg-border'
                      }`} />
                    )}
                  </div>

                  {/* Content */}
                  <Card className={`flex-1 ${
                    step.status === 'in-progress' ? 'border-primary/50 shadow-lg shadow-primary/10' : ''
                  }`}>
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className="text-xs">{step.phase}</Badge>
                            <h4 className="font-semibold">{step.title}</h4>
                            {getStatusIcon(step.status)}
                          </div>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                          <div className="flex items-center gap-6 text-xs">
                            <div>
                              <span className="text-muted-foreground">Timestamp: </span>
                              <span className="font-mono">{new Date(step.timestamp).toLocaleTimeString()}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Confidence: </span>
                              <span className="font-semibold text-primary">{step.confidence}%</span>
                            </div>
                            <Badge className={getStatusColor(step.status)}>
                              {step.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>

          {/* Next Actions */}
          <div className="pt-4 border-t border-border">
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <ArrowRight className="w-4 h-4 text-primary" />
              Predicted Next Steps
            </h4>
            <div className="space-y-2">
              <div className="p-3 bg-muted/50 rounded-lg border border-border">
                <p className="text-sm">
                  <span className="font-semibold">Step 5:</span> Confirm appointment with service center and update owner calendar
                </p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg border border-border">
                <p className="text-sm">
                  <span className="font-semibold">Step 6:</span> Generate service work order and dispatch parts requisition
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Agent Performance Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Agent Performance Analytics</CardTitle>
          <CardDescription>Real-time metrics and efficiency indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Detection Accuracy</span>
                <span className="font-bold text-green-500">98.3%</span>
              </div>
              <Progress value={98.3} className="h-2" />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Diagnosis Precision</span>
                <span className="font-bold text-primary">94.7%</span>
              </div>
              <Progress value={94.7} className="h-2" />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Engagement Success</span>
                <span className="font-bold text-blue-500">91.2%</span>
              </div>
              <Progress value={91.2} className="h-2" />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Scheduling Efficiency</span>
                <span className="font-bold text-yellow-500">89.5%</span>
              </div>
              <Progress value={89.5} className="h-2" />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">False Positive Rate</span>
                <span className="font-bold text-red-500">3.2%</span>
              </div>
              <Progress value={3.2} className="h-2" />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Owner Satisfaction</span>
                <span className="font-bold text-green-500">96.8%</span>
              </div>
              <Progress value={96.8} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Agent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Agent Activity</CardTitle>
          <CardDescription>Latest autonomous actions across the fleet</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { id: 1, action: 'Coolant leak detected', vehicle: '2021 BMW X5', time: '5 min ago', status: 'completed' },
              { id: 2, action: 'Service appointment scheduled', vehicle: '2020 Toyota Camry', time: '12 min ago', status: 'completed' },
              { id: 3, action: 'Owner notification sent', vehicle: '2023 Mercedes C-Class', time: '18 min ago', status: 'completed' },
              { id: 4, action: 'Analyzing sensor data', vehicle: '2022 Tesla Model 3', time: '22 min ago', status: 'in-progress' },
            ].map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  {getStatusIcon(activity.status)}
                  <div>
                    <p className="text-sm font-semibold">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.vehicle}</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
