import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Wrench, Calendar, DollarSign, Sparkles } from 'lucide-react';
import { mockServices } from '../../data/mockData';

export function Services() {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'medium': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'low': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      default: return '';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'recommended': return 'bg-primary/10 text-primary border-primary/20';
      case 'scheduled': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'completed': return 'bg-muted text-muted-foreground border-border';
      default: return '';
    }
  };

  const recommendedServices = mockServices.filter(s => s.type === 'recommended');
  const scheduledServices = mockServices.filter(s => s.type === 'scheduled');

  return (
    <div className="space-y-6">
      {/* AI Recommended Services */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-primary" />
          <h3 className="text-xl">AI-Recommended Services</h3>
        </div>
        <div className="grid gap-4">
          {recommendedServices.map((service) => (
            <Card key={service.id} className="border-l-4 border-l-primary bg-gradient-to-r from-primary/5 to-transparent">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h4 className="font-semibold text-lg">{service.service}</h4>
                      {service.aiRecommended && (
                        <Badge className="bg-primary/20 text-primary border-primary/30">
                          <Sparkles className="w-3 h-3 mr-1" />
                          AI Recommended
                        </Badge>
                      )}
                      <Badge className={getPriorityColor(service.priority)}>
                        {service.priority} priority
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Due: </span>
                        <span className="font-semibold">{new Date(service.dueDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Est. Cost: </span>
                        <span className="font-semibold">${service.estimatedCost}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm">Schedule</Button>
                    <Button size="sm" variant="outline">Details</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Scheduled Services */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-green-500" />
          <h3 className="text-xl">Scheduled Services</h3>
        </div>
        <div className="grid gap-4">
          {scheduledServices.map((service) => (
            <Card key={service.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h4 className="font-semibold text-lg">{service.service}</h4>
                      <Badge className={getTypeColor(service.type)}>
                        {service.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Scheduled: </span>
                        <span className="font-semibold">{new Date(service.dueDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Cost: </span>
                        <span className="font-semibold">${service.estimatedCost}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">Reschedule</Button>
                    <Button size="sm" variant="outline">Cancel</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Service Summary */}
      <Card className="bg-gradient-to-br from-card to-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="w-5 h-5" />
            Service Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Recommended</p>
              <p className="text-2xl font-bold text-primary">{recommendedServices.length}</p>
            </div>
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Scheduled</p>
              <p className="text-2xl font-bold text-green-500">{scheduledServices.length}</p>
            </div>
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Est. Total Cost</p>
              <p className="text-2xl font-bold">
                ${mockServices.reduce((sum, s) => sum + s.estimatedCost, 0)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
