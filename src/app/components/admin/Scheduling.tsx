import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Calendar, Clock, MapPin, Wrench, CheckCircle, XCircle } from 'lucide-react';

export function Scheduling() {
  const todayAppointments = [
    { id: 1, time: '08:00 AM', vehicle: '2021 BMW X5', owner: 'Sarah Johnson', service: 'Brake Replacement', status: 'completed', location: 'Service Center A' },
    { id: 2, time: '09:30 AM', vehicle: '2022 Tesla Model 3', owner: 'John Smith', service: 'Annual Inspection', status: 'in-progress', location: 'Service Center A' },
    { id: 3, time: '11:00 AM', vehicle: '2020 Toyota Camry', owner: 'Michael Chen', service: 'Oil Change', status: 'scheduled', location: 'Service Center B' },
    { id: 4, time: '02:00 PM', vehicle: '2023 Mercedes C-Class', owner: 'Emily Davis', service: 'Tire Rotation', status: 'scheduled', location: 'Service Center A' },
    { id: 5, time: '03:30 PM', vehicle: '2021 Honda Accord', owner: 'Robert Williams', service: 'Brake Inspection', status: 'scheduled', location: 'Service Center C' },
  ];

  const upcomingWeek = [
    { day: 'Monday', date: 'Dec 18', appointments: 12, capacity: 16 },
    { day: 'Tuesday', date: 'Dec 19', appointments: 15, capacity: 16 },
    { day: 'Wednesday', date: 'Dec 20', appointments: 8, capacity: 16 },
    { day: 'Thursday', date: 'Dec 21', appointments: 14, capacity: 16 },
    { day: 'Friday', date: 'Dec 22', appointments: 16, capacity: 16 },
  ];

  const serviceCenters = [
    { id: 'A', name: 'Service Center A', location: 'Downtown', capacity: 6, current: 2, available: 4 },
    { id: 'B', name: 'Service Center B', location: 'North District', capacity: 5, current: 1, available: 4 },
    { id: 'C', name: 'Service Center C', location: 'West Side', capacity: 5, current: 0, available: 5 },
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'completed':
        return { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-500/10', badge: 'bg-green-500/20 text-green-500 border-green-500/30' };
      case 'in-progress':
        return { icon: Clock, color: 'text-primary', bg: 'bg-primary/10', badge: 'bg-primary/20 text-primary border-primary/30' };
      case 'scheduled':
        return { icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-500/10', badge: 'bg-blue-500/20 text-blue-500 border-blue-500/30' };
      default:
        return { icon: XCircle, color: 'text-red-500', bg: 'bg-red-500/10', badge: 'bg-red-500/20 text-red-500 border-red-500/30' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/20 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Today's Appointments</p>
                <p className="text-2xl font-bold">{todayAppointments.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-500/20 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">
                  {todayAppointments.filter(a => a.status === 'completed').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/20 rounded-lg">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">In Progress</p>
                <p className="text-2xl font-bold">
                  {todayAppointments.filter(a => a.status === 'in-progress').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border-yellow-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-yellow-500/20 rounded-lg">
                <Wrench className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Available Slots</p>
                <p className="text-2xl font-bold">
                  {serviceCenters.reduce((sum, c) => sum + c.available, 0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Schedule */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Today's Schedule - December 17, 2024
              </CardTitle>
              <CardDescription>Real-time appointment tracking and management</CardDescription>
            </div>
            <Button>
              <Calendar className="w-4 h-4 mr-2" />
              Add Appointment
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {todayAppointments.map((appointment) => {
              const config = getStatusConfig(appointment.status);
              const Icon = config.icon;
              
              return (
                <div key={appointment.id} className={`p-4 rounded-lg border ${config.bg} border-border`}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`p-3 ${config.bg} rounded-lg`}>
                        <Icon className={`w-6 h-6 ${config.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-semibold">{appointment.time}</span>
                          <Badge className={config.badge}>
                            {appointment.status}
                          </Badge>
                        </div>
                        <h4 className="font-semibold">{appointment.vehicle}</h4>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span>Owner: {appointment.owner}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Wrench className="w-3 h-3" />
                            {appointment.service}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {appointment.location}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Details</Button>
                      {appointment.status === 'scheduled' && (
                        <Button size="sm">Start Service</Button>
                      )}
                      {appointment.status === 'in-progress' && (
                        <Button size="sm" variant="default">Complete</Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Capacity Overview</CardTitle>
          <CardDescription>Appointment distribution for the upcoming week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingWeek.map((day, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold">{day.day}</span>
                    <span className="text-sm text-muted-foreground ml-2">{day.date}</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold">{day.appointments}</span>
                    <span className="text-muted-foreground"> / {day.capacity} slots</span>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${
                      (day.appointments / day.capacity) >= 1 ? 'bg-red-500' :
                      (day.appointments / day.capacity) >= 0.8 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${(day.appointments / day.capacity) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Service Center Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Service Center Status
          </CardTitle>
          <CardDescription>Real-time capacity and availability across locations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {serviceCenters.map((center) => (
              <Card key={center.id} className="border-border/50">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">{center.name}</h4>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {center.location}
                      </p>
                    </div>
                    <div className={`p-2 rounded-lg ${center.available > 2 ? 'bg-green-500/20' : 'bg-yellow-500/20'}`}>
                      <Wrench className={`w-5 h-5 ${center.available > 2 ? 'text-green-500' : 'text-yellow-500'}`} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Capacity</span>
                      <span className="font-semibold">{center.current} / {center.capacity}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          center.current === center.capacity ? 'bg-red-500' :
                          center.current >= center.capacity * 0.7 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${(center.current / center.capacity) * 100}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-sm pt-2">
                      <Badge className={center.available > 0 ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}>
                        {center.available} Available
                      </Badge>
                      <Button variant="outline" size="sm">View Schedule</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
