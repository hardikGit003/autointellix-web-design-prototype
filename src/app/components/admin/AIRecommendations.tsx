import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Sparkles, TrendingUp, AlertTriangle, DollarSign, Clock } from 'lucide-react';

export function AIRecommendations() {
  const recommendations = [
    {
      id: 1,
      priority: 'critical',
      title: 'Immediate Brake Service Required - Fleet Subset',
      category: 'Safety',
      affectedVehicles: 8,
      potentialSavings: 12400,
      description: 'AI analysis identifies 8 vehicles with brake pad wear patterns indicating failure within 7-14 days. Immediate service scheduling recommended.',
      actions: ['Schedule bulk service', 'Order brake pads', 'Notify owners'],
      confidence: 94,
      estimatedTime: '2-3 days',
      riskLevel: 'High'
    },
    {
      id: 2,
      priority: 'high',
      title: 'Transmission Fluid Replacement - 2021 BMW Models',
      category: 'Preventive',
      affectedVehicles: 15,
      potentialSavings: 28500,
      description: 'Pattern analysis shows premature fluid degradation in 2021 BMW models. Proactive replacement prevents costly transmission repairs.',
      actions: ['Bulk fluid order', 'Service scheduling', 'Owner communication'],
      confidence: 87,
      estimatedTime: '1-2 weeks',
      riskLevel: 'Medium'
    },
    {
      id: 3,
      priority: 'medium',
      title: 'Battery Health Optimization',
      category: 'Efficiency',
      affectedVehicles: 23,
      potentialSavings: 8700,
      description: 'ML model predicts battery failure in 23 vehicles within 60-90 days. Scheduled replacement more cost-effective than emergency service.',
      actions: ['Battery inventory check', 'Owner outreach', 'Service planning'],
      confidence: 78,
      estimatedTime: '3-4 weeks',
      riskLevel: 'Low'
    },
    {
      id: 4,
      priority: 'high',
      title: 'Seasonal Maintenance Campaign',
      category: 'Fleet-wide',
      affectedVehicles: 187,
      potentialSavings: 45000,
      description: 'Winter preparation recommendations including coolant system checks, tire inspections, and battery testing across fleet.',
      actions: ['Campaign planning', 'Service center coordination', 'Bulk parts procurement'],
      confidence: 92,
      estimatedTime: '2-3 weeks',
      riskLevel: 'Medium'
    }
  ];

  const getPriorityConfig = (priority: string) => {
    switch (priority) {
      case 'critical':
        return {
          color: 'text-red-500',
          bg: 'bg-red-500/10',
          border: 'border-red-500/30',
          badge: 'bg-red-500/20 text-red-500 border-red-500/30'
        };
      case 'high':
        return {
          color: 'text-orange-500',
          bg: 'bg-orange-500/10',
          border: 'border-orange-500/30',
          badge: 'bg-orange-500/20 text-orange-500 border-orange-500/30'
        };
      case 'medium':
        return {
          color: 'text-yellow-500',
          bg: 'bg-yellow-500/10',
          border: 'border-yellow-500/30',
          badge: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30'
        };
      default:
        return {
          color: 'text-blue-500',
          bg: 'bg-blue-500/10',
          border: 'border-blue-500/30',
          badge: 'bg-blue-500/20 text-blue-500 border-blue-500/30'
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/20 rounded-lg">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Recommendations</p>
                <p className="text-2xl font-bold">{recommendations.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-500/20 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Vehicles at Risk</p>
                <p className="text-2xl font-bold">
                  {recommendations.reduce((sum, r) => sum + r.affectedVehicles, 0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-500/20 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Potential Savings</p>
                <p className="text-2xl font-bold">
                  ${(recommendations.reduce((sum, r) => sum + r.potentialSavings, 0) / 1000).toFixed(0)}K
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/20 rounded-lg">
                <TrendingUp className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Confidence</p>
                <p className="text-2xl font-bold">
                  {Math.round(recommendations.reduce((sum, r) => sum + r.confidence, 0) / recommendations.length)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations List */}
      <div>
        <h3 className="text-xl mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          AI-Generated Recommendations
        </h3>
        <div className="space-y-4">
          {recommendations.map((rec) => {
            const config = getPriorityConfig(rec.priority);
            
            return (
              <Card key={rec.id} className={`border-l-4 ${config.border} ${config.bg}`}>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h4 className="font-semibold text-lg">{rec.title}</h4>
                          <Badge className={config.badge}>
                            {rec.priority} priority
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {rec.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{rec.description}</p>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="relative w-16 h-16">
                          <svg className="transform -rotate-90 w-16 h-16">
                            <circle
                              cx="32"
                              cy="32"
                              r="28"
                              stroke="rgba(124, 58, 237, 0.1)"
                              strokeWidth="6"
                              fill="none"
                            />
                            <circle
                              cx="32"
                              cy="32"
                              r="28"
                              stroke="#7c3aed"
                              strokeWidth="6"
                              fill="none"
                              strokeDasharray={`${(rec.confidence / 100) * 176} 176`}
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-sm font-bold">{rec.confidence}%</span>
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">Confidence</span>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-background rounded-lg border border-border">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Affected Vehicles</p>
                        <p className="text-xl font-bold">{rec.affectedVehicles}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Potential Savings</p>
                        <p className="text-xl font-bold text-green-500">${rec.potentialSavings.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Timeline</p>
                        <p className="text-xl font-bold">{rec.estimatedTime}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Risk Level</p>
                        <Badge className={rec.riskLevel === 'High' ? 'bg-red-500/20 text-red-500' : rec.riskLevel === 'Medium' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-blue-500/20 text-blue-500'}>
                          {rec.riskLevel}
                        </Badge>
                      </div>
                    </div>

                    {/* Recommended Actions */}
                    <div>
                      <p className="text-sm font-semibold mb-2 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Recommended Actions:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {rec.actions.map((action, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {action}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2">
                      <Button size="sm">Implement Recommendation</Button>
                      <Button size="sm" variant="outline">View Details</Button>
                      <Button size="sm" variant="outline">Schedule Later</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* AI Model Info */}
      <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            AI Model Performance
          </CardTitle>
          <CardDescription>Recommendation engine analytics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Recommendations Accuracy</p>
              <p className="text-2xl font-bold text-primary">94.2%</p>
              <p className="text-xs text-muted-foreground mt-1">Based on historical outcomes</p>
            </div>
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Implemented Actions</p>
              <p className="text-2xl font-bold text-green-500">328</p>
              <p className="text-xs text-muted-foreground mt-1">Last 30 days</p>
            </div>
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Total Savings YTD</p>
              <p className="text-2xl font-bold text-green-500">$847K</p>
              <p className="text-xs text-muted-foreground mt-1">vs traditional maintenance</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
