import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Factory, TrendingUp, AlertTriangle, FileText } from 'lucide-react';
import { mockRCAInsights } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, ZAxis } from 'recharts';

export function ManufacturingInsights() {
  const manufacturerData = [
    { name: 'BMW', issues: 47, avgMileage: 42000, severity: 7.2 },
    { name: 'Toyota', issues: 28, avgMileage: 58000, severity: 5.8 },
    { name: 'Tesla', issues: 15, avgMileage: 32000, severity: 4.3 },
    { name: 'Mercedes', issues: 12, avgMileage: 48000, severity: 6.1 },
    { name: 'Honda', issues: 8, avgMileage: 62000, severity: 3.9 },
  ];

  const componentFailures = [
    { component: 'Brake System', count: 67, cost: 24500, avgMileage: 45000 },
    { component: 'Transmission', count: 42, cost: 89000, avgMileage: 52000 },
    { component: 'Engine', count: 28, cost: 156000, avgMileage: 68000 },
    { component: 'Electrical', count: 35, cost: 18200, avgMileage: 38000 },
    { component: 'Suspension', count: 23, cost: 12800, avgMileage: 55000 },
  ];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-500/20 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Issues</p>
                <p className="text-2xl font-bold">110</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/20 rounded-lg">
                <Factory className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Manufacturers</p>
                <p className="text-2xl font-bold">5</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border-yellow-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-yellow-500/20 rounded-lg">
                <TrendingUp className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Severity</p>
                <p className="text-2xl font-bold">6.2/10</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/20 rounded-lg">
                <FileText className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">RCA Reports</p>
                <p className="text-2xl font-bold">47</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Root Cause Analysis Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Root Cause Analysis (RCA) Insights
              </CardTitle>
              <CardDescription>Systematic analysis of recurring issues by manufacturer</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <FileText className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Manufacturer</TableHead>
                <TableHead>Issue Type</TableHead>
                <TableHead>Affected Models</TableHead>
                <TableHead>Occurrences</TableHead>
                <TableHead>Avg Mileage</TableHead>
                <TableHead>Recommendation</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockRCAInsights.map((insight, idx) => (
                <TableRow key={idx}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-primary/10 rounded">
                        <Factory className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-semibold">{insight.manufacturer}</span>
                    </div>
                  </TableCell>
                  <TableCell>{insight.issue}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {insight.affectedModels.map((model, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {model}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-red-500/20 text-red-500">
                      {insight.occurrences}
                    </Badge>
                  </TableCell>
                  <TableCell>{insight.avgMileage.toLocaleString()} mi</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {insight.recommendation}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">Details</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Manufacturer Issue Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Issue Distribution by Manufacturer</CardTitle>
          <CardDescription>Comparative analysis across vehicle makes</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={manufacturerData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(124, 58, 237, 0.1)" />
              <XAxis dataKey="name" stroke="#a69fb8" />
              <YAxis stroke="#a69fb8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#140a2e', 
                  border: '1px solid rgba(124, 58, 237, 0.2)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="issues" fill="#7c3aed" radius={[8, 8, 0, 0]} name="Total Issues" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Component Failure Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Component Failure Analysis</CardTitle>
          <CardDescription>Most common failure points and associated costs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {componentFailures.map((component, idx) => (
              <div key={idx} className="p-4 bg-muted/50 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold">{component.component}</h4>
                    <p className="text-sm text-muted-foreground">
                      Average failure at {component.avgMileage.toLocaleString()} miles
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Total Cost</p>
                    <p className="text-xl font-bold text-red-500">${component.cost.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Occurrence Rate</span>
                      <span>{component.count} cases</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-red-500 to-orange-500"
                        style={{ width: `${(component.count / 67) * 100}%` }}
                      />
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Investigate</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Issue vs Mileage Correlation */}
      <Card>
        <CardHeader>
          <CardTitle>Issue Severity vs Average Mileage</CardTitle>
          <CardDescription>Correlation analysis for predictive modeling</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(124, 58, 237, 0.1)" />
              <XAxis 
                type="number" 
                dataKey="avgMileage" 
                name="Avg Mileage" 
                stroke="#a69fb8"
                label={{ value: 'Average Mileage', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                type="number" 
                dataKey="severity" 
                name="Severity" 
                stroke="#a69fb8"
                label={{ value: 'Severity Score', angle: -90, position: 'insideLeft' }}
              />
              <ZAxis type="number" dataKey="issues" range={[100, 1000]} name="Issues" />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ 
                  backgroundColor: '#140a2e', 
                  border: '1px solid rgba(124, 58, 237, 0.2)',
                  borderRadius: '8px'
                }}
              />
              <Scatter data={manufacturerData} fill="#7c3aed" />
            </ScatterChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Actionable Insights */}
      <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Actionable Insights & Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-4 bg-background rounded-lg border border-border">
            <h4 className="font-semibold mb-2">🔴 Critical Finding: BMW Brake Pad Quality</h4>
            <p className="text-sm text-muted-foreground mb-2">
              47 occurrences of premature brake pad wear across X5, X3, and 5 Series models at an average of 42,000 miles - 
              significantly below industry standard of 60,000 miles.
            </p>
            <Button size="sm" className="mt-2">Engage with BMW Quality Team</Button>
          </div>
          <div className="p-4 bg-background rounded-lg border border-border">
            <h4 className="font-semibold mb-2">🟡 Trend Alert: Toyota Transmission Fluid</h4>
            <p className="text-sm text-muted-foreground mb-2">
              28 cases of transmission fluid degradation in Camry and RAV4 models suggest need for revised maintenance intervals.
            </p>
            <Button size="sm" className="mt-2" variant="outline">Update Service Protocols</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
