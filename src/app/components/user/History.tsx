import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { History as HistoryIcon, Download, Calendar } from 'lucide-react';
import { mockMaintenanceHistory } from '../../data/mockData';

export function History() {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Total Services</p>
            <p className="text-3xl font-bold">{mockMaintenanceHistory.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
            <p className="text-3xl font-bold">
              ${mockMaintenanceHistory.reduce((sum, h) => sum + h.cost, 0)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Last Service</p>
            <p className="text-3xl font-bold">
              {new Date(mockMaintenanceHistory[0].date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Avg Service Cost</p>
            <p className="text-3xl font-bold">
              ${Math.round(mockMaintenanceHistory.reduce((sum, h) => sum + h.cost, 0) / mockMaintenanceHistory.length)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Timeline View */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <HistoryIcon className="w-5 h-5" />
                Maintenance Timeline
              </CardTitle>
              <CardDescription>Complete service history for your vehicle</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockMaintenanceHistory.map((record, index) => (
              <div key={record.id} className="relative">
                {/* Timeline line */}
                {index < mockMaintenanceHistory.length - 1 && (
                  <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-border" />
                )}
                
                <div className="flex gap-4">
                  {/* Timeline dot */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <Card className="flex-1">
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold">{record.service}</h4>
                            <Badge variant="outline">
                              {new Date(record.date).toLocaleDateString()}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{record.notes}</p>
                          <div className="flex items-center gap-6 text-sm">
                            <div>
                              <span className="text-muted-foreground">Mileage: </span>
                              <span className="font-semibold">{record.mileage.toLocaleString()} mi</span>
                            </div>
                            {record.cost > 0 && (
                              <div>
                                <span className="text-muted-foreground">Cost: </span>
                                <span className="font-semibold">${record.cost}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Table View */}
      <Card>
        <CardHeader>
          <CardTitle>Service Records</CardTitle>
          <CardDescription>Detailed breakdown of all maintenance activities</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Mileage</TableHead>
                <TableHead>Cost</TableHead>
                <TableHead>Notes</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockMaintenanceHistory.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                  <TableCell className="font-semibold">{record.service}</TableCell>
                  <TableCell>{record.mileage.toLocaleString()} mi</TableCell>
                  <TableCell>{record.cost > 0 ? `$${record.cost}` : 'Complimentary'}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{record.notes}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">View</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
