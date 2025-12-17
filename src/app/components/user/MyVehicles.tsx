import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Car, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { mockVehicles } from '../../data/mockData';

export function MyVehicles() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'critical': return <XCircle className="w-5 h-5 text-red-500" />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'warning': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'critical': return 'bg-red-500/10 text-red-500 border-red-500/20';
      default: return '';
    }
  };

  const getRiskColor = (score: number) => {
    if (score < 30) return 'text-green-500';
    if (score < 70) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockVehicles.map((vehicle) => (
          <Card key={vehicle.id} className="hover:shadow-lg hover:shadow-primary/10 transition-all border-border/50">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Car className="w-5 h-5 text-primary" />
                  </div>
                  {getStatusIcon(vehicle.status)}
                </div>
                <Badge className={getStatusColor(vehicle.status)}>
                  {vehicle.status}
                </Badge>
              </div>
              <CardTitle className="text-lg mt-3">
                {vehicle.year} {vehicle.make}
              </CardTitle>
              <CardDescription>{vehicle.model}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">VIN</span>
                  <span className="font-mono text-xs">{vehicle.vin.slice(-8)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">License</span>
                  <span className="font-mono">{vehicle.licensePlate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Mileage</span>
                  <span>{vehicle.mileage.toLocaleString()} mi</span>
                </div>
              </div>

              <div className="pt-3 border-t border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Risk Score</span>
                  <span className={`font-bold ${getRiskColor(vehicle.riskScore)}`}>
                    {vehicle.riskScore}/100
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      vehicle.riskScore < 30 ? 'bg-green-500' :
                      vehicle.riskScore < 70 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${vehicle.riskScore}%` }}
                  />
                </div>
              </div>

              <div className="pt-2">
                <Button className="w-full" variant="outline" size="sm">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-primary/20 bg-gradient-to-br from-card to-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Car className="w-5 h-5" />
            Add New Vehicle
          </CardTitle>
          <CardDescription>
            Register a new vehicle to start monitoring its health
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button>
            Add Vehicle
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
